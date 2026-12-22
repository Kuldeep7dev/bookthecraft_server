
interface OTPTemplateProps {
    name: string;
    otp: string;
    expiresIn?: number;
}

export function otpTemplate({
    name,
    otp,
    expiresIn = 5,
}: OTPTemplateProps): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>BookMyCraft OTP</title>
    </head>

    <body style="
        margin: 0;
        padding: 0;
        background-color: #f4f5f7;
        font-family: Arial, Helvetica, sans-serif;
    ">
        <table width="100%" cellpadding="0" cellspacing="0"
            style="padding: 40px 15px;">
            <tr>
                <td align="center">

                    <table width="100%" cellpadding="0" cellspacing="0"
                        style="
                            max-width: 480px;
                            background: #ffffff;
                            border-radius: 12px;
                            padding: 35px;
                        ">

                        <tr>
                            <td align="center">
                                <h1 style="
                                    margin: 0;
                                    color: #171717;
                                    font-size: 26px;
                                ">
                                    BookMyCraft
                                </h1>

                                <p style="color: #777777; font-size: 14px;">
                                    Secure account verification
                                </p>
                            </td>
                        </tr>

                        <tr>
                            <td style="padding-top: 25px;">
                                <h2 style="color: #222222; font-size: 21px;">
                                    Hello ${escapeHtml(name)},
                                </h2>

                                <p style="
                                    color: #666666;
                                    font-size: 14px;
                                    line-height: 1.6;
                                ">
                                    Use the verification code below to
                                    complete your BookMyCraft login.
                                </p>
                            </td>
                        </tr>

                        <tr>
                            <td align="center" style="padding: 25px 0;">
                                <div style="
                                    display: inline-block;
                                    background: #f4f5f7;
                                    border-radius: 8px;
                                    padding: 18px 35px;
                                    color: #171717;
                                    font-size: 32px;
                                    font-weight: bold;
                                    letter-spacing: 10px;
                                ">
                                    ${otp}
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <p style="
                                    color: #777777;
                                    font-size: 13px;
                                    line-height: 1.6;
                                ">
                                    This OTP expires in
                                    <strong>${expiresIn} minute(s)</strong>.
                                    Do not share this code with anyone.
                                </p>

                                <p style="
                                    color: #777777;
                                    font-size: 13px;
                                    line-height: 1.6;
                                ">
                                    If you did not request this login,
                                    you can safely ignore this email.
                                </p>
                            </td>
                        </tr>

                        <tr>
                            <td style="
                                padding-top: 25px;
                                border-top: 1px solid #eeeeee;
                            ">
                                <p style="
                                    color: #999999;
                                    font-size: 12px;
                                    text-align: center;
                                ">
                                    © ${new Date().getFullYear()} BookMyCraft.
                                    All rights reserved.
                                </p>
                            </td>
                        </tr>

                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
}

function escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[char];
    });
}
