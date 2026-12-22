interface WelcomeEmailProps {
    name: string;
}

export function welcomeEmail({ name }: WelcomeEmailProps) {
    return `
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial; padding: 20px;">
            <h1>Welcome, ${name}!</h1>
            <p>Your account has been created successfully.</p>
            <p>Thanks for joining us.</p>
        </body>
        </html>
    `;
}