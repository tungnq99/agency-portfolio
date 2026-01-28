"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer id="contact" className="bg-surface py-24 px-6">
            <div className="container mx-auto flex flex-col justify-between min-h-[50vh]">
                <div>
                    <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none mb-8">
                        Let's talk.
                    </h2>
                    <a href="mailto:tungnq99@gmail.com" className="text-2xl md:text-4xl text-secondary hover:text-white hover:underline transition-colors decoration-1 underline-offset-8">
                        tungnq99@gmail.com
                    </a>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end mt-24 text-secondary text-sm font-mono uppercase">
                    <div className="flex gap-8 mb-4 md:mb-0">
                        <a href="https://www.instagram.com/" target="_blank" className="hover:text-white transition-colors">Instagram</a>
                        <a href="https://twitter.com/" target="_blank" className="hover:text-white transition-colors">Twitter</a>
                        <a href="https://www.linkedin.com/" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                    <span>© 2026 Agency Portfolio</span>
                </div>
            </div>
        </footer>
    );
}
