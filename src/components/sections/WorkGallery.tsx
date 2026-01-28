"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const projects = [
    { id: 1, title: "Devnote", category: "Web Design", year: "2024", link: "https://devnote-one.vercel.app/", video: "/videos/devnote.mp4" },
    { id: 2, title: "Travel", category: "Web Design", year: "2024", link: "https://travel-page-pi-kohl.vercel.app/", video: "/videos/travel.mp4" },
    { id: 3, title: "Prodmast", category: "Web Design", year: "2023", link: "https://prodmast-orcin.vercel.app/", video: "/videos/prodmast.mp4" },
    { id: 4, title: "Coffee Vintage", category: "Web Design", year: "2026", link: "https://coffee-vintage.vercel.app/", video: "/videos/coffee.mp4" },
];

export default function WorkGallery() {
    return (
        <section id="work" className="py-24 px-6 bg-background">
            <div className="container mx-auto">
                <h2 className="text-sm font-mono text-secondary mb-12 uppercase tracking-widest">Selected Work</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={cn("group cursor-pointer", index % 2 === 1 ? "md:mt-24" : "")}
                        >
                            <div className="aspect-[4/3] bg-surface rounded-sm overflow-hidden relative mb-6">
                                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                                <video
                                    src={project.video}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="flex justify-between items-baseline border-b border-border pb-4 group-hover:border-accent transition-colors duration-300">
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                    <h3 className="text-3xl font-medium">{project.title}</h3>
                                </a>
                                <span className="text-secondary font-mono text-sm">{project.category} — {project.year}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
