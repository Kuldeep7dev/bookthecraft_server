
import { connectDB } from "@/lib/connectDb";
import { hashOtp } from "@/lib/otp";
import redis from "@/lib/redis";
import User from "@/models/user.model";
import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
    try {
        const { challengeId, otp } = await req.json();

        if (
            typeof challengeId !== "string" ||
            !challengeId.trim() ||
            typeof otp !== "string" ||
            !/^\d{6}$/.test(otp)
        ) {
            return NextResponse.json(
                { message: "Valid challenge ID and 6-digit OTP required" },
                { status: 400 }
            );
        }

        const challengeKey = `login:challange:${challengeId}`;

        const challengeData = await redis.get<{
            userId: string;
            email: string;
            name: string;
        }>(challengeKey);

        if (!challengeData) {
            return NextResponse.json(
                { message: "Login challenge expired or invalid" },
                { status: 401 }
            );
        }

        const { userId } = challengeData;

        const otpKey = `login:otp:${challengeId}`;

        const otpData = await redis.get<{
            userId: string;
            otpHash: string;
            attempts: number;
        }>(otpKey);

        if (!otpData) {
            return NextResponse.json(
                { message: "OTP expired or not found" },
                { status: 401 }
            );
        }

        if (otpData.userId !== userId) {
            return NextResponse.json(
                { message: "Invalid OTP verification request" },
                { status: 401 }
            );
        }

        const submittedHash = hashOtp(otp);

        const submittedBuffer = Buffer.from(submittedHash, "hex");
        const storedBuffer = Buffer.from(otpData.otpHash, "hex");

        const isValid =
            submittedBuffer.length === storedBuffer.length &&
            timingSafeEqual(submittedBuffer, storedBuffer);

        const attemptsKey = `login:otp-attempts:${challengeId}`;

        if (!isValid) {
            const attempts = await redis.incr(attemptsKey);

            if (attempts === 1) {
                await redis.expire(attemptsKey, 60);
            }

            if (attempts >= 5) {
                await redis.del(
                    challengeKey,
                    otpKey,
                    attemptsKey,
                    `login:otp-cooldown:${challengeId}`
                );

                return NextResponse.json(
                    {
                        message: "Maximum OTP attempts exceeded. Login again."
                    },
                    { status: 429 }
                );
            }

            return NextResponse.json(
                {
                    message: "Incorrect OTP",
                    attemptsRemaining: 5 - attempts
                },
                { status: 401 }
            );
        }

        await connectDB();

        const user = await User.findById(userId).select("_id name email");

        if (!user) {
            await redis.del(
                challengeKey,
                otpKey,
                attemptsKey
            );

            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        const accessToken = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_ACCESS_SECRET!,
            { expiresIn: "15m" }
        );

        const refreshToken = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_REFRESH_SECRET!,
            { expiresIn: "7d" }
        );

        await redis.del(
            challengeKey,
            otpKey,
            attemptsKey,
            `login:otp-cooldown:${challengeId}`
        );

        return NextResponse.json(
            {
                message: "Login successful",
                accessToken,
                refreshToken,
                user: {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email
                },
                loginAt: new Date()
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("OTP verification error:", error);

        return NextResponse.json(
            { message: "OTP verification failed" },
            { status: 500 }
        );
    }
}
