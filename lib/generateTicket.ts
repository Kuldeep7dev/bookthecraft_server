
import PDFDocument from "pdfkit";

interface TicketData {
    bookingId: string;
    name: string;
    email: string;
    movie: string;
    ticketsPerUser: number;
    ticketPrice: number;
    totalAmount: number;
    bookingDate: Date;
    movieDate: Date;
}

export default function generateTicket(data: TicketData): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({
            size: "A5",
            margin: 35,
        });

        const chunks: Buffer[] = [];

        const purple = "#9717FA";
        const dark = "#171717";
        const muted = "#777777";

        const formatDate = (date?: Date) => {
            if (!date) return "Not Available";

            const parsedDate = new Date(date);

            return isNaN(parsedDate.getTime())
                ? "Not Available"
                : parsedDate.toLocaleDateString("en-IN");
        };

        doc.on("data", (chunk: Buffer) => chunks.push(chunk));

        doc.on("end", () => {
            resolve(Buffer.concat(chunks));
        });

        doc.on("error", reject);

        // Header
        doc.rect(0, 0, 420, 125).fill(dark);

        doc.fillColor("#ffffff")
            .font("Helvetica-Bold")
            .fontSize(21)
            .text("BOOKTHECRAFT", 35, 32);

        doc.fillColor("#cccccc")
            .font("Helvetica")
            .fontSize(10)
            .text("YOUR MOVIE E-TICKET", 35, 62);

        // Booking confirmation badge
        doc.roundedRect(35, 88, 112, 22, 11)
            .fill("#292929");

        doc.fillColor("#A8F0B0")
            .font("Helvetica-Bold")
            .fontSize(9)
            .text("BOOKING CONFIRMED", 44, 95);

        // Purple separator
        doc.rect(0, 125, 420, 4).fill(purple);

        // Movie title
        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .fontSize(19)
            .text(data.movie || "Movie Ticket", 35, 151, {
                width: 350,
            });

        doc.fillColor(muted)
            .font("Helvetica")
            .fontSize(9)
            .text("MOVIE BOOKING", 35, 181);

        // Customer details section
        doc.moveTo(35, 210)
            .lineTo(385, 210)
            .strokeColor("#E5E5E5")
            .stroke();

        doc.fillColor(purple)
            .font("Helvetica-Bold")
            .fontSize(11)
            .text("CUSTOMER DETAILS", 35, 226);

        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .fontSize(10)
            .text("Name", 35, 251);

        doc.fillColor(muted)
            .font("Helvetica")
            .text(data.name || "Not Available", 35, 267, {
                width: 155,
            });

        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .text("Email", 220, 251);

        doc.fillColor(muted)
            .font("Helvetica")
            .text(data.email || "Not Available", 220, 267, {
                width: 165,
            });

        // Ticket details section
        doc.moveTo(35, 300)
            .lineTo(385, 300)
            .strokeColor("#E5E5E5")
            .stroke();

        doc.fillColor(purple)
            .font("Helvetica-Bold")
            .fontSize(11)
            .text("TICKET DETAILS", 35, 316);

        doc.fillColor(muted)
            .font("Helvetica")
            .fontSize(10)
            .text("Number of tickets", 35, 345);

        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .text(String(data.ticketsPerUser), 300, 345, {
                width: 85,
                align: "right",
            });

        doc.fillColor(muted)
            .font("Helvetica")
            .text("Price per ticket", 35, 368);

        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .text(`Rs. ${data.ticketPrice}`, 300, 368, {
                width: 85,
                align: "right",
            });

        // Total amount card
        doc.roundedRect(35, 397, 350, 55, 10)
            .fill("#F5EDFF");

        doc.fillColor(purple)
            .font("Helvetica-Bold")
            .fontSize(11)
            .text("TOTAL AMOUNT", 50, 419);

        doc.fillColor(purple)
            .fontSize(19)
            .text(`Rs. ${data.totalAmount}`, 220, 413, {
                width: 150,
                align: "right",
            });

        // Booking information
        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .fontSize(10)
            .text("Booking Information", 35, 473);

        doc.fillColor(muted)
            .font("Helvetica")
            .fontSize(9)
            .text(`Booking Date: ${formatDate(data.bookingDate)}`, 35, 493);

        doc.text(`Movie Date: ${formatDate(data.movieDate)}`, 220, 493);

        // Booking ID
        doc.moveTo(35, 518)
            .lineTo(385, 518)
            .strokeColor("#E5E5E5")
            .stroke();

        doc.fillColor(muted)
            .fontSize(8)
            .text("BOOKING ID", 35, 531);

        doc.fillColor(dark)
            .font("Helvetica-Bold")
            .fontSize(9)
            .text(data.bookingId, 35, 545, {
                width: 350,
            });

        // Footer
        doc.fillColor(purple)
            .font("Helvetica-Bold")
            .fontSize(9)
            .text("THANK YOU FOR BOOKING WITH BOOKTHECRAFT!", 35, 570, {
                width: 350,
                align: "center",
            });

        doc.end();
    });
}
