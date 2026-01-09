'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export default function GlassCard({ children, className, hover = false }: GlassCardProps) {
    return (
        <motion.div
            className={cn(
                'relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md',
                'shadow-lg shadow-black/10',
                hover && 'transition-all duration-300 hover:bg-white/10 hover:shadow-xl hover:shadow-accent-primary/20 hover:-translate-y-1',
                className
            )}
            whileHover={hover ? { scale: 1.02 } : undefined}
        >
            {/* Glass effect overlay */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />

            {/* Content */}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
