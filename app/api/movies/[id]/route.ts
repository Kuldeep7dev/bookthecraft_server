import { connectDB } from "@/lib/connectDb";
import Movie from "@/models/movie.model";
import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import mongoose from "mongoose";


export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json({ success: false, message: "Invalid movie ID" }, { status: 400 });
        }

        const movie = await Movie.findById(id);

        if (!movie) {
            return NextResponse.json({
                success: false,
                message: "Movie not found",
            }, { status: 404 });
        };

        return NextResponse.json({
            success: true,
            message: "Successfully fetch testimonials.",
            movie: movie
        })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: "Error fetching movie"
        }, { status: 500 })
    }
};

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();

        const { id } = await params;
        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json({ success: false, message: "Invalid movie ID" }, { status: 400 });
        }

        const formData = await req.formData();
        const title = String(formData.get("title") ?? "").trim();
        const description = String(formData.get("description") ?? "").trim();
        const cast = String(formData.get("cast") ?? "")
            .split(",")
            .map((name) => name.trim())
            .filter(Boolean);
        const category = String(formData.get("category") ?? "")
            .split(",")
            .map((value) => value.trim())
            .filter(Boolean);
        const amount = Number(formData.get("amount"));
        const availableSeats = Number(formData.get("availableSeats"));
        const releaseDate = new Date(String(formData.get("releaseDate") ?? ""));
        const image = formData.get("image");

        if (
            !title ||
            !description ||
            cast.length === 0 ||
            category.length === 0 ||
            !Number.isFinite(amount) ||
            amount < 0 ||
            !Number.isInteger(availableSeats) ||
            availableSeats < 0 ||
            Number.isNaN(releaseDate.getTime())
        ) {
            return NextResponse.json(
                { success: false, message: "Please provide valid movie details, cast, category, and available seats" },
                { status: 400 }
            );
        }

        let imagePath: string | undefined;
        if (image instanceof File) {
            const allowedTypes: Record<string, string> = {
                "image/jpeg": ".jpg",
                "image/png": ".png",
                "image/webp": ".webp",
            };
            if (!allowedTypes[image.type] || image.size > 5 * 1024 * 1024) {
                return NextResponse.json({ success: false, message: "Use a JPG, PNG, or WEBP image up to 5 MB" }, { status: 400 });
            }

            const filename = `${randomUUID()}${allowedTypes[image.type]}`;
            const uploadDir = path.join(process.cwd(), "public/uploads/movies");
            await fs.mkdir(uploadDir, { recursive: true });
            await fs.writeFile(path.join(uploadDir, filename), Buffer.from(await image.arrayBuffer()));
            imagePath = `/uploads/movies/${filename}`;
        }

        const movie = await Movie.findByIdAndUpdate(
            id,
            {
                title,
                description,
                cast,
                category,
                amount,
                availableSeats,
                releaseDate,
                ...(imagePath ? { image: imagePath } : {}),
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!movie) {
            return NextResponse.json({
                message: "Movie Not Found"
            }, { status: 404 })
        };

        return NextResponse.json(
            {
                message: "Movie Updated Successfully",
                movie: movie
            }, { status: 200 }
        );
    } catch (error) {
        console.error("Movie update failed:", error);
        if (error instanceof Error && error.name === "ValidationError") {
            return NextResponse.json(
                { success: false, message: "Please enter valid movie categories and details." },
                { status: 400 }
            );
        }
        return NextResponse.json({
            message: error instanceof Error ? error.message : "Failed to update movie"
        }, { status: 500 })
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();

        const { id } = await params;
        const movie = await Movie.findByIdAndDelete(id);

        if (!movie) {
            return NextResponse.json(
                { message: "Movie not fund to delete" },
                { status: 400 }
            )
        };

        return NextResponse.json(
            {
                message: "Movie deleted Successfully",
                movie: movie
            },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json({
            message: "Somenthing went wrong"
        }, { status: 500 })
    }
}
