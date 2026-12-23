import { connectDB } from "@/lib/connectDb";
import { transporter } from "@/lib/mailer";
import Booking from "@/models/booking.model";
import Movie from "@/models/movie.model";
import { createTicketToken } from "@/lib/ticketToken";
import { ticketTemplate } from "@/templates/ticketTemplete";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const authHeader = req.headers.get("authorization");

        if (!authHeader?.startsWith("Bearer ")) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        };

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET!
        ) as { userId: string };

        const booking = await Booking.find({
            userId: new mongoose.Types.ObjectId(decoded.userId)
        });

        return NextResponse.json(
            {
                message: "Here is your booking",
                booking
            },
            { status: 200 }
        );


    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return NextResponse.json(
                { message: "Invalid or expired token" },
                { status: 401 }
            )
        }

        return NextResponse.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    let session: mongoose.ClientSession | null = null;

    try {
        const { userId, movieId, ticketsPerUser } = await req.json();

        // 1. Validate input
        if (
            !userId ||
            !movieId ||
            !mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(movieId) ||
            !Number.isInteger(ticketsPerUser) ||
            ticketsPerUser < 1 ||
            ticketsPerUser > 10
        ) {
            return NextResponse.json(
                {
                    message: ticketsPerUser > 10
                        ? "You can book a maximum of 10 tickets per booking."
                        : "Invalid booking details"
                },
                { status: 400 }
            );
        }

        await connectDB();

        // 2. Start MongoDB session
        session = await mongoose.startSession();

        let bookingId: mongoose.Types.ObjectId | null = null;

        // 3. Start transaction
        await session.withTransaction(async () => {

            // 4. Atomically deduct available seats
            const movie = await Movie.findOneAndUpdate(
                {
                    _id: movieId,
                    availableSeats: { $gte: ticketsPerUser },
                    maxTicketsPerBooking: { $gte: ticketsPerUser }
                },
                {
                    $inc: {
                        availableSeats: -ticketsPerUser
                    }
                },
                {
                    new: true,
                    session
                }
            );

            if (!movie) {
                const existingMovie = await Movie.findById(movieId)
                    .session(session);

                if (!existingMovie) {
                    throw new Error("Movie not found");
                }

                const maxTickets = Math.min(existingMovie.maxTicketsPerBooking ?? 10, 10);
                if (ticketsPerUser > maxTickets) {
                    throw new Error("Maximum ticket limit exceeded");
                }

                throw new Error("Not enough seats available");
            }

            // 5. Calculate amount on backend
            const totalAmount = movie.amount * ticketsPerUser;

            // 6. Create confirmed booking
            const [createdBooking] = await Booking.create(
                [{
                    userId,
                    movieId,
                    ticketsPerUser,
                    totalAmount,
                    bookingStatus: "confirmed"
                }],
                { session }
            );

            bookingId = createdBooking._id;
        });

        // 7. Transaction committed. Populate booking details.
        if (!bookingId) {
            throw new Error("Booking creation failed");
        }

        const populatedBooking = await Booking.findById(bookingId)
            .populate("userId", "name email")
            .populate("movieId", "title image amount releaseDate")

        if (!populatedBooking) {
            throw new Error("Booking not found");
        }

        const token = createTicketToken(
            populatedBooking._id.toString()
        );

        const secureDownloadUrl =
            `${process.env.NEXT_BASE_URL}/tickets/download?token=${token}`

        // 8. Get populated user and movie details
        const user = populatedBooking.userId as any;
        const movie = populatedBooking.movieId as any;

        // 9. Send booking confirmation email
        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: "Your Booking Confirmed! 🎟️",
                html: ticketTemplate({
                    name: user.name,
                    email: user.email,
                    movie: movie.title,
                    bookingId: populatedBooking._id.toString(),
                    ticketsPerUser: populatedBooking.ticketsPerUser,
                    ticketPrice: movie.amount,
                    totalAmount: populatedBooking.totalAmount,
                    bookingDate: new Date(),
                    movieDate: movie.releaseDate,
                    downloadUrl: secureDownloadUrl,
                }),
            });
        } catch (error) {
            console.error("Booking email failed:", error);
        }

        // 10. Return response
        return NextResponse.json(
            {
                message: "Ticket booked successfully",
                booking: populatedBooking
            },
            { status: 201 }
        );

    } catch (e) {
        console.error("Booking API error:", e);

        const message = e instanceof Error
            ? e.message
            : "Internal Server Error";

        const status =
            message === "Movie not found" ? 404 :
                message === "Maximum ticket limit exceeded" ? 400 :
                    message === "Not enough seats available" ? 409 :
                        500;

        return NextResponse.json(
            { message },
            { status }
        );

    } finally {
        if (session) {
            await session.endSession();
        }
    }
}
