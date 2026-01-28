"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // Assuming utils exists, or I will create it. Need clsx/tailwind-merge.

const links = [
    { name: "Work", href: "/#work" },
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white">
            <div className="absolute inset-0 backdrop-blur-md bg-background/50 -z-10" />
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
                    Agency
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium hover:text-accent transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                <Link
                    href="/contact"
                    className="hidden md:inline-flex items-center justify-center px-6 py-2 text-sm font-medium border border-border rounded-full hover:bg-white hover:text-black transition-all"
                >
                    Let's Talk
                </Link>
            </div>
        </header>
    );
}
