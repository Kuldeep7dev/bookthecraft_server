"use client";

import { axiosInstance } from "@/lib/axiosInstance";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    ArrowLeft,
    CalendarDays,
    IndianRupee,
    Film,
    RefreshCw,
    Pencil,
    Hash,
    Armchair,
    Tags,
    Users,
} from "lucide-react";
import { formatDate } from "@/lib/timeing";
import BreadCrumb from "@/components/BreadCrumb";

interface Movie {
    _id: string;
    title: string;
    description: string;
    image: string;
    amount: number;
    releaseDate: string;
    category?: string[] | string;
    cast?: string[] | string;
    availableSeats?: number;
    maxTicketsPerBooking?: number;
    createdAt: string;
    updatedAt: string;
}

export default function MovieDetails() {
    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const params = useParams();
    const router = useRouter();

    const id = params.id as string;

    const fetchMovieById = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await axiosInstance.get(`/movies/${id}`);

            if (res.data.success) {
                setMovie(res.data.movie);
            } else {
                setError(res.data.message || "Movie not found");
            }
        } catch (error) {
            setError("Failed to fetch movie details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchMovieById();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-white">
                    <RefreshCw size={30} className="animate-spin" />
                    <p className="text-sm text-white/70">
                        Loading movie details...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4 text-white">
                <Film size={45} />

                <h2 className="text-xl font-bold">
                    {error || "Movie not found"}
                </h2>

                <button
                    onClick={fetchMovieById}
                    className="rounded-xl bg-white px-5 py-2 font-bold text-[#9415F5]"
                >
                    Try Again
                </button>

                <button
                    onClick={() => router.back()}
                    className="text-sm text-white/70"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const categories = Array.isArray(movie.category)
        ? movie.category
        : movie.category
            ? movie.category
                .split(",")
                .map((category) => category.trim())
                .filter(Boolean)
            : [];

    const cast = Array.isArray(movie.cast)
        ? movie.cast
        : movie.cast
            ? movie.cast
                .split(",")
                .map((name) => name.trim())
                .filter(Boolean)
            : [];

    const breadcrumbItems = [
        {
            title: "Movies",
            link: "/dashboard/movies",
        },
        {
            title: `${movie.title}`,
        },
    ];

    return (
        <div className="flex min-h-0 w-full min-w-0 max-w-full flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto p-3 sm:p-4 select-none">

            {/* Header */}
            <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm text-white/60">
                        <BreadCrumb items={breadcrumbItems} />
                    </div>

                    <h1 className="mt-2 text-2xl font-bold text-white">
                        Movie Details
                    </h1>

                    <p className="mt-1 text-sm text-white/70">
                        View and manage your movie information.
                    </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">

                    <button
                        onClick={() => router.push("/dashboard/movies")}
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                    >
                        <ArrowLeft size={17} />
                        Back
                    </button>

                    <button
                        onClick={() =>
                            router.push(`/dashboard/movies/${movie._id}/update`)
                        }
                        className="flex items-center cursor-pointer gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#9415F5] shadow-lg transition hover:bg-purple-100"
                    >
                        <Pencil size={17} />
                        Edit Movie
                    </button>

                </div>
            </div>

            {/* Movie Details Card */}
            <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-white/30 bg-white/5 shadow-2xl shadow-purple-950/20">

                {/* Card Header */}
                <div className="border-b border-white/20 px-4 py-3">
                    <h2 className="text-lg font-bold text-white">
                        Movie Information
                    </h2>

                    <p className="mt-1 text-xs text-white/60">
                        Complete information about your selected movie
                    </p>
                </div>

                {/* Card Content */}
                <div className="grid min-w-0 grid-cols-1 gap-5 p-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:p-6">

                    {/* Movie Poster */}
                    <div className="min-w-0 space-y-2">

                        <div className="relative aspect-3/4 w-full overflow-hidden rounded-2xl border border-white/30 bg-white/10 shadow-xl">

                            {movie.image ? (
                                <img
                                    src={movie.image}
                                    alt={movie.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-white/50">
                                    <Film size={60} />
                                </div>
                            )}

                        </div>

                        <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-3">
                            <p className="text-xs text-white/50">
                                Movie ID
                            </p>

                            <div className="mt-2 flex min-w-0 items-center gap-2 break-all text-sm font-medium text-white">
                                <Hash size={15} className="shrink-0" />
                                <span className="break-all">
                                    {movie._id}
                                </span>
                            </div>
                        </div>

                    </div>

                    {/* Movie Information */}
                    <div className="min-w-0 space-y-4">

                        {/* Title */}
                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                                Movie Title
                            </p>

                            <h1 className="mt-2 wrap-break-words text-2xl font-bold text-white sm:text-3xl">
                                {movie.title}
                            </h1>
                        </div>

                        {/* Movie Facts */}
                        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">

                            {/* Amount */}
                            <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-3">
                                <div className="flex items-center gap-2 text-white/60">
                                    <IndianRupee size={17} />

                                    <span className="text-xs font-semibold">
                                        Movie Amount
                                    </span>
                                </div>

                                <h2 className="mt-3 wrap-break-words text-2xl font-bold text-white">
                                    ₹{movie.amount.toLocaleString("en-IN")}
                                </h2>
                            </div>

                            {/* Release Date */}
                            <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-3">
                                <div className="flex items-center gap-2 text-white/60">
                                    <CalendarDays size={17} />

                                    <span className="text-xs font-semibold">
                                        Release Date
                                    </span>
                                </div>

                                <h2 className="mt-3 wrap-break-words text-xl font-bold text-white">
                                    {formatDate(movie.releaseDate)}
                                </h2>
                            </div>

                            {/* Category */}
                            <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-3">
                                <div className="flex items-center gap-2 text-white/60">
                                    <Tags size={17} />

                                    <span className="text-xs font-semibold">
                                        Category
                                    </span>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {categories.length ? (
                                        categories.map((category) => (
                                            <span
                                                key={category}
                                                className="max-w-full wrap-break-words rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white"
                                            >
                                                {category}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-sm text-white/50">
                                            No category added
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Available Seats */}
                            <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-3">
                                <div className="flex items-center gap-2 text-white/60">
                                    <Armchair size={17} />

                                    <span className="text-xs font-semibold">
                                        Available Seats
                                    </span>
                                </div>

                                <h2 className="mt-3 text-2xl font-bold text-white">
                                    {movie.availableSeats ?? "—"}
                                </h2>
                            </div>

                        </div>

                        {/* Cast */}
                        <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-4">
                            <h3 className="text-sm font-bold text-white">
                                Cast
                            </h3>

                            {cast.length ? (
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {cast.map((name, index) => (
                                        <span
                                            key={`${name}-${index}`}
                                            className="max-w-full wrap-break-words rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/80"
                                        >
                                            {name}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-3 text-sm text-white/50">
                                    No cast information added.
                                </p>
                            )}
                        </div>

                        {/* Description */}
                        <div className="min-w-0 rounded-xl border border-white/20 bg-white/10 p-4">

                            <h3 className="text-sm font-bold text-white">
                                Movie Description
                            </h3>

                            <p className="mt-3 wrap-break-words text-sm leading-7 text-white/70">
                                {movie.description}
                            </p>

                        </div>

                        {/* Timestamps */}
                        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">

                            <div className="min-w-0">
                                <p className="text-xs text-white/50">
                                    Created At
                                </p>

                                <p className="mt-1 text-sm font-medium text-white">
                                    {formatDate(movie.createdAt)}
                                </p>
                            </div>

                            <div className="min-w-0">
                                <p className="text-xs text-white/50">
                                    Last Updated
                                </p>

                                <p className="mt-1 text-sm font-medium text-white">
                                    {formatDate(movie.updatedAt)}
                                </p>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col justify-between gap-2 border-t border-white/20 px-4 py-3 sm:flex-row">
                    <p className="text-xs text-white/60">
                        Movie Details
                    </p>

                    <p className="text-xs font-medium text-white/70">
                        BookMyCraft Admin
                    </p>
                </div>

            </div>
        </div>
    );
}