import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "./connectDb";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },

            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Missing credentials");
                }

                await connectDB();

                const user = await User.findOne({
                    email: credentials.email,
                });

                if (!user) {
                    throw new Error("User not found");
                }

                const isMatch = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!isMatch) {
                    throw new Error("Invalid credentials");
                }

                if (
                    user.role !== "Admin" &&
                    user.role !== "SuperAdmin"
                ) {
                    throw new Error("Only Admin and SuperAdmin can access the Dashboard")
                }

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role
                };
            },
        }),
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as string
            }
            return session;
        },
    },

    session: {
        strategy: "jwt",
        maxAge: 60 * 60 * 24,
    },

    pages: {
        signIn: "/dashboard/login",
        error: "/dashboard/login",
    },

    secret: process.env.NEXTAUTH_SECRET,
};