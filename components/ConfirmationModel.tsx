"use client";

import { ReactNode } from "react";
import {
    AlertTriangle,
    CheckCircle2,
    AlertCircle,
    Info,
    X,
} from "lucide-react";

interface ConfirmationModalProps {
    isOpen: boolean;
    type?: "danger" | "success" | "warning" | "info";
    title?: string;
    message?: string;
    onClose: () => void;
    actionButton: ReactNode;
    cancelButtonText?: string;
}

export default function ConfirmationModal({
    isOpen,
    type = "danger",
    title = "Confirm Action",
    message = "Are you sure you want to continue?",
    onClose,
    actionButton,
    cancelButtonText = "Cancel",
}: ConfirmationModalProps) {
    if (!isOpen) return null;

    const config = {
        danger: {
            icon: <AlertTriangle size={32} />,
            bg: "bg-red-100",
            text: "text-red-600",
        },
        success: {
            icon: <CheckCircle2 size={32} />,
            bg: "bg-green-100",
            text: "text-green-600",
        },
        warning: {
            icon: <AlertCircle size={32} />,
            bg: "bg-yellow-100",
            text: "text-yellow-600",
        },
        info: {
            icon: <Info size={32} />,
            bg: "bg-blue-100",
            text: "text-blue-600",
        },
    };

    const current = config[type];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Modal */}
            <div className="relative w-full max-w-md rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-gray-400 hover:text-black transition cursor-pointer"
                >
                    <X size={20} />
                </button>

                <div className="p-8">
                    {/* Icon */}
                    <div
                        className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full ${current.bg} ${current.text}`}
                    >
                        {current.icon}
                    </div>

                    {/* Content */}
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-gray-900">{title}</h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            {message}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 rounded-xl border border-gray-300 py-2.5 font-medium transition text-black hover:bg-gray-100 cursor-pointer"
                        >
                            {cancelButtonText}
                        </button>

                        <div className="flex-1">
                            {actionButton}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}