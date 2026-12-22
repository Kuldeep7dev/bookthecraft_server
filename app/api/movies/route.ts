import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { connectDB } from "@/lib/connectDb";
import Movie from "@/models/movie.model";

export async function GET() {
    try {
        await connectDB();
        const movie = await Movie.find();

        return NextResponse.json({
            message: "User fetch Successfully",
            movie: movie
        }, { status: 200 });


    } catch (error) {
        return NextResponse.json(
            { message: error instanceof Error ? error.message : "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const formData = await req.formData();

        const title = String(formData.get("title") ?? "").trim();
        const description = String(formData.get("description") ?? "").trim();
        const cast = String(formData.get("cast") ?? "")
            .split(",")
            .map((name) => name.trim())
            .filter(Boolean);
        const category = [...new Set(
            formData
                .getAll("category")
                .flatMap((value) => String(value).split(","))
                .map((value) => value.trim())
                .filter(Boolean)
        )];
        const amount = Number(formData.get("amount"));
        const availableSeats = Number(formData.get("availableSeats"));
        const maxTicketsPerBookingValue = formData.get("maxTicketsPerBooking");
        const maxTicketsPerBooking = maxTicketsPerBookingValue === null
            ? 10
            : Number(maxTicketsPerBookingValue);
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
            availableSeats < 1 ||
            !Number.isInteger(maxTicketsPerBooking) ||
            maxTicketsPerBooking < 1 ||
            maxTicketsPerBooking > 10 ||
            Number.isNaN(releaseDate.getTime()) ||
            !(image instanceof File)
        ) {
            return NextResponse.json(
                { success: false, message: "Invalid form data" },
                { status: 400 }
            );
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(image.type) || image.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                { success: false, message: "Invalid image or image exceeds 5MB" },
                { status: 400 }
            );
        }

        const uploadDir = path.join(
            process.cwd(),
            "public/uploads/movies"
        );

        await fs.mkdir(uploadDir, { recursive: true });

        const extension = {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/webp": ".webp",
        }[image.type]!;

        const filename = `${randomUUID()}${extension}`;
        

        const bytes = await image.arrayBuffer();
        const buffer = Buffer.from(bytes);
        

        const filePath = path.join(uploadDir, filename);

        await fs.writeFile(filePath, buffer);

        const existingMovie = await Movie.findOne({
            title: title.trim(),
            description: description.trim(),
            image: `/uploads/movies/${filename}`,
        });
        
        if (existingMovie) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Movie already exists",
                },
                { status: 409 }
            );
        }

        try {
            const movie = await Movie.create({
                title,
                description,
                cast,
                category,
                amount,
                releaseDate,
                availableSeats,
                maxTicketsPerBooking,
                image: `/uploads/movies/${filename}`,
            });

            return NextResponse.json(
                {
                    message: "Movie added successfully",
                    movie: movie,
                },
                { status: 201 }
            );
        } catch (error) {
            await fs.unlink(filePath).catch(() => { });
            throw error;
        }

    } catch (error) {
        console.error(error);

        if (error instanceof Error && error.name === "ValidationError") {
            return NextResponse.json(
                { success: false, message: "Please enter valid movie categories and details." },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { success: false, message: "Movie upload failed" },
            { status: 500 }
        );
    }
}
