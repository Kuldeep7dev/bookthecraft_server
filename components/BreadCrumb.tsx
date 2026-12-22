import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface BreadCrumbItem {
    title: string;
    link?: string;
}

interface BreadCrumbProps {
    items?: BreadCrumbItem[];
}

export default function BreadCrumb({
    items = [],
}: BreadCrumbProps) {
    const breadcrumbItems: BreadCrumbItem[] = [
        {
            title: "Dashboard",
            link: "/dashboard",
        },
        ...items,
    ];

    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm select-none">
                {breadcrumbItems.map((item, index) => {
                    const isLast = index === breadcrumbItems.length - 1;

                    return (
                        <li
                            key={`${item.title}-${index}`}
                            className="flex items-center gap-1"
                        >
                            {isLast || !item.link ? (
                                <span
                                    aria-current={isLast ? "page" : undefined}
                                    className="font-medium text-neutral"
                                >
                                    {item.title}
                                </span>
                            ) : (
                                <>
                                    <Link
                                        href={item.link}
                                        className="text-primary hover:underline"
                                    >
                                        {item.title}
                                    </Link>

                                    <ChevronRight
                                        size={16}
                                        className="text-neutral"
                                    />
                                </>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}