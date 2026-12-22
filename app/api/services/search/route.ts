import { connectDB } from "@/lib/connectDb";
import Movie from "@/models/movie.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const query = req.nextUrl.searchParams.get("q")?.trim();

        if (!query || query.length < 2) {
            return NextResponse.json(
                {
                    success: true,
                    count: 0,
                    Movie: []
                },
                { status: 200 }
            )
        }

        const safeQuery = query.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const movies = await Movie.find({
            $or: [
                { title: { $regex: safeQuery, $options: "i" } },
                { description: { $regex: safeQuery, $options: "i" } },
                { category: { $regex: safeQuery, $options: "i" } },
                { cast: { $regex: safeQuery, $options: "i" } },
            ],
        })
            .select("title description amount releaseDate category cast image")
            .limit(20)
            .lean()


        return NextResponse.json(
            {
                success: true,
                count: movies.length,
                movies
            },
            { status: 200 }
        )
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: error instanceof Error
                    ? error.message
                    : "Internal Server Error",
            },
            { status: 500 }
        );
    }
}