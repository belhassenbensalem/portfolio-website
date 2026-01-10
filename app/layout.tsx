import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { personalInfo } from '@/content/portfolio';

const inter = Inter({ 
    subsets: ['latin'], 
    variable: '--font-inter',
    display: 'swap',
    preload: true,
    fallback: ['system-ui', 'arial'],
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    themeColor: '#000000',
    colorScheme: 'dark',
};

export const metadata: Metadata = {
    title: 'Belhassen Ben Salem',
    description: personalInfo.tagline,
    keywords: ['frontend developer', 'UI designer', 'React', 'Next.js', 'TypeScript', 'portfolio', 'IoT', 'web development', 'video editing', 'graphic design'],
    authors: [{ name: personalInfo.name }],
    metadataBase: new URL('https://belhassenbensalem.com'),
    icons: {
        icon: '/logop.png',
        apple: '/apple-touch-icon.png',
    },
    openGraph: {
        title: 'Belhassen Ben Salem',
        description: personalInfo.tagline,
        type: 'website',
        locale: 'en_US',
        siteName: 'Belhassen Ben Salem',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Belhassen Ben Salem',
        description: personalInfo.tagline,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={inter.variable} suppressHydrationWarning>
            <head>
                {/* Preconnect to external resources */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                
                {/* DNS Prefetch */}
                <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
                
                {/* Structured Data for Person */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'Person',
                            name: personalInfo.name,
                            jobTitle: personalInfo.role,
                            email: personalInfo.email,
                            address: {
                                '@type': 'PostalAddress',
                                addressLocality: personalInfo.location,
                            },
                        }),
                    }}
                />
            </head>
            <body className={`${inter.className} overflow-x-hidden`} suppressHydrationWarning>{children}</body>
        </html>
    );
}