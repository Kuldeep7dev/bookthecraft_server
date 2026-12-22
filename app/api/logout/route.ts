import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/connectDb";
import User from "@/models/user.model";

export async function POST(req: NextRequest) {
    try {
        const { refreshToken } = await req.json();

        if (!refreshToken || typeof refreshToken !== "string") {
            return NextResponse.json(
                { message: "Refresh Token Required" },
                { status: 400 }
            )
        };

        const decode = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET!
        ) as { userId: string };

        await connectDB();

        const result = await User.updateOne(
            {
                _id: decode.userId,
                refreshToken: refreshToken,
            },
            {
                $unset: { refreshToken: 1 }
            }
        );

        if (result.matchedCount === 0) {
            return NextResponse.json(
                { message: "Invalid refresh token" },
                { status: 401 }
            )
        };

        return NextResponse.json(
            { message: "Logout Successfully" },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: "Invalid refresh token" },
            { status: 401 }
        )
    }
}