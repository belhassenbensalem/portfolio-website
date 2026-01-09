'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Rocket } from 'lucide-react';

const services = [
    {
        id: 1,
        icon: Code,
        title: 'Web Development',
        subtitle: 'Modern Web Solutions',
        description: 'Building responsive, modern websites and web applications using the latest technologies and frameworks.',
        link: '#',
    },
    {
        id: 2,
        icon: Palette,
        title: 'Graphic Design',
        subtitle: 'Visual Creativity',
        description: 'Creating stunning visual designs, logos, branding materials, and digital artwork that captivate audiences.',
        link: '#',
    },
    {
        id: 3,
        icon: Rocket,
        title: 'Video Editing',
        subtitle: 'Professional Editing',
        description: 'Transforming raw footage into polished, engaging videos with professional editing, effects, and storytelling.',
        link: '#',
    },
];

function Services() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <section id="services" className="relative py-20 px-6 sm:px-8 lg:px-12">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    className="mb-16 grid gap-8 lg:grid-cols-2 items-end"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Left Side - Label & Heading */}
                    <motion.div variants={itemVariants}>
                        <p className="mb-3 text-sm font-medium text-accent-primary uppercase tracking-wider">
                            My Services
                        </p>
                        <h2 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
                            WHAT I&apos;M
                            <br />
                            <span className="text-accent-primary">OFFERING</span>
                        </h2>
                    </motion.div>

                    {/* Right Side - Description */}
                    <motion.div
                        className="flex flex-col gap-6 lg:items-end"
                        variants={itemVariants}
                    >
                        <p className="text-base text-gray-300 leading-relaxed lg:text-right lg:max-w-md">
                            Delivering exceptional digital experiences through innovative solutions,
                            creative design, and technical excellence.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Service Cards Grid */}
                <motion.div
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {services.map((service) => {
                        const IconComponent = service.icon;
                        return (
                            <motion.div
                                key={service.id}
                                variants={cardVariants}
                                className="group relative"
                            >
                                {/* Glass Card */}
                                <div className="relative h-full rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-8 shadow-xl shadow-black/20 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-primary/10">
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                    {/* Icon Container */}
                                    <div className="relative mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 group-hover:bg-accent-primary/20 group-hover:border-accent-primary/40">
                                        <IconComponent className="h-6 w-6 text-accent-primary" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative">
                                        <h3 className="mb-2 text-2xl font-bold text-white">
                                            {service.title}
                                        </h3>
                                        <p className="mb-4 text-sm font-medium text-accent-primary">
                                            {service.subtitle}
                                        </p>
                                        <p className="text-base text-gray-300 leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

export default memo(Services);
