import { transporter } from "@/lib/mailer";
import { generateOtp, hashOtp } from "@/lib/otp";
import redis from "@/lib/redis";
import { otpTemplate } from "@/templates/otp-template";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
    try {
        const { challengeId } = await req.json();

        if (
            typeof challengeId !== "string" ||
            !challengeId.trim()
        ) {
            return NextResponse.json(
                { message: "Challenge ID required" },
                { status: 400 }
            );
        };

        const challangeKey = `login:challange:${challengeId}`;

        const challangeData = await redis.get(challangeKey);

        if (!challangeData) {
            return NextResponse.json(
                { message: "Login challenge expired or invalid" },
                { status: 401 }
            );
        };

        const { userId, email, name } = JSON.parse(challangeData);

        if (!userId || !email) {
            return NextResponse.json(
                { message: "Invalid login challange" },
                { status: 401 }
            );
        };

        const cooldownKey = `login:otp-cooldown:${challengeId}`;

        const cooldown = await redis.set(
            cooldownKey,
            "1",
            "EX",
            60,
            "NX"
        );


        if (cooldown !== "OK") {
            return NextResponse.json(
                { message: "Please wait before requesting another OTP" },
                { status: 429 }
            );
        };

        const otp = generateOtp();
        const otpHash = hashOtp(otp);

        const otpKey = `login:otp:${challengeId}`;

        await redis.set(
            otpKey,
            JSON.stringify({
                userId,
                otpHash,
                attempts: 0,
            }),
            "EX",
            "60"
        );

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: email,
                subject: "BookMyCraft login OTP",
                html: otpTemplate({
                    name,
                    otp,
                    expiresIn: 1
                })
            })
        } catch (error) {
            await redis.del(otpKey);
            await redis.del(cooldownKey);
            throw { error };
        };


        return NextResponse.json({
            message: "OTP sent Successfully",
            expireIn: 60,
        }, { status: 200 });

    } catch (error) {
        console.log(error);

        return NextResponse.json({
            message: "Failed to sent OTP"
        }, { status: 500 })
    }
}