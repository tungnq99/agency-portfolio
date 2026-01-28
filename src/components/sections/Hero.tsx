"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-background/80 z-10" />
                <Image
                    src="/images/hero-bg.png"
                    alt="Abstract digital background"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
            </div>

            <div className="container mx-auto relative z-10">
                <div className="max-w-4xl">
                    <motion.h1
                        className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9]"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }}
                    >
                        <span className="block overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                                className="block"
                            >
                                Hi, I'm Tung
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden text-accent">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                                className="block"
                            >
                                Frontend Developer
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                                className="block"
                            >
                                Web Designer
                            </motion.span>
                        </span>
                    </motion.h1>

                    <motion.p
                        className="mt-8 text-xl text-secondary max-w-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Specializing in TailwindCSS, React, and interactive animations. I build performant, responsive websites designed for every device.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
