'use client';

import { useState, useRef, KeyboardEvent, memo, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/projects';

// Categories
const categories = [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web Development' },
    { id: 'graphic', label: 'Graphic Design' },
    { id: 'video', label: 'Video Editing' },
] as const;

type CategoryId = typeof categories[number]['id'];

function Projects() {
    const [activeTab, setActiveTab] = useState<CategoryId>('all');
    const [showAll, setShowAll] = useState(false);
    const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

    // Filter projects based on active tab
    const filteredProjects = activeTab === 'all'
        ? projects
        : projects.filter(p => p.category === activeTab);

    // Limit displayed projects
    const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

    // Keyboard navigation for tabs
    const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const tabs = tabsRef.current.filter(Boolean);
        let newIndex = index;

        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                newIndex = index > 0 ? index - 1 : tabs.length - 1;
                break;
            case 'ArrowRight':
                e.preventDefault();
                newIndex = index < tabs.length - 1 ? index + 1 : 0;
                break;
            case 'Home':
                e.preventDefault();
                newIndex = 0;
                break;
            case 'End':
                e.preventDefault();
                newIndex = tabs.length - 1;
                break;
            default:
                return;
        }

        tabs[newIndex]?.focus();
        setActiveTab(categories[newIndex].id);
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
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
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        },
        exit: {
            opacity: 0,
            scale: 0.95,
            transition: {
                duration: 0.3,
            },
        },
    };

    return (
        <section id="projects" className="relative py-20 px-6 sm:px-8 lg:px-12">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    <p className="mb-3 text-sm font-medium text-accent-primary uppercase tracking-wider">
                        Portfolio
                    </p>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
                        Featured <span className="text-accent-primary">Projects</span>
                    </h2>
                    <p className="text-base text-gray-300 max-w-2xl mx-auto">
                        Explore my latest work across design, development, and innovation
                    </p>
                </motion.div>

                {/* Tab Filters */}
                <motion.div
                    className="flex justify-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div
                        role="tablist"
                        aria-label="Project categories"
                        className="inline-flex flex-wrap gap-3 p-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10"
                    >
                        {categories.map((category, index) => (
                            <button
                                key={category.id}
                                ref={(el) => { tabsRef.current[index] = el; }}
                                role="tab"
                                aria-selected={activeTab === category.id}
                                aria-controls={`tabpanel-${category.id}`}
                                tabIndex={activeTab === category.id ? 0 : -1}
                                onClick={() => setActiveTab(category.id)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className={`
                  px-6 py-2.5 rounded-full text-sm font-medium
                  transition-all duration-300
                  focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black
                  ${activeTab === category.id
                                        ? 'bg-accent-primary text-black shadow-lg shadow-accent-primary/30'
                                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                                    }
                `}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Grid */}
                <div
                    role="tabpanel"
                    id={`tabpanel-${activeTab}`}
                    aria-labelledby={`tab-${activeTab}`}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            exit="exit"
                            viewport={{ once: true, margin: "-100px" }}
                        >
                            {displayedProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    variants={cardVariants}
                                    className="group"
                                    layout
                                >
                                    <Link href={`/projects/${project.slug}`} className="block h-full">
                                        {/* Glass Card */}
                                        <div className="relative h-full rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden shadow-xl shadow-black/20 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-primary/10">
                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                            {/* Image */}
                                            <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20">
                                                <Image
                                                    src={project.imageSrc}
                                                    alt={project.title}
                                                    fill
                                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                />
                                                {/* Image Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                                {/* Category Badge */}
                                                <div className="absolute top-4 left-4">
                                                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white">
                                                        {project.category === 'web' ? 'Web Development' : project.category === 'graphic' ? 'Graphic Design' : 'Video Editing'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="relative p-6 space-y-4">
                                                <h3 className="text-xl font-bold text-white group-hover:text-accent-primary transition-colors duration-300">
                                                    {project.title}
                                                </h3>

                                                <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed">
                                                    {project.description}
                                                </p>

                                                {/* Tags */}
                                                <div className="flex flex-wrap gap-2">
                                                    {project.tags.slice(0, 3).map((tag, i) => (
                                                        <span
                                                            key={i}
                                                            className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-gray-400"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* See More Link */}
                                                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary transition-all duration-300 group-hover:gap-3">
                                                    View Details
                                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* View More Button */}
                {filteredProjects.length > 6 && (
                    <motion.div
                        className="flex justify-center mt-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-accent-primary/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black"
                        >
                            {showAll ? 'Show Less' : 'View More Projects'}
                            <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${showAll ? 'rotate-90' : ''}`} />
                        </button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}

export default memo(Projects);
