'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Clock, User, Wrench, CheckCircle } from 'lucide-react';
import { getProjectBySlug, projects, Project } from '@/lib/projects';

export default function ProjectDetailPage() {
    const params = useParams();
    const [project, setProject] = useState<Project | null | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (params.slug) {
            const slug = params.slug as string;
            const foundProject = getProjectBySlug(slug);
            setProject(foundProject || null);
            setIsLoading(false);
        }
    }, [params.slug]);

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading project...</p>
                </div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
                    <p className="text-gray-400 mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-primary text-black font-medium hover:bg-accent-primary/90 transition-all"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Projects
                    </Link>
                </div>
            </div>
        );
    }

    const categoryLabel = project.category === 'web' ? 'Web Development' : project.category === 'graphic' ? 'Graphic Design' : 'Video Editing';

    return (
        <main className="min-h-screen bg-black">
            {/* Hero Section */}
            <section className="relative pt-24 pb-12 px-6 sm:px-8 lg:px-12">
                <div className="container mx-auto max-w-6xl">
                    {/* Back Button */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link
                            href="/#projects"
                            className="inline-flex items-center gap-2 text-gray-400 hover:text-accent-primary transition-colors mb-8"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Projects
                        </Link>
                    </motion.div>

                    {/* Category Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <span className="inline-block px-4 py-1.5 text-sm font-medium rounded-full bg-accent-primary/20 border border-accent-primary/30 text-accent-primary mb-4">
                            {categoryLabel}
                        </span>
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {project.title}
                    </motion.h1>

                    {/* Tags */}
                    <motion.div
                        className="flex flex-wrap gap-2 mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        {project.tags.map((tag, i) => (
                            <span
                                key={i}
                                className="px-4 py-1.5 text-sm font-medium rounded-full bg-white/5 border border-white/10 text-gray-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        {/* External Link */}
                        {project.href && (
                            <a
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-primary text-black font-medium hover:bg-accent-primary/90 hover:scale-105 transition-all"
                            >
                                View Live Project
                                <ExternalLink className="h-4 w-4" />
                            </a>
                        )}
                        
                        {/* Drive Link for browsing all versions */}
                        {project.driveLink && (
                            <a
                                href={project.driveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 hover:scale-105 transition-all"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M7.71 3.5L1.15 15l3.43 6 2.29-4h11.7l-3.43-6L7.71 3.5zm.86 1.73L14 14.5H5.43l3.14-9.27zm9.43 9.27H10l6.57-9.27L19.43 14.5z"/>
                                </svg>
                                Browse All Versions
                            </a>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Main Image */}
            <section className="px-6 sm:px-8 lg:px-12 pb-12">
                <div className="container mx-auto max-w-6xl flex justify-center">
                    <motion.div
                        className="relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 min-h-[300px]"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <Image
                            src={project.imageSrc}
                            alt={project.title}
                            width={800}
                            height={600}
                            className="object-contain max-h-[80vh] w-auto h-auto"
                            priority
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = '/images/placeholder.png';
                            }}
                        />
                    </motion.div>
                </div>
            </section>

            {/* Project Details */}
            <section className="px-6 sm:px-8 lg:px-12 py-12">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <motion.div
                            className="lg:col-span-2 space-y-8"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            {/* Description */}
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-4">About the Project</h2>
                                <p className="text-gray-300 leading-relaxed text-lg">
                                    {project.fullDescription}
                                </p>
                            </div>

                            {/* Features */}
                            {project.features && project.features.length > 0 && (
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
                                    <ul className="grid sm:grid-cols-2 gap-3">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <CheckCircle className="h-5 w-5 text-accent-primary flex-shrink-0 mt-0.5" />
                                                <span className="text-gray-300">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </motion.div>

                        {/* Sidebar */}
                        <motion.div
                            className="space-y-6"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                        >
                            {/* Project Info Card */}
                            <div className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-6 space-y-6">
                                <h3 className="text-xl font-bold text-white">Project Info</h3>

                                {project.client && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center">
                                            <User className="h-5 w-5 text-accent-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400">Client</p>
                                            <p className="text-white font-medium">{project.client}</p>
                                        </div>
                                    </div>
                                )}

                                {project.duration && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center">
                                            <Clock className="h-5 w-5 text-accent-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400">Duration</p>
                                            <p className="text-white font-medium">{project.duration}</p>
                                        </div>
                                    </div>
                                )}

                                {project.tools && project.tools.length > 0 && (
                                    <div>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center">
                                                <Wrench className="h-5 w-5 text-accent-primary" />
                                            </div>
                                            <p className="text-sm text-gray-400">Tools Used</p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tools.map((tool, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-gray-300"
                                                >
                                                    {tool}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* CTA Card */}
                            <div className="rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 border border-accent-primary/30 p-6">
                                <h3 className="text-xl font-bold text-white mb-2">Interested in working together?</h3>
                                <p className="text-gray-300 text-sm mb-4">Let&apos;s discuss your project and bring your ideas to life.</p>
                                <Link
                                    href="/#contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-primary text-black font-medium hover:bg-accent-primary/90 transition-all w-full justify-center"
                                >
                                    Get in Touch
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Other Projects */}
            <section className="px-6 sm:px-8 lg:px-12 py-12 border-t border-white/10">
                <div className="container mx-auto max-w-6xl">
                    <motion.h2
                        className="text-3xl font-bold text-white mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Other Projects
                    </motion.h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects
                            .filter(p => p.id !== project.id)
                            .slice(0, 3)
                            .map((otherProject) => (
                                <motion.div
                                    key={otherProject.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <Link
                                        href={`/projects/${otherProject.slug}`}
                                        className="group block rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all"
                                    >
                                        <div className="relative aspect-video bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20">
                                            <Image
                                                src={otherProject.imageSrc}
                                                alt={otherProject.title}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-lg font-bold text-white group-hover:text-accent-primary transition-colors">
                                                {otherProject.title}
                                            </h3>
                                            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                                                {otherProject.description}
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
