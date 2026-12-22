
import { connectDB } from "@/lib/connectDb";
import Movie from "@/models/movie.model";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid movie ID"
                },
                { status: 400 }
            );
        }

        const movie = await Movie.findById(id).lean();

        if (!movie) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Movie not found"
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                movie
            },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: error instanceof Error
                    ? error.message
                    : "Internal Server Error"
            },
            { status: 500 }
        );
    }
}
