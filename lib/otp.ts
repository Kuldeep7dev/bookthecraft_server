import { createHmac, randomInt } from "crypto";

export function generateOtp(): string {
    return randomInt(100000, 1000000).toString();
};

export function hashOtp(otp: string): string {
    const secret = process.env.OTP_SECRET;

    if (!secret) {
        throw new Error("OTP_SECRET is missing");
    };

    return createHmac("sha256", secret)
        .update(otp)
        .digest("hex")
};