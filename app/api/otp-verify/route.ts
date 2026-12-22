import { connectDB } from "@/lib/connectDb";
import { hashOtp } from "@/lib/otp";
import redis from "@/lib/redis";
import User from "@/models/user.model";
import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"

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
                { message: "Valid challange ID and 6-digits OTP required" },
                { status: 400 }
            );
        };

        const challangeKey = `login:challange:${challengeId}`;
        const challangeData = await redis.get(challangeKey);

        if (!challangeData) {
            return NextResponse.json(
                { message: "Login challange expire or invalid" },
                { status: 201 }
            );
        };

        const { userId } = JSON.parse(challangeData);

        const otpKey = `login:otp:${challengeId}`;
        const otpData = await redis.get(otpKey);

        if (!otpData) {
            return NextResponse.json(
                { message: "OTP expired or not found" },
                { status: 401 }
            );
        };

        const storedOtp = JSON.parse(otpData);

        if (storedOtp.userId !== userId) {
            return NextResponse.json(
                { message: "Invalid OTP verification request" },
                { status: 401 }
            );
        };

        const submittedHash = hashOtp(otp);

        const submittedBuffer = Buffer.from(submittedHash, "hex");
        const storedBuffer = Buffer.from(storedOtp.otpHash, "hex");

        const isValid =
            submittedBuffer.length === storedBuffer.length &&
            timingSafeEqual(submittedBuffer, storedBuffer);

        const attemptsKey = `login:challange:${challengeId}`;

        if (!isValid) {
            const attempts = await redis.incr(attemptsKey);

            if (attempts >= 5) {
                await redis.del(
                    challangeKey,
                    otpKey,
                    attemptsKey
                );

                return NextResponse.json(
                    { message: "Maximum OTP attempts exceeded. Login again." },
                    { status: 429 }
                );
            }

            return NextResponse.json(
                {
                    message: "Incorrect OTP",
                    attemptsRemaining: 5 - attempts
                }
            );
        };


        await connectDB();


        const user = await User.findById(userId).select("_id name email");

        if (!user) {
            await redis.del(
                challangeKey,
                otpKey,
                attemptsKey
            );

            return NextResponse.json(
                { message: "User not Found" },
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
            challangeKey,
            otpKey,
            attemptsKey,
            `login:otpcooldown:${challengeId}`
        );


        return NextResponse.json(
            {
                message: "Login successfull",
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
        return NextResponse.json(
            { message: "OTP verification Failed" },
            { status: 500 }
        )
    }
}