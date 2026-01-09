'use client';

import { useEffect, useRef, useState } from 'react';

export default function LiquidGlassBackground() {
    const [isVisible, setIsVisible] = useState(true);
    const animationRef = useRef<number>();

    useEffect(() => {
        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setIsVisible(!mediaQuery.matches);

        const handleChange = (e: MediaQueryListEvent) => {
            setIsVisible(!e.matches);
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        // Pause animation when tab is hidden
        const handleVisibilityChange = () => {
            if (document.hidden) {
                if (animationRef.current) {
                    cancelAnimationFrame(animationRef.current);
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [isVisible]);

    if (!isVisible) {
        return (
            <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-gray-900 to-black" />
        );
    }

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
            {/* Base gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary/10 via-transparent to-accent-secondary/10 opacity-50" />

            {/* Blob 1 */}
            <div
                className="absolute left-1/4 top-1/4 h-96 w-96 animate-blob rounded-full bg-accent-primary/30 blur-3xl filter"
                style={{ animationDelay: '0s' }}
            />

            {/* Blob 2 */}
            <div
                className="absolute right-1/4 top-1/3 h-96 w-96 animate-blob-slow rounded-full bg-accent-secondary/30 blur-3xl filter"
                style={{ animationDelay: '2s' }}
            />

            {/* Blob 3 */}
            <div
                className="absolute bottom-1/4 left-1/3 h-96 w-96 animate-blob rounded-full bg-accent-primary/20 blur-3xl filter"
                style={{ animationDelay: '4s' }}
            />

            {/* Noise grain texture */}
            <div className="noise-grain absolute inset-0 opacity-[0.015]" />

            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/50" />
        </div>
    );
}
