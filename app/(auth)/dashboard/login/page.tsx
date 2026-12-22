"use client"

import React, { useState } from 'react'
import { signIn } from "next-auth/react";
import { useRouter } from 'next/navigation';

export default function Page() {
    const [login, setLogin] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useRouter();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (!login.email.trim() || !login.password.trim()) {
                setError("All field are required!")
                return;
            }

            setLoading(true);

            const res = await signIn("credentials", {
                email: login.email,
                password: login.password,
                redirect: false
            });


            if (!res?.ok) {
                setError("Login Failed")
            } else {
                navigate.push('/dashboard');
            }
        } catch (error) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen px-4 font-mono bg-secondary">
            <div className="w-full max-w-md border border-gray-200 p-8 bg-white rounded-2xl shadow-sm">

                <div className="mb-8">
                    <h3 className="text-3xl font-semibold tracking-wider text-gray-900">
                        Welcome Back
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">
                        Sign in to your account to continue.
                    </p>
                </div>

                <form className="space-y-5" onSubmit={handleLogin}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>
                        <input
                        id='email'
                        name='username'

                            type="email"
                            placeholder="you@example.com"
                            value={login.email}
                            onChange={(e) =>
                                setLogin({ ...login, email: e.target.value })
                            }
                            autoCorrect='off'
                            spellCheck={false}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                        </div>

                        <input
                        id='password'
                        name='password'
                            type="password"
                            placeholder="Enter your password"
                            value={login.password}
                            onChange={(e) =>
                                setLogin({ ...login, password: e.target.value })
                            }
                            autoCorrect='off'
                            spellCheck={false}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                        />
                    </div>

                    {error && (
                        <p className='text-sm text-danger'>{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-secondary text-white py-3 rounded-lg font-medium hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

            </div>
        </div>
    )
}