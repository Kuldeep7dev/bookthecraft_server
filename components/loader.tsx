
"use client";

import { LoaderCircle } from "lucide-react";

export default function Loader() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center">
            <LoaderCircle
                size={40}
                strokeWidth={2}
                className="animate-spin text-secondary"
            />
        </div>
    );
}
