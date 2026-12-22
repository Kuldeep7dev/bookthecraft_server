import { connectDB } from "@/lib/connectDb";
import { NextRequest, NextResponse } from "next/server";
import Jwt from "jsonwebtoken";
import User from "@/models/user.model";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const { refreshToken } = await req.json();

        if (!refreshToken) {
            return NextResponse.json(
                { message: "Referesh token required" },
                { status: 400 }
            );
        };

        const decoded = Jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET!,
        ) as Jwt.JwtPayload;

        if (!decoded.userId) {
            return NextResponse.json(
                { message: "Invalid Refresh token" },
                { status: 401 }
            );
        };

        const user = await User.findById(decoded.userId);

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 401 }
            );
        };

        const accessToken = Jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_ACCESS_SECRET!,
            { expiresIn: "15m" }
        );


        return NextResponse.json({
            message: "Token refreshed successfully",
            accessToken
        },
            { status: 200 }
        );
    } catch (e) {
        return NextResponse.json(
            { message: "invalid or expired refresh token: "},
            { status: 500 }
        )
    }
}