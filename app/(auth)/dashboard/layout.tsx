"use client";

import Sidebar from "@/components/Sidebar";
import { usePathname } from "next/navigation";
import Providers from "./provider";
import { Suspense } from "react";

function DashboardContent({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    if (pathname === "/dashboard/login") {
        return (
            <div className="min-h-dvh w-full bg-secondary">
                {children}
            </div>
        );
    }

    return (
        <Providers>
            <main className="flex min-h-dvh w-full flex-col md:h-dvh md:overflow-hidden md:flex-row">
                <Sidebar />

                <div className="flex min-h-dvh min-w-0 flex-1 flex-col bg-secondary p-4 text-primary md:ml-70 md:h-full md:min-h-0 md:p-5">
                    {children}
                </div>
            </main>
        </Providers>
    );
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-dvh w-full bg-secondary" />
            }
        >
            <DashboardContent>
                {children}
            </DashboardContent>
        </Suspense>
    );
}