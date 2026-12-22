import { connection, NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"
import { connectDB } from "@/lib/connectDb";
import User from "@/models/user.model";

export async function GET(req: NextRequest) {
    await connection();

    try {
        const authHeader = req.headers.get("Authorization");

        if (!authHeader?.startsWith("Bearer ")) {
            return NextResponse.json(
                { message: "Access token required" },
                { status: 401 }
            )
        };

        const token = authHeader.slice(7);

        const decode = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET!
        ) as { userId: string };


        await connectDB();

        const user = await User.findById(decode.userId)
            .select("-password -refreshToken");


        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                message: "Profile Fetch Successfully",
                user: user
            },
            { status: 200 }
        )
    } catch (error) {
        console.log(error);

        return NextResponse.json(
            { message: "Invalid or expired access token" },
            { status: 401 }
        );
    }
}
