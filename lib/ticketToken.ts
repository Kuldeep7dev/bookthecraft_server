import crypto from "crypto";

export function createTicketToken(bookingId: string) {
    const payload = Buffer.from(
        JSON.stringify({
            bookingId,
            exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
        })
    ).toString("base64url");

    const secret = process.env.TICKET_DOWNLOAD_SECRET!;

    const signature = crypto
        .createHmac("sha256", secret)
        .update(payload)
        .digest("base64url");

    return `${payload}.${signature}`;
}


export function verifyTicketToken(token: string) {
    try {
        const [payload, signature] = token.split(".");

        if (!payload || !signature) return null;

        const secret = process.env.TICKET_DOWNLOAD_SECRET;
        if (!secret) throw new Error("Ticket secret is missing");

        const expectedSignature = crypto
            .createHmac("sha256", secret)
            .update(payload)
            .digest("base64url");

        const actual = Buffer.from(signature);
        const expected = Buffer.from(expectedSignature);

        if (
            actual.length !== expected.length ||
            !crypto.timingSafeEqual(actual, expected)
        ) {
            return null;
        }

        const decoded = JSON.parse(
            Buffer.from(payload, "base64url").toString("utf8")
        );

        if (
            typeof decoded.bookingId !== "string" ||
            typeof decoded.exp !== "number" ||
            decoded.exp <= Date.now()
        ) {
            return null;
        }

        return decoded as {
            bookingId: string;
            exp: number;
        };

    } catch {
        return null;
    }
}