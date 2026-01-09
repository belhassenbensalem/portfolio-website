'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className,
    onClick,
    href,
    type = 'button',
}: ButtonProps) {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black';

    const variants = {
        primary: 'bg-accent-primary text-black hover:bg-accent-primary/90 hover:shadow-lg hover:shadow-accent-primary/50',
        secondary: 'bg-accent-secondary text-white hover:bg-accent-secondary/90 hover:shadow-lg hover:shadow-accent-secondary/50',
        outline: 'border-2 border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-black',
        ghost: 'text-white hover:bg-white/10',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    if (href) {
        return (
            <a
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                href={href}
            >
                {children}
            </a>
        );
    }

    return (
        <motion.button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type={type}
            onClick={onClick}
        >
            {children}
        </motion.button>
    );
}
