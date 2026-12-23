
import { connectDB } from "@/lib/connectDb";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import redis from "@/lib/redis";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const { email, password } = await req.json();

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        const isValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isValid) {
            return NextResponse.json(
                { message: "Invalid Credentials" },
                { status: 401 }
            );
        }

        const challangeId = randomUUID();

        await redis.set(
            `login:challange:${challangeId}`,
            JSON.stringify({
                userId: user._id.toString(),
                email: user.email,
                name: user.name
            }),
            { ex: 300 }
        );

        return NextResponse.json(
            {
                message: "Password verified. OTP required",
                challengeId: challangeId,
                otpRequired: true,
            },
            { status: 200 }
        );

    } catch (e) {
        return NextResponse.json(
            {
                message: e instanceof Error
                    ? e.message
                    : "Internal Server Error"
            },
            { status: 500 }
        );
    }
}
