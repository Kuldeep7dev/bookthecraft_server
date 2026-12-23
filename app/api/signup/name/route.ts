import { connectDB } from "@/lib/connectDb";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/models/user.model";

export async function PUT(req: NextRequest) {
    try {
        await connectDB();

        const authHeader = req.headers.get('authorization');

        if (!authHeader?.startsWith("Bearer ")) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            )
        };

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET!,
        ) as { userid: string };

        const { name } = await req.json();

        if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 50) {
            return NextResponse.json(
                { message: "name must be between 2  and 50 characters" },
                { status: 400 }
            ) 
        };

        const user = await User.findByIdAndUpdate(
            decoded.userid,
            { $set: { name: name.trim() } },
            { new: true, runValidators: true }
        ).select("name email");

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 400 }
            )
        };

        return NextResponse.json({
            message: "Profile updated successfully",
            user: user
        });


    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return NextResponse.json(
                { message: "Invalid or expired token" },
                { status: 401 }
            )
        };

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}