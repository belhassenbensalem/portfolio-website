'use client';

import { useRef, useEffect, useState, memo, useCallback } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
    {
        id: 1,
        quote: "Working with this developer was an absolute pleasure. The attention to detail and commitment to quality exceeded our expectations.",
        author: "Chahin Barrani",
        role: "CEO-Founder",
        company: "Menance.tn",
        image: "/testimonials/chahin.png",
    },
    {
        id: 2,
        quote: "Exceptional work! The project was delivered on time and the final product was exactly what we envisioned. Highly recommended!",
        author: "Hamdi Ahmed",
        role: "CEO ",
        company: "Interdit.tn",
        image: "/testimonials/wajih.png",
    },
    {
        id: 3,
        quote: "A true professional who brings creativity and technical expertise to every project. Our website has never looked better!",
        author: "Moslem Salah",
        role: "Marketing Director",
        company: "StridX",
        image: "/testimonials/moslem.png",
    },
    {
        id: 4,
        quote: "Outstanding communication and problem-solving skills. Turned our complex requirements into a beautiful, functional solution.",
        author: "Ahmed Klibi",
        role: "CTO",
        company: "Moutchyy",
        image: "/testimonials/bohmid.png",
    },
    {
        id: 5,
        quote: "The level of professionalism and expertise is unmatched. Every interaction was smooth and the results speak for themselves.",
        author: "Yassin Jbebli",
        role: "Founder",
        company: "JBebliCompany",
        image: "/testimonials/jbebli.png",
    },
];

// Duplicate testimonials for infinite scroll effect
const infiniteTestimonials = [...testimonials, ...testimonials, ...testimonials];

function Testimonials() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const isScrollingRef = useRef(false);
    const [isMounted, setIsMounted] = useState(false);
    const [isAutoScrolling, setIsAutoScrolling] = useState(true);
    const baseVelocity = 0.5; // Pixels per frame for auto-scroll

    // Mount check to prevent hydration mismatch
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Get the width of one set of testimonials
    const getOneSetWidth = useCallback(() => {
        if (scrollRef.current) {
            return scrollRef.current.scrollWidth / 3;
        }
        return 0;
    }, []);

    // Auto-scroll animation with infinite loop
    useAnimationFrame(() => {
        if (isMounted && isAutoScrolling && scrollRef.current && !isScrollingRef.current) {
            const oneSetWidth = getOneSetWidth();
            
            // Seamlessly reset to middle set when reaching the end of middle set
            if (scrollRef.current.scrollLeft >= oneSetWidth * 2) {
                scrollRef.current.scrollLeft = oneSetWidth;
            }
            // If scrolled back before the first set, jump to middle
            else if (scrollRef.current.scrollLeft <= 0) {
                scrollRef.current.scrollLeft = oneSetWidth;
            }
            
            scrollRef.current.scrollLeft += baseVelocity;
        }
    });

    // Initialize scroll position to middle set
    useEffect(() => {
        if (isMounted && scrollRef.current) {
            const oneSetWidth = scrollRef.current.scrollWidth / 3;
            scrollRef.current.scrollLeft = oneSetWidth;
        }
    }, [isMounted]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const scroll = useCallback((direction: 'left' | 'right') => {
        if (!scrollRef.current || isScrollingRef.current) return;
        
        // Clear any existing timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        
        // Stop auto-scroll and mark as scrolling
        setIsAutoScrolling(false);
        isScrollingRef.current = true;
        
        const scrollAmount = 456; // Card width + gap
        const currentScroll = scrollRef.current.scrollLeft;
        const oneSetWidth = scrollRef.current.scrollWidth / 3;
        
        let newScrollLeft = direction === 'left'
            ? currentScroll - scrollAmount
            : currentScroll + scrollAmount;

        scrollRef.current.scrollTo({
            left: newScrollLeft,
            behavior: 'smooth',
        });
        
        // Allow next scroll after animation completes and handle infinite loop
        setTimeout(() => {
            if (scrollRef.current) {
                // Reset to middle set if we've gone too far
                if (scrollRef.current.scrollLeft >= oneSetWidth * 2) {
                    scrollRef.current.scrollLeft = oneSetWidth + (scrollRef.current.scrollLeft - oneSetWidth * 2);
                } else if (scrollRef.current.scrollLeft < oneSetWidth * 0.1) {
                    scrollRef.current.scrollLeft = oneSetWidth + scrollRef.current.scrollLeft;
                }
            }
            isScrollingRef.current = false;
        }, 450);
        
        // Resume auto-scroll after 4 seconds of inactivity
        timeoutRef.current = setTimeout(() => {
            setIsAutoScrolling(true);
        }, 4000);
    }, []);

    const handleMouseEnter = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsAutoScrolling(false);
    }, []);
    
    const handleMouseLeave = useCallback(() => {
        // Resume auto-scroll after a short delay
        timeoutRef.current = setTimeout(() => {
            setIsAutoScrolling(true);
        }, 1000);
    }, []);

    return (
        <section id="testimonials" className="relative py-20 px-6 sm:px-8 lg:px-12 overflow-hidden">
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
                        Testimonials
                    </p>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
                        What Clients <span className="text-accent-primary">Say</span>
                    </h2>
                    <p className="text-base text-gray-300 max-w-2xl mx-auto">
                        Don&apos;t just take my word for it - hear from satisfied clients
                    </p>
                </motion.div>

                {/* Scrollable Container */}
                <div className="relative">
                    {/* Navigation Buttons */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            scroll('left');
                        }}
                        className="absolute -left-4 sm:left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black cursor-pointer"
                        aria-label="Scroll left"
                        type="button"
                    >
                        <ChevronLeft className="h-6 w-6 text-white" />
                    </button>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            scroll('right');
                        }}
                        className="absolute -right-4 sm:right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black cursor-pointer"
                        aria-label="Scroll right"
                        type="button"
                    >
                        <ChevronRight className="h-6 w-6 text-white" />
                    </button>

                    {/* Horizontal Scroll Container */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-16"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}
                    >
                        {infiniteTestimonials.map((testimonial, index) => (
                            <div
                                key={`${testimonial.id}-${index}`}
                                className="flex-shrink-0 w-[400px] sm:w-[450px]"
                            >
                                {/* Glass Card */}
                                <div className="h-full rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-8 shadow-xl shadow-black/20 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-accent-primary/10">
                                    {/* Quote Icon */}
                                    <div className="mb-6">
                                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-primary/10 border border-accent-primary/20">
                                            <Quote className="h-6 w-6 text-accent-primary" />
                                        </div>
                                    </div>

                                    {/* Quote Text */}
                                    <blockquote className="mb-6 text-base text-gray-300 leading-relaxed">
                                        &ldquo;{testimonial.quote}&rdquo;
                                    </blockquote>

                                    {/* Author Info */}
                                    <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                                        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 flex items-center justify-center">
                                            {testimonial.image ? (
                                                <Image
                                                    src={testimonial.image}
                                                    alt={testimonial.author}
                                                    fill
                                                    sizes="48px"
                                                    className="object-cover"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <span className="text-white font-bold">
                                                    {testimonial.author.charAt(0)}
                                                </span>
                                            )}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white">
                                                {testimonial.author}
                                            </div>
                                            <div className="text-sm text-gray-400">
                                                {testimonial.role} at {testimonial.company}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll Hint */}
                <motion.p
                    className="text-center mt-8 text-sm text-gray-400"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                >
                    Hover to pause • Use arrows to navigate
                </motion.p>
            </div>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </section>
    );
}

export default memo(Testimonials);
