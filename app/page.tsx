'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { pageTransition } from '@/lib/animations';

// Eagerly load above-the-fold components
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';

// Lightweight skeleton loader
const SectionSkeleton = memo(() => (
    <div className="py-20 px-6 animate-pulse">
        <div className="container mx-auto max-w-7xl">
            <div className="h-8 bg-white/5 rounded w-48 mb-4" />
            <div className="h-4 bg-white/5 rounded w-96 max-w-full mb-8" />
            <div className="grid gap-6 md:grid-cols-3">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-64 bg-white/5 rounded-2xl" />
                ))}
            </div>
        </div>
    </div>
));
SectionSkeleton.displayName = 'SectionSkeleton';

// Dynamically import heavy components
const LightRays = dynamic(() => import('@/components/effects/LightRays'), {
    ssr: false,
    loading: () => <div className="fixed inset-0 bg-black" />,
});

// Lazy load below-the-fold sections
const Services = dynamic(() => import('@/components/sections/Services'), {
    ssr: false,
    loading: () => <SectionSkeleton />,
});
const Projects = dynamic(() => import('@/components/sections/Projects'), {
    ssr: false,
    loading: () => <SectionSkeleton />,
});
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), {
    ssr: false,
    loading: () => <SectionSkeleton />,
});
const Contact = dynamic(() => import('@/components/sections/Contact'), {
    ssr: false,
    loading: () => <SectionSkeleton />,
});
const Footer = dynamic(() => import('@/components/layout/Footer'), {
    ssr: false,
});

export default function Home() {
    return (
        <motion.main
            variants={pageTransition}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative min-h-screen"
        >
            {/* Light Rays Background (Fixed) - Lazy loaded */}
            <div className="fixed inset-0 -z-10 bg-black">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#39ff14"
                    raysSpeed={1.5}
                    lightSpread={0.8}
                    rayLength={1.2}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.1}
                    distortion={0.05}
                />
            </div>

            {/* Navigation */}
            <Navbar />

            {/* Critical above-the-fold content */}
            <Hero />

            {/* Lazy-loaded sections */}
            <Services />
            <Projects />
            <Testimonials />
            <Contact />

            {/* Footer */}
            <Footer />
        </motion.main>
    );
}
