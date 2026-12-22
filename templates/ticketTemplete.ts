
interface TicketTemplateProps {
    name: string;
    email: string;
    movie: string;
    bookingId: string;
    ticketsPerUser: number;
    ticketPrice: number;
    totalAmount: number;
    bookingDate: Date | string;
    movieDate: Date | string;
    downloadUrl: string;
}

export function ticketTemplate(data: TicketTemplateProps) {
    const formatDate = (date: Date | string) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

    return `
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,sans-serif;">

        <div style="max-width:600px;margin:30px auto;background:#ffffff;border-radius:12px;overflow:hidden;">

            <div style="background:#171717;padding:28px;text-align:center;color:white;">
                <h1 style="margin:0;">BookTheCraft</h1>
                <p style="color:#d4d4d4;">Your booking is confirmed!</p>
            </div>

            <div style="padding:25px;">

                <h2 style="color:#16a34a;text-align:center;">
                    🎉 Booking Confirmed
                </h2>

                <p>Hello <strong>${data.name}</strong>,</p>

                <p>Your movie ticket booking has been successfully confirmed.</p>

                <div style="background:#f9fafb;padding:18px;border-radius:8px;margin:20px 0;">
                    <h3 style="margin-top:0;">Customer Details</h3>
                    <p><strong>Name:</strong> ${data.name}</p>
                    <p><strong>Email:</strong> ${data.email}</p>
                    <p><strong>Booking ID:</strong> ${data.bookingId}</p>
                    <p><strong>Booking Date:</strong> ${formatDate(data.bookingDate)}</p>
                </div>

                <div style="background:#f9fafb;padding:18px;border-radius:8px;margin:20px 0;">
                    <h3 style="margin-top:0;">Movie Details</h3>

                    <p><strong>Movie:</strong> ${data.movie}</p>
                    <p><strong>Movie Date:</strong> ${formatDate(data.movieDate)}</p>
                    <p><strong>Ticket Quantity:</strong> ${data.ticketsPerUser}</p>
                </div>

                <div style="background:#f9fafb;padding:18px;border-radius:8px;margin:20px 0;">
                    <h3 style="margin-top:0;">Payment Summary</h3>
                    <p><strong>Price per Ticket:</strong> ₹${data.ticketPrice}</p>
                    <p><strong>Quantity:</strong> ${data.ticketsPerUser}</p>

                    <hr style="border:0;border-top:1px solid #ddd;" />

                    <h2 style="color:#16a34a;">
                        Total Amount: ₹${data.totalAmount}
                    </h2>
                </div>

                <!-- Download Ticket Button -->
                <div style="text-align:center;margin:30px 0;">
                    <a href="${data.downloadUrl}"
                        target="_blank"
                        style="display:inline-block;background:#171717;color:#ffffff;
                        text-decoration:none;padding:15px 30px;border-radius:8px;
                        font-weight:bold;font-size:15px;">
                        🎟️ Download Your Ticket PDF
                    </a>
                </div>

                <p style="text-align:center;color:#525252;">
                    Please keep your ticket ready for entry.
                </p>

            </div>

            <div style="background:#171717;padding:18px;text-align:center;color:#d4d4d4;">
                <p>Thank you for choosing BookTheCraft!</p>
                <small>© ${new Date().getFullYear()} BookTheCraft. All rights reserved.</small>
            </div>

        </div>
    </body>
    </html>
    `;
}
