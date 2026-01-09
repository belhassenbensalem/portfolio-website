'use client';

import { memo, useMemo } from 'react';
import { motion, LazyMotion, domAnimation } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Github, Linkedin, ArrowRight, Download } from 'lucide-react';

// Hero data object
const heroData = {
    greeting: 'Hello, I\'m',
    name: 'Belhassen Ben Salem',
    role: 'Creative Developer & IoT Graduate',
    tagline: 'IoT and Embedded Systems graduate passionate about data and digital innovation. I freelance in web development, design, and video editing, building engaging and modern solutions for brands and businesses.',
    image: '/images/ena.png',
    ctas: [
        { label: 'View Projects', href: '#projects', variant: 'primary' as const },
        { label: 'Download CV', href: '/cv.pdf', variant: 'secondary' as const, icon: Download },
    ],
    socials: [
        { name: 'GitHub', href: 'https://github.com/belhassenbensalem', icon: Github },
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/belhassen-ben-salem-9301693a4/', icon: Linkedin },
    ],
    stats: [
        { value: '10+', label: 'Projects Completed' },
        { value: '3', label: 'Services Offered' },
        { value: '+3', label: 'Countries Served' },
    ],
};

export default function Hero() {
    // Memoize animation variants to prevent recreating on every render
    const containerVariants = useMemo(() => ({
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    }), []);

    const leftVariants = useMemo(() => ({
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        },
    }), []);


    const centerVariants = useMemo(() => ({
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
        },
    }), []);

    const rightVariants = useMemo(() => ({
        hidden: { opacity: 0, x: 30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
    }), []);

    const itemVariants = useMemo(() => ({
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
    }), []);

    return (
        <section
            id="hero"
            className="relative flex min-h-screen items-center justify-center px-6 sm:px-8 lg:px-12 pt-32 pb-20"
        >
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* LEFT COLUMN - Content */}
                    <motion.div
                        className="lg:col-span-4 space-y-6"
                        variants={leftVariants}
                    >
                        {/* Greeting */}
                        <motion.p
                            className="text-sm font-medium text-gray-400 uppercase tracking-wider"
                            variants={itemVariants}
                        >
                            {heroData.greeting}
                        </motion.p>

                        {/* Name */}
                        <motion.h1
                            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
                            variants={itemVariants}
                        >
                            {heroData.name}
                        </motion.h1>

                        {/* Divider */}
                        <motion.div
                            className="w-20 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary"
                            variants={itemVariants}
                        />

                        {/* Role */}
                        <motion.p
                            className="text-lg sm:text-xl text-accent-primary font-medium"
                            variants={itemVariants}
                        >
                            {heroData.role}
                        </motion.p>

                        {/* Tagline */}
                        <motion.p
                            className="text-base text-gray-300 leading-relaxed max-w-md"
                            variants={itemVariants}
                        >
                            {heroData.tagline}
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            className="flex flex-wrap gap-4 pt-4"
                            variants={itemVariants}
                        >
                            {heroData.ctas.map((cta, index) => {
                                const Icon = cta.icon;
                                const isExternal = cta.href.endsWith('.pdf');
                                
                                if (isExternal) {
                                    return (
                                        <a
                                            key={index}
                                            href={cta.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`
                          inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium
                          transition-all duration-300
                          focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black
                          ${cta.variant === 'primary'
                                                    ? 'bg-accent-primary text-black hover:bg-accent-primary/90 hover:shadow-lg hover:shadow-accent-primary/30 hover:scale-105'
                                                    : 'bg-white/5 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:scale-105'
                                                }
                        `}
                                        >
                                            {cta.label}
                                            {Icon && <Icon className="h-4 w-4" />}
                                            {!Icon && <ArrowRight className="h-4 w-4" />}
                                        </a>
                                    );
                                }
                                
                                return (
                                    <Link
                                        key={index}
                                        href={cta.href}
                                        className={`
                      inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium
                      transition-all duration-300
                      focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black
                      ${cta.variant === 'primary'
                                                ? 'bg-accent-primary text-black hover:bg-accent-primary/90 hover:shadow-lg hover:shadow-accent-primary/30 hover:scale-105'
                                                : 'bg-white/5 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:scale-105'
                                            }
                    `}
                                    >
                                        {cta.label}
                                        {Icon && <Icon className="h-4 w-4" />}
                                        {!Icon && <ArrowRight className="h-4 w-4" />}
                                    </Link>
                                );
                            })}
                        </motion.div>

                        {/* Social Icons */}
                        <motion.div
                            className="flex gap-4 pt-4"
                            variants={itemVariants}
                        >
                            {heroData.socials.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-gray-400 transition-all duration-300 hover:bg-white/10 hover:border-accent-primary/50 hover:text-accent-primary hover:scale-110 hover:shadow-lg hover:shadow-accent-primary/20 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black"
                                        aria-label={social.name}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </a>
                                );
                            })}
                        </motion.div>
                    </motion.div>

                    {/* CENTER COLUMN - Portrait Image */}
                    <motion.div
                        className="lg:col-span-4 flex justify-center order-first lg:order-none"
                        variants={centerVariants}
                    >
                        <div className="relative">
                            {/* Neon Green Glow Shape Behind Image */}
                            <div className="absolute inset-0 pointer-events-none">
                                {/* Main neon glow blob */}
                                <div
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full opacity-60"
                                    style={{
                                        background: 'radial-gradient(circle, rgba(57, 255, 20, 0.4) 0%, rgba(34, 197, 94, 0.2) 40%, transparent 70%)',
                                        filter: 'blur(60px)',
                                        boxShadow: '0 0 100px rgba(57, 255, 20, 0.3), 0 0 200px rgba(57, 255, 20, 0.2)',
                                    }}
                                />

                                {/* Pulsing glow animation (respects prefers-reduced-motion) */}
                                <motion.div
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] rounded-full"
                                    style={{
                                        background: 'radial-gradient(circle, rgba(57, 255, 20, 0.3) 0%, transparent 60%)',
                                        filter: 'blur(40px)',
                                    }}
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        opacity: [0.4, 0.6, 0.4],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                />
                            </div>

                            {/* Glass Frame */}
                            <div className="relative">
                                {/* Image Container */}
                                <div className="relative overflow-hidden rounded-2xl">
                                    <Image
                                        src={heroData.image}
                                        alt={`${heroData.name} - ${heroData.role}`}
                                        width={500}
                                        height={620}
                                        priority
                                        className="object-cover w-full h-auto"
                                        placeholder="blur"
                                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                    />

                                    {/* Subtle Color Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-accent-primary/10 to-transparent mix-blend-overlay pointer-events-none" />
                                </div>
                            </div>

                            {/* Decorative Glow Orbs */}
                            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-primary/20 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-accent-secondary/20 rounded-full blur-3xl pointer-events-none" />
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN - Stats */}
                    <motion.div
                        className="lg:col-span-4 space-y-8"
                        variants={rightVariants}
                    >
                        <div className="flex flex-col gap-8 lg:items-end">
                            {heroData.stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="flex flex-col lg:items-end"
                                    variants={itemVariants}
                                >
                                    <div className="text-5xl sm:text-6xl font-bold text-white bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-gray-400 uppercase tracking-wider mt-2">
                                        {stat.label}
                                    </div>
                                    {index < heroData.stats.length - 1 && (
                                        <div className="w-full lg:w-32 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mt-6" />
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0, y: -10 }}
                animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                        delay: 1.2,
                        duration: 0.6,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    },
                }}
            >
                <svg className="h-6 w-6 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </motion.div>
        </section>
    );
}
