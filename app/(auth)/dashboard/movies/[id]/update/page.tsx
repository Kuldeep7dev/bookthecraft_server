"use client";

import BreadCrumb from "@/components/BreadCrumb";
import { axiosInstance } from "@/lib/axiosInstance";
import {
    AlertCircle,
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    Film,
    ImagePlus,
    IndianRupee,
    Loader2,
    Upload,
    X,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

export default function UpdateMoviePage() {
    const router = useRouter();
    const params = useParams();
    const movieId = Array.isArray(params.id) ? params.id[0] : params.id;

    const [movie, setMovie] = useState({
        title: "",
        description: "",
        cast: "",
        category: "",
        amount: "",
        availableSeats: "",
        releaseDate: "",
        image: null as File | null,
    });

    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>("");
    const [success, setSuccess] = useState<string | null>("");
    const [existingImage, setExistingImage] = useState("");

    const fileRef = useRef<HTMLInputElement>(null);

    // Image Validation
    const handleImageChange = (file?: File) => {
        if (!file) return;

        if (
            !["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
                file.type
            )
        ) {
            setError("Only JPG, JPEG, PNG, and WEBP images are allowed.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            return;
        }

        setError("");
        setMovie((prev) => ({ ...prev, image: file }));
    };

    // Reset Form
    const resetForm = () => {
        setMovie({
            title: "",
            description: "",
            cast: "",
            category: "",
            amount: "",
            availableSeats: "",
            releaseDate: "",
            image: null,
        });

        setError("");
        setSuccess("");

        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    // Fetch Movie
    const fetchMovieById = async (id: string) => {
        try {
            setLoading(true);
            setError("");

            const res = await axiosInstance.get(`/movies/${id}`);
            const data = res.data.movie;

            setMovie({
                title: data.title ?? "",
                description: data.description ?? "",
                cast: Array.isArray(data.cast)
                    ? data.cast.join(", ")
                    : String(data.cast ?? ""),
                category: Array.isArray(data.category)
                    ? data.category.join(", ")
                    : String(data.category ?? ""),
                amount: String(data.amount ?? ""),
                availableSeats: String(data.availableSeats ?? ""),
                releaseDate: data.releaseDate
                    ? new Date(data.releaseDate).toISOString().slice(0, 10)
                    : "",
                image: null,
            });

            setExistingImage(data.image ?? "");
        } catch (error) {
            console.error("GET ERROR:", error);
            setError("Failed to fetch movie.");
        } finally {
            setLoading(false);
        }
    };

    // Update Movie
    const updateMovie = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            if (
                !movie.title.trim() ||
                !movie.description.trim() ||
                !movie.cast.trim() ||
                !movie.category.trim() ||
                !movie.amount ||
                movie.availableSeats === "" ||
                !movie.releaseDate
            ) {
                setError("Please complete all required movie fields.");
                return;
            }

            if (
                !Number.isInteger(Number(movie.availableSeats)) ||
                Number(movie.availableSeats) < 0
            ) {
                setError(
                    "Available seats must be a whole number of 0 or more."
                );
                return;
            }

            setLoading(true);
            setError("");
            setSuccess("");

            const formData = new FormData();

            formData.append("title", movie.title);
            formData.append("description", movie.description);
            formData.append("cast", movie.cast);
            formData.append("category", movie.category);
            formData.append("amount", movie.amount);
            formData.append("availableSeats", movie.availableSeats);
            formData.append("releaseDate", movie.releaseDate);

            if (movie.image) {
                formData.append("image", movie.image);
            }

            await axiosInstance.put(`/movies/${movieId}`, formData);

            setSuccess("Movie updated Successfully");
            router.push("/dashboard/movies");
        } catch (error) {
            const message = (
                error as {
                    response?: {
                        data?: {
                            message?: string;
                        };
                    };
                }
            ).response?.data?.message;

            setError(message ?? "Failed to update movie.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (movieId) {
            fetchMovieById(movieId);
        }
    }, [movieId]);

    const breadcrumbItems = [
        {
            title: "Movies",
            link: "/dashboard/movies",
        },
        {
            title: "Update",
        },
    ];

    return (
        <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">

            {/* Navbar */}
            <div className="sticky top-0 z-30 -mx-4 -mt-4 mb-2 flex shrink-0 items-center justify-between bg-secondary px-4 py-3 sm:px-8">

                <BreadCrumb items={breadcrumbItems} />

                <button
                    type="button"
                    onClick={() => router.push("/dashboard/movies")}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

            </div>

            {/* Main Content */}
            <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto bg-secondary px-3 py-3 text-white sm:px-5 lg:overflow-y-hidden lg:px-8">

                {/* Center Container */}
                <div className="mx-auto my-auto w-full max-w-362.5">

                    {/* Header */}
                    <div className="mb-3">

                        <p className="mb-1 text-xs font-medium text-white/60">
                            MOVIE MANAGEMENT
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Update Movie
                        </h1>

                    </div>

                    {/* Form Card */}
                    <form
                        onSubmit={updateMovie}
                        className="grid min-w-0 grid-cols-1 items-start gap-4 rounded-2xl bg-white p-4 text-gray-900 shadow-xl sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] xl:gap-5"
                    >

                        {/* Left: Movie Details */}
                        <div className="min-w-0 space-y-3">

                            {/* Section Heading */}
                            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-secondary">
                                    <Film size={19} />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold">
                                        Movie Information
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Update the movie detail
                                    </p>
                                </div>

                            </div>

                            {/* Title */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Movie Title <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter movie title"
                                    value={movie.title}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            title: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Description <span className="text-secondary">*</span>
                                </label>

                                <textarea
                                    rows={3}
                                    placeholder="Write a short description about the movie..."
                                    value={movie.description}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            description: e.target.value,
                                        })
                                    }
                                    className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            {/* Cast */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Cast <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Actor One, Actor Two"
                                    value={movie.cast}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            cast: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Separate cast names with commas.
                                </p>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Category <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Action, Drama"
                                    value={movie.category}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            category: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Enter valid categories separated by commas.
                                </p>
                            </div>

                            {/* Ticket Price */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Ticket Price <span className="text-secondary">*</span>
                                </label>

                                <div className="relative">

                                    <IndianRupee
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="Enter ticket price"
                                        value={movie.amount}
                                        onChange={(e) =>
                                            setMovie({
                                                ...movie,
                                                amount: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                    />

                                </div>

                                <p className="mt-1 text-xs text-gray-400">
                                    Price for one ticket.
                                </p>
                            </div>

                            {/* Available Seats */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Available Seats <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    placeholder="Enter available seats"
                                    value={movie.availableSeats}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            availableSeats: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Set the remaining tickets available for this movie.
                                </p>
                            </div>

                            {/* Release Date */}
                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold">

                                    <CalendarDays
                                        size={16}
                                        className="text-secondary"
                                    />

                                    Release Date <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="date"
                                    value={movie.releaseDate}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            releaseDate: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                            </div>

                        </div>

                        {/* Right: Image Upload */}
                        <div className="min-w-0">

                            {/* Section Heading */}
                            <div className="mb-3 flex items-center gap-3 border-b border-gray-100 pb-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-secondary">
                                    <ImagePlus size={19} />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold">
                                        Movie Poster
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Upload a poster image
                                    </p>
                                </div>

                            </div>

                            {/* Hidden File Input */}
                            <input
                                ref={fileRef}
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                    handleImageChange(e.target.files?.[0])
                                }
                            />

                            {/* Image Preview */}
                            {movie.image || existingImage ? (

                                <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">

                                    <img
                                        src={
                                            movie.image
                                                ? URL.createObjectURL(movie.image)
                                                : existingImage
                                        }
                                        alt="Movie poster"
                                        className="h-64 w-full object-contain"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMovie((prev) => ({
                                                ...prev,
                                                image: null,
                                            }));

                                            setExistingImage("");

                                            if (fileRef.current) {
                                                fileRef.current.value = "";
                                            }
                                        }}
                                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-500 cursor-pointer"
                                    >
                                        <X size={17} />
                                    </button>

                                </div>

                            ) : (

                                <button
                                    type="button"
                                    onClick={() => fileRef.current?.click()}
                                    className="flex min-h-64 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-purple-200 bg-purple-50/50 px-5 text-center transition hover:border-secondary hover:bg-purple-50"
                                >

                                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-secondary">
                                        <Upload size={24} />
                                    </div>

                                    <p className="text-sm font-semibold text-gray-800">
                                        Click to upload poster
                                    </p>

                                    <p className="mt-2 text-xs text-gray-500">
                                        PNG, JPG or WEBP
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Maximum file size: 5 MB
                                    </p>

                                </button>

                            )}

                            {/* Poster Guidelines */}
                            <div className="mt-3 rounded-lg bg-gray-50 p-3">

                                <p className="text-xs font-semibold text-gray-700">
                                    Poster guidelines
                                </p>

                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                    Use a clear, high-quality movie poster.
                                    Portrait images work best for movie listings.
                                </p>

                            </div>

                        </div>

                        {/* Feedback + Submit */}
                        <div className="min-w-0 space-y-2 lg:col-span-2">

                            {error && (
                                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-2.5 text-sm text-red-600">
                                    <AlertCircle size={17} />
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="flex items-center gap-2 rounded-lg bg-green-50 p-2.5 text-sm text-green-700">
                                    <CheckCircle2 size={17} />
                                    {success}
                                </div>
                            )}

                            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={loading}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Reset Form
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2
                                                size={17}
                                                className="animate-spin"
                                            />
                                            Updating Movie...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={17} />
                                            Update Movie
                                        </>
                                    )}
                                </button>

                            </div>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}