'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { fadeInUp } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface SectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
    containerClassName?: string;
}

export default function Section({ children, id, className, containerClassName }: SectionProps) {
    return (
        <section id={id} className={cn('py-20 md:py-32', className)}>
            <motion.div
                className={cn('container mx-auto px-4 sm:px-6 lg:px-8', containerClassName)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeInUp}
            >
                {children}
            </motion.div>
        </section>
    );
}
