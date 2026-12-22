"use client";

import {
    Film,
    LayoutDashboard,
    LucideIcon,
    Users,
    Clapperboard,
    LogOut,
    Ticket,
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

interface SidebarProps {
    title: string;
    icon: LucideIcon;
    page: string;
}

export default function Sidebar() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const router = useRouter();

    const SideNav: SidebarProps[] = [
        {
            title: "Dashboard",
            icon: LayoutDashboard,
            page: "/dashboard",
        },
        {
            title: "Movies",
            icon: Film,
            page: "/dashboard/movies",
        },
        {
            title: "Users",
            icon: Users,
            page: "/dashboard/users",
        },
        {
            title: "Bookings",
            icon: Ticket,
            page: '/dashboard/bookings'
        }
    ];

    return (
        <aside className="fixed left-0 top-0 z-40 flex h-screen w-70 shrink-0 flex-col border-r border-secondary bg-white text-gray-800 select-none max-md:relative max-md:left-auto max-md:top-auto max-md:h-auto max-md:w-full">

            {/* Logo */}
            <div className="flex h-20 items-center gap-3 border-b border-gray-100 px-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                    <Clapperboard size={22} />
                </div>

                <div>
                    <h1 className="text-lg font-bold tracking-tight text-gray-900">
                        BookMy<span className="text-purple-600">Craft</span>
                    </h1>
                    <p className="text-xs text-gray-400">
                        Admin Dashboard
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-4 py-7">
                <p className="mb-5 px-2 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                    Main Menu
                </p>

                <nav className="space-y-2">
                    {SideNav.map((item) => {
                        const Icon = item.icon;

                        const isActive =
                            pathname === item.page ||
                            (
                                item.page !== "/dashboard" &&
                                pathname.startsWith(`${item.page}/`)
                            );

                        return (
                            <Link
                                key={item.page}
                                href={item.page}
                                className={`group relative flex items-center justify-between px-3.5 py-3 transition-all duration-200 ${isActive
                                    ? "rounded-l-xl rounded-r-none bg-purple-600 text-white shadow-md shadow-purple-200 after:absolute after:-right-4 after:top-0 after:h-full after:w-4 after:bg-purple-600"
                                    : "rounded-xl text-gray-500 hover:bg-purple-50 hover:text-purple-600"
                                    }`}
                            >
                                <div className="relative z-10 flex items-center gap-3">
                                    <Icon
                                        size={19}
                                        strokeWidth={2}
                                        className={
                                            isActive
                                                ? "text-white"
                                                : "text-gray-500 group-hover:text-purple-600"
                                        }
                                    />

                                    <span className="text-sm font-semibold">
                                        {item.title}
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Admin Profile */}
            <div className="border-t border-gray-100 p-4 transition-all duration-200 hover:bg-purple-50">
                <div className="flex items-center gap-3 rounded-xl p-2">

                    <Link
                        href="/dashboard/admin/profile"
                        className="flex min-w-0 flex-1 items-center gap-3"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-700">
                            {session?.user?.name?.charAt(0).toUpperCase() || "A"}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-gray-800">
                                {session?.user?.name}
                            </p>

                            <p className="text-xs text-gray-400">
                                {session?.user?.role}
                            </p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={async () => {
                            await signOut({ redirect: false });
                            router.push("/dashboard/login");
                        }}
                        aria-label="Logout"
                        className="cursor-pointer text-gray-400 transition hover:text-red-500"
                    >
                        <LogOut size={18} />
                    </button>

                </div>
            </div>
        </aside>
    );
}
