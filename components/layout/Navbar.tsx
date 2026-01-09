'use client';

import { useState, useEffect, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '@/content/portfolio';

const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Testimonials', href: '#testimonials' },
];

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = navItems.map(item => item.href.substring(1));
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(`#${current}`);
        };

        // Use passive listener for better scroll performance
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    }, []);

    const handleKeyDown = useCallback((e: React.KeyboardEvent, href: string) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                setIsMobileMenuOpen(false);
            }
        }
    }, []);

    return (
        <>
            {/* Fixed Navbar Container */}
            <div className="fixed left-0 right-0 top-0 z-50 pointer-events-none">
                <div className="flex justify-center px-4 pt-6">
                    {/* Pill-shaped Navbar */}
                    <motion.nav
                        className="pointer-events-auto"
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        role="navigation"
                        aria-label="Main navigation"
                    >
                        {/* Desktop Navigation */}
                        <div className="hidden md:block">
                            <div
                                className={`
                  flex items-center gap-1 px-6 py-3 rounded-full
                  bg-black/40 backdrop-blur-xl
                  border border-white/10
                  shadow-lg shadow-black/20
                  transition-all duration-300
                  ${isScrolled ? 'bg-black/60 border-white/20 shadow-xl shadow-black/30' : ''}
                `}
                            >
                                {/* Logo */}
                                <a
                                    href="#hero"
                                    onClick={(e) => handleNavClick(e, '#hero')}
                                    onKeyDown={(e) => handleKeyDown(e, '#hero')}
                                    className="
                    mr-4 px-3 py-2 text-lg font-bold text-white 
                    transition-all duration-200 rounded-full
                    hover:text-accent-primary hover:bg-white/5
                    focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                  "
                                    aria-label="Go to home section"
                                >
                                    {personalInfo.name.split(' ')[0]}
                                </a>

                                {/* Divider */}
                                <div className="h-6 w-px bg-white/10" aria-hidden="true" />

                                {/* Nav Links */}
                                {navItems.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        onClick={(e) => handleNavClick(e, item.href)}
                                        onKeyDown={(e) => handleKeyDown(e, item.href)}
                                        className={`
                      px-4 py-2 text-sm font-medium rounded-full
                      transition-all duration-200
                      hover:bg-white/10 hover:text-accent-primary
                      focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                      ${activeSection === item.href
                                                ? 'text-accent-primary bg-white/10'
                                                : 'text-gray-300'
                                            }
                    `}
                                        aria-current={activeSection === item.href ? 'page' : undefined}
                                    >
                                        {item.label}
                                    </a>
                                ))}

                                {/* Divider */}
                                <div className="h-6 w-px bg-white/10 ml-2" aria-hidden="true" />

                                {/* Contact Button */}
                                <button
                                    onClick={() => {
                                        const element = document.querySelector('#contact');
                                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="
                    ml-2 px-5 py-2 text-sm font-medium rounded-full
                    bg-accent-primary text-black
                    transition-all duration-200
                    hover:bg-accent-primary/90 hover:shadow-lg hover:shadow-accent-primary/30 hover:scale-105
                    focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                  "
                                    aria-label="Go to contact section"
                                >
                                    Contact
                                </button>
                            </div>
                        </div>

                        {/* Mobile Navigation */}
                        <div className="md:hidden">
                            <div
                                className={`
                  flex items-center justify-between px-6 py-3 rounded-full
                  bg-black/40 backdrop-blur-xl
                  border border-white/10
                  shadow-lg shadow-black/20
                  transition-all duration-300
                  ${isScrolled ? 'bg-black/60 border-white/20 shadow-xl shadow-black/30' : ''}
                `}
                            >
                                {/* Logo */}
                                <a
                                    href="#hero"
                                    onClick={(e) => handleNavClick(e, '#hero')}
                                    onKeyDown={(e) => handleKeyDown(e, '#hero')}
                                    className="
                    text-lg font-bold text-white 
                    transition-colors duration-200
                    hover:text-accent-primary
                    focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                    rounded-md px-2 py-1
                  "
                                    aria-label="Go to home section"
                                >
                                    {personalInfo.name.split(' ')[0]}
                                </a>

                                {/* Hamburger Button */}
                                <button
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                    className="
                    p-2 text-white rounded-full
                    transition-all duration-200
                    hover:bg-white/10
                    focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                  "
                                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                                    aria-expanded={isMobileMenuOpen}
                                    aria-controls="mobile-menu"
                                >
                                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        {isMobileMenuOpen ? (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        ) : (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                        )}
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </motion.nav>
                </div>

                {/* Mobile Menu Dropdown */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            id="mobile-menu"
                            className="md:hidden flex justify-center px-4 pt-2"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div
                                className="
                  pointer-events-auto w-full max-w-sm
                  bg-black/60 backdrop-blur-xl
                  border border-white/10
                  rounded-3xl
                  shadow-xl shadow-black/30
                  overflow-hidden
                "
                            >
                                <div className="px-6 py-4 space-y-1">
                                    {navItems.map((item) => (
                                        <a
                                            key={item.href}
                                            href={item.href}
                                            onClick={(e) => handleNavClick(e, item.href)}
                                            onKeyDown={(e) => handleKeyDown(e, item.href)}
                                            className={`
                        block px-4 py-3 text-base font-medium rounded-xl
                        transition-all duration-200
                        hover:bg-white/10 hover:text-accent-primary
                        focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                        ${activeSection === item.href
                                                    ? 'text-accent-primary bg-white/10'
                                                    : 'text-gray-300'
                                                }
                      `}
                                            aria-current={activeSection === item.href ? 'page' : undefined}
                                        >
                                            {item.label}
                                        </a>
                                    ))}
                                    <button
                                        onClick={() => {
                                            const element = document.querySelector('#contact');
                                            if (element) element.scrollIntoView({ behavior: 'smooth' });
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="
                      w-full mt-2 px-4 py-3 text-base font-medium rounded-xl
                      bg-accent-primary text-black
                      transition-all duration-200
                      hover:bg-accent-primary/90 hover:shadow-lg hover:shadow-accent-primary/30
                      focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-transparent
                    "
                                        aria-label="Go to contact section"
                                    >
                                        Contact
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Spacer to prevent content from going under navbar */}
            <div className="h-24" aria-hidden="true" />
        </>
    );
}

export default memo(Navbar);
