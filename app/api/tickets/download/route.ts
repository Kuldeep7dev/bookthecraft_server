import { connectDB } from "@/lib/connectDb";
import generateTicket from "@/lib/generateTicket";
import { verifyTicketToken } from "@/lib/ticketToken";
import Booking from "@/models/booking.model";
import mongoose from "mongoose";
import { connection, NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    await connection();

    try {
        const token = req.nextUrl.searchParams.get("token");

        if (!token) {
            return NextResponse.json(
                {message: "Download Token is Required"},
                {status: 400}
            )
        };

        const payload = verifyTicketToken(token);

        if (!payload) {
            return NextResponse.json(
                {message: "Invalid or expired download link"},
                {status: 401}
            )
        }

        if (!mongoose.Types.ObjectId.isValid(payload.bookingId)) {
            return NextResponse.json(
                {message: "Invalid booking ID"},
                {status: 400}
            )
        }

        await connectDB();

        const booking = await Booking.findById(payload.bookingId)
            .populate("userId", "name email")
            .populate("movieId", "title amount releaseDate");

        if (!booking) {
            return NextResponse.json(
                { message: "Booking not found" },
                { status: 404 }
            );
        }

        if (booking.bookingStatus !== "confirmed") {
            return NextResponse.json(
                { message: "This booking is not confirmed" },
                { status: 409 }
            );
        }

        const user = booking.userId as unknown as {
            _id: mongoose.Types.ObjectId;
            name: string;
            email: string
        };

        const movie = booking.movieId as unknown as {
            _id: mongoose.Types.ObjectId;
            title: string;
            amount: number;
            releaseDate: Date;
        };

        if (!user?._id || !movie?._id) {
            return NextResponse.json(
                { message: "Booking details are incomplete" },
                { status: 500 }
            );
        }

        const pdfBuffer = await generateTicket({
            bookingId: booking._id.toString(),
            name: user.name,
            email: user.email,
            movie: movie.title,
            ticketsPerUser: booking.ticketsPerUser,
            ticketPrice: movie.amount,
            totalAmount: booking.totalAmount,
            bookingDate: booking.createdAt,
            movieDate: movie.releaseDate,
        });

        return new Response(new Uint8Array(pdfBuffer), {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition":
                    `attachment; filename="BookTheCraft-${booking._id}.pdf"`,
                    "Content-Length": pdfBuffer.length.toString(),
                    "Cache-Control": "private, no-store",
            }
        })
    } catch (error) {
        console.log("Yaha h wo error jaha se tickey download nahi ho rahi h: ", error);
        
        return NextResponse.json(
            {message: "Unable To Download Ticket"},
            {status: 500}
        )
    }
}
