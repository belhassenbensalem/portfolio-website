'use client';

import { memo, useCallback } from 'react';
import { socialLinks } from '@/content/portfolio';

function Footer() {
    const scrollToTop = useCallback(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    {/* Copyright */}
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex gap-6">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 transition-colors hover:text-accent-primary"
                                aria-label={link.name}
                            >
                                {link.icon === 'github' && (
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                    </svg>
                                )}
                                {link.icon === 'linkedin' && (
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                )}
                                {link.icon === 'twitter' && (
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                    </svg>
                                )}
                                {link.icon === 'dribbble' && (
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm9.73 6.5c1.093 1.478 1.77 3.29 1.77 5.27 0 .284-.015.564-.038.842-.337-.073-3.713-.808-7.117-.351-.07-.172-.141-.347-.218-.522-.231-.527-.48-1.053-.742-1.566 3.74-1.52 5.446-3.717 5.446-3.717.001.001-.001.001-.001.001zM12 2.252c2.042 0 3.906.734 5.344 1.948 0 0-1.545 2.047-5.084 3.27-1.65-3.032-3.48-5.506-3.48-5.506A9.711 9.711 0 0112 2.252zM6.615 3.13s1.858 2.49 3.494 5.57c-4.397 1.17-8.27 1.155-8.27 1.155.57-3.073 2.498-5.63 4.776-6.725zm-4.363 9.12v-.3c0-.02.002-.04.002-.06 0 0 4.212.09 8.983-1.247.304.594.593 1.197.862 1.803-.113.032-.228.065-.34.1-4.897 1.58-7.488 5.91-7.488 5.91s-.001-.002-.001-.003A9.716 9.716 0 012.252 12.25zm9.748 9.748c-1.96 0-3.77-.58-5.29-1.575 0 0 2.24-3.86 7.65-5.73.024-.008.047-.015.07-.023 1.04 2.698 1.467 4.955 1.56 5.586a9.678 9.678 0 01-3.99.742zm5.63-1.42c-.07-.415-.465-2.547-1.44-5.197 3.162-.504 5.93.32 5.93.32a9.733 9.733 0 01-4.49 4.877z" />
                                    </svg>
                                )}
                            </a>
                        ))}
                    </div>

                    {/* Back to Top */}
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-accent-primary focus:outline-none"
                    >
                        <span>Back to top</span>
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default memo(Footer);
