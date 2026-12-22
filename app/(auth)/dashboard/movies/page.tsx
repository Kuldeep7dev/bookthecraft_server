
"use client";

import BreadCrumb from "@/components/BreadCrumb";
import { axiosInstance } from "@/lib/axiosInstance";
import {
  Eye,
  Hash,
  Pencil,
  Popcorn,
  Trash,
  Film,
  RefreshCw,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import ConfirmationModel from "@/components/ConfirmationModel";

interface Movie {
  _id: number;
  title: string;
  description: string;
  image: string;
  amount: number;
  releaseDate: string;
}

export default function Page() {
  const router = useRouter();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const fetchMovie = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosInstance.get("/movies");
      setMovies(res.data.movie || []);
    } catch (error) {
      console.error("Failed to fetch movies:", error);
      setError("Failed to load movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, []);

  const breadcrumbItems = [
    {
      title: "Movies",
      link: "/dashboard/movies",
    },
  ];

  const deleteMovie = async (id: number) => {
    try {
      await axiosInstance.delete(`/movies/${id}`);

      setIsOpen(false);
      setSelectedMovie(null)

      fetchMovie();
    } catch (error) {
      console.log("Failed to Error To delete Movie");
    }
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 space-y-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div className="space-y-1">
          <BreadCrumb items={breadcrumbItems} />

          <p className="text-sm text-white/70">
            Manage and organize your movie collection.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={fetchMovie}
            disabled={loading}
            title="Refresh movies"
            className="flex items-center cursor-pointer justify-center rounded-xl border border-white/30 bg-white/10 p-2.5 text-white transition-all hover:bg-white/20 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw
              size={19}
              className={loading ? "animate-spin" : ""}
            />
          </button>

          <button
            title="Add Movies"
            onClick={() => router.push("/dashboard/movies/create")}
            className="flex items-center gap-2 cursor-pointer rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#9415F5] shadow-lg shadow-purple-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-50 active:scale-95"
          >
            <Popcorn size={19} />
            Add Movie
          </button>

        </div>
      </div>

      {/* Movie Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

      </div>

      {/* Movie Table Card */}
      <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/5 shadow-2xl shadow-purple-950/20 select-none">

        {/* Table Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/20 px-5 py-4">

          <div>
            <h2 className="text-lg font-bold text-white">
              Movie Collection
            </h2>
            <p className="mt-1 text-xs text-white/60">
              All movies available in your dashboard
            </p>
          </div>

          <div className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
            {movies.length} Movies
          </div>

        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-212.5 border-collapse text-left">

            {/* Table Header */}
            <thead>
              <tr className="bg-white text-[#9415F5]">

                <th className="w-16 px-5 py-4 text-xs font-bold uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    <Hash size={15} />
                    No.
                  </div>
                </th>

                <th className="w-24 px-4 py-4 text-xs font-bold uppercase tracking-wider">
                  Poster
                </th>

                <th className="px-4 py-4 text-xs font-bold uppercase tracking-wider">
                  Movie Title
                </th>

                <th className="w-36 px-4 py-4 text-xs font-bold uppercase tracking-wider">
                  Amount
                </th>

                <th className="w-40 px-4 py-4 text-xs font-bold uppercase tracking-wider">
                  Release Date
                </th>

                <th className="w-44 px-4 py-4 text-center text-xs font-bold uppercase tracking-wider">
                  Actions
                </th>

              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="text-white divide-y divide-white/20">

              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <RefreshCw
                        size={28}
                        className="animate-spin text-white"
                      />
                      <p className="text-sm text-white/70">
                        Loading your movies...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <p className="text-white font-medium">{error}</p>
                    <button
                      onClick={fetchMovie}
                      className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-secondary hover:bg-purple-100"
                    >
                      Try Again
                    </button>
                  </td>
                </tr>
              ) : movies.length > 0 ? (

                movies.map((movie, index) => (
                  <tr
                    key={movie._id}
                    className="group transition-colors duration-200"
                  >

                    {/* Index */}
                    <td className="px-5 py-4 text-sm font-medium text-white/70">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    {/* Poster */}
                    <td className="px-4 py-3">
                      <div className="relative h-16.25 w-12 overflow-hidden rounded-lg border border-white/30 bg-white/10 shadow-md">
                        {movie.image ? (
                          <Image
                            src={movie.image}
                            alt={movie.title}
                            fill
                            sizes="48px"
                            className="object-cover transition-transform duration-300"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Film size={20} />
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Title */}
                    <td className="px-4 py-4">
                      <p className="max-w-62.5 truncate text-sm font-semibold text-white">
                        {movie.title}
                      </p>
                      <p className="mt-1 max-w-62.5 truncate text-xs text-white/60">
                        {movie.description}
                      </p>
                    </td>

                    {/* Amount */}
                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">
                        ₹{movie.amount.toLocaleString("en-IN")}
                      </span>
                    </td>

                    {/* Release Date */}
                    <td className="px-4 py-4 text-sm text-white/80">
                      {new Date(movie.releaseDate).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">

                        <button
                          onClick={() => { router.push(`/dashboard/movies/${movie._id}`) }}
                          type="button"
                          title="View Movie"
                          aria-label={`View ${movie.title}`}
                          className="flex h-9 w-9 items-center cursor-pointer justify-center rounded-lg bg-blue-500 text-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-lg active:scale-95"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          title="Edit Movie"
                          aria-label={`Edit ${movie.title}`}
                          onClick={() => router.push(`/dashboard/movies/${movie._id}/update`)}
                          className="flex h-9 w-9 items-center cursor-pointer justify-center rounded-lg bg-amber-400 text-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-amber-500 hover:shadow-lg active:scale-95"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          title="Delete Movie"
                          aria-label={`Delete ${movie.title}`}
                          onClick={() => {
                            setSelectedMovie(movie);
                            setIsOpen(true)
                          }}
                          className="flex h-9 w-9 items-center cursor-pointer justify-center rounded-lg bg-red-500 text-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-red-600 hover:shadow-lg active:scale-95"
                        >
                          <Trash size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))

              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="rounded-2xl bg-white/10 p-4">
                        <Film size={35} className="text-white/70" />
                      </div>

                      <h3 className="text-lg font-bold text-white">
                        No Movies Found
                      </h3>

                      <p className="text-sm text-white/60">
                        Start by adding your first movie.
                      </p>

                      <button
                        onClick={() =>
                          router.push("/dashboard/movies/create")
                        }
                        className="mt-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#9415F5] transition hover:bg-purple-100"
                      >
                        Add Your First Movie
                      </button>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        {!loading && !error && movies.length > 0 && (
          <div className="flex items-center justify-between border-t border-white/20 px-5 py-4">
            <p className="text-xs text-white/60">
              Showing {movies.length} movies
            </p>

            <p className="text-xs font-medium text-white/70">
              BookMyCraft Admin
            </p>
          </div>
        )}

      </div>

      <ConfirmationModel
        isOpen={isOpen}
        type="danger"
        title="Delete Movie?"
        message={`Are you sure you want to delete "${selectedMovie?.title}"? This action cannot be undone.`}
        onClose={() => {
          setIsOpen(false);
          setSelectedMovie(null);
        }}
        cancelButtonText="Cancel"
        actionButton={
          <button
            onClick={() => {
              if (selectedMovie) {
                deleteMovie(selectedMovie._id)
              }
            }}
            className="w-full rounded-xl bg-red-500 py-2.5 font-semibold text-white transition hover:bg-red-600 cursor-pointer"
          >
            Yes, Delete
          </button>
        }
      />
    </div>
  );
}
