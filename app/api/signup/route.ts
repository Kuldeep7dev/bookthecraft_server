import { connectDB } from "@/lib/connectDb";
import User, { userProp } from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { transporter } from "@/lib/mailer";
import { welcomeEmail } from "@/templates/welcomeEmail"
import jwt from "jsonwebtoken"

export async function GET() {
    try {
        await connectDB();

        const user = await User.find().select("-password");

        return NextResponse.json({
            message: "User fetch Successfully",
            user: user
        }, { status: 200 });

    } catch (e) {
        return NextResponse.json(
            {
                message: e instanceof Error
                    ? e.message
                    : "Internal Server Error"
            },
            { status: 500 }
        )
    }
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const { name, email, password, role }: userProp = await req.json();


        if (!name || !email || !password) {
            return NextResponse.json(
                { message: "All field are required." },
                { status: 400 }
            );
        };

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 409 }
            );
        };

        const hashedPassword = await bcrypt.hash(password, 10);


        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role,
        });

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

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: "Thanks for Joining BookMyCraft",
                html: welcomeEmail({
                    name: user.name
                })
            })
        } catch (error) {
            return NextResponse.json({
                message: "Failed to send Email"
            }, { status: 500 })
        }

        return NextResponse.json(
            {
                message: "User created successfully",
                accessToken,
                refreshToken,
                user: user
            },
            { status: 201 }
        )

    } catch (e) {
        return NextResponse.json(
            {
                message: e instanceof Error
                    ? e.message
                    : "Internal Server error"
            },
            { status: 500 }
        )
    }
}