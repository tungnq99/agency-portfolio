"use client";

import { motion } from "framer-motion";

const services = [
    "Creative Development",
    "Interactive Experiences",
    "Performance Optimization",
    "Accessible Design",
];

export default function Services() {
    return (
        <section id="services" className="py-32 px-6 bg-background">
            <div className="container mx-auto">
                <h2 className="text-sm font-mono text-secondary mb-16 uppercase tracking-widest">Services</h2>

                <div className="flex flex-col">
                    {services.map((service, index) => (
                        <motion.div
                            key={service}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="border-t border-border py-8 group hover:bg-surface/30 transition-colors cursor-pointer"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-4xl md:text-6xl font-medium tracking-tight group-hover:pl-4 transition-all duration-300">{service}</span>
                                <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-border" />
                </div>
            </div>
        </section>
    );
}
