// Shared projects data
export interface Project {
    id: number;
    slug: string;
    title: string;
    description: string;
    fullDescription: string;
    category: 'web' | 'graphic' | 'video';
    tags: string[];
    imageSrc: string;
    gallery?: string[];
    href?: string;
    driveLink?: string;
    features?: string[];
    tools?: string[];
    duration?: string;
    client?: string;
}

export const projects: Project[] = [
    // Web Development Projects
    {
        id: 1,
        slug: 'upnow-agency-website',
        title: 'UpNow Agency Website',
        description: 'Designed and developed a modern, responsive agency website using Next.js with interactive animations and smooth transitions. Fully deployed and optimized for performance.',
        fullDescription: 'UpNow Agency needed a cutting-edge website that would showcase their digital services and attract potential clients. I designed and developed a fully responsive, modern website using Next.js and React, incorporating smooth animations powered by Framer Motion. The site features a dark theme with vibrant accent colors, creating a professional yet dynamic aesthetic. Special attention was paid to performance optimization, ensuring fast load times and smooth interactions across all devices.',
        category: 'web',
        tags: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
        imageSrc: '/projects/web3.png',
        href: 'https://upnow-phi.vercel.app/',
        features: [
            'Fully responsive design for all screen sizes',
            'Smooth page transitions and scroll animations',
            'Interactive UI components with hover effects',
            'Optimized images and lazy loading',
            'SEO-friendly structure and meta tags',
            'Contact form with email integration',
        ],
        tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
        duration: '3 weeks',
        client: 'UpNow Agency',
    },
    {
        id: 2,
        slug: 'comup-marketing-website',
        title: 'ComUp Marketing Agency Website',
        description: 'Built an interactive marketing website using React.js, focusing on modern UI design and motion effects to enhance user engagement.',
        fullDescription: 'ComUp Marketing Agency required a website that would reflect their innovative approach to digital marketing. I developed an interactive website using React.js with a focus on modern UI patterns and engaging motion effects. The design emphasizes user engagement through smooth animations, interactive elements, and a clean visual hierarchy that guides visitors through the agency\'s services and portfolio.',
        category: 'web',
        tags: ['React.js', 'CSS3', 'JavaScript'],
        imageSrc: '/projects/web2.png',
        features: [
            'Modern, clean UI design',
            'Interactive animations and transitions',
            'Service showcase sections',
            'Portfolio gallery with filtering',
            'Responsive mobile-first approach',
            'Performance optimized',
        ],
        tools: ['React.js', 'CSS3', 'JavaScript', 'GSAP'],
        duration: '2 weeks',
        client: 'ComUp Marketing',
    },
    {
        id: 3,
        slug: 'afrost-company-website',
        title: 'Afrost Company Website',
        description: 'Developed a promotional website using React.js, emphasizing responsiveness, interactivity, and clear service presentation.',
        fullDescription: 'Afrost Company needed a professional website to present their services and establish their online presence. I developed a promotional website using React.js that emphasizes clear communication of their offerings. The design prioritizes responsiveness across all devices and includes interactive elements that engage visitors while maintaining a professional corporate aesthetic.',
        category: 'web',
        tags: ['React.js', 'Responsive Design', 'JavaScript'],
        imageSrc: '/projects/web.png',
        features: [
            'Clear service presentation layout',
            'Interactive service cards',
            'Responsive design for all devices',
            'Contact and inquiry forms',
            'About section with company info',
            'Clean and professional aesthetic',
        ],
        tools: ['React.js', 'CSS3', 'JavaScript'],
        duration: '2 weeks',
        client: 'Afrost Company',
    },
    // Graphic Design Projects
    {
        id: 4,
        slug: 'marketing-agency-poster',
        title: 'Marketing Agency Poster',
        description: 'Designed a promotional poster using Adobe Photoshop, applying strong visual hierarchy and modern design principles for digital marketing.',
        fullDescription: 'This promotional poster was created for a marketing agency\'s digital campaign. Using Adobe Photoshop, I applied strong visual hierarchy principles to ensure the key message stands out while maintaining a modern, eye-catching aesthetic. The design incorporates bold typography, strategic color usage, and compelling imagery to capture attention in crowded digital spaces.',
        category: 'graphic',
        tags: ['Adobe Photoshop', 'Visual Design', 'Marketing'],
        imageSrc: '/projects/graph.jpg',
        features: [
            'Bold, attention-grabbing design',
            'Strong visual hierarchy',
            'Optimized for digital platforms',
            'Brand-consistent color palette',
            'Professional typography',
            'High-resolution output',
        ],
        tools: ['Adobe Photoshop', 'Adobe Illustrator'],
        duration: '3 days',
        driveLink: '',
    },
    {
        id: 5,
        slug: 'comup-agency-logo',
        title: 'ComUp Agency Logo',
        description: 'Created a clean and scalable logo using Adobe Illustrator, aligned with the agency\'s branding and visual identity.',
        fullDescription: 'The ComUp Agency logo was designed to represent the agency\'s modern and innovative approach to marketing. Created in Adobe Illustrator, the logo features clean lines and a scalable vector design that works perfectly across all media - from business cards to billboards. The design reflects professionalism while maintaining a contemporary, approachable feel that resonates with their target audience.',
        category: 'graphic',
        tags: ['Adobe Illustrator', 'Logo Design', 'Branding'],
        imageSrc: '/projects/logo.png',
        features: [
            'Clean, minimalist design',
            'Fully scalable vector format',
            'Multiple color variations',
            'Versatile for all applications',
            'Brand identity alignment',
            'Print and digital ready',
        ],
        tools: ['Adobe Illustrator', 'Adobe Photoshop'],
        duration: '1 week',
        client: 'ComUp Marketing',
        driveLink: 'https://drive.google.com/file/d/1t7IdTliwjC_4uQ0QXakZzMIN_DDIR6K-/view?usp=sharing',
    },
    {
        id: 6,
        slug: 'afrost-company-branding',
        title: 'Afrost Company Branding',
        description: 'Designed the logo and complete graphic charter for Afrost Company, defining colors, typography, and brand guidelines.',
        fullDescription: 'Afrost Company required a complete brand identity system from the ground up. I designed their logo and developed a comprehensive graphic charter that defines every aspect of their visual identity - from primary and secondary colors to typography hierarchy and usage guidelines. This branding package ensures consistency across all their communications and helps establish a strong, recognizable brand presence.',
        category: 'graphic',
        tags: ['Brand Identity', 'Logo Design', 'Guidelines'],
        imageSrc: '/projects/mockupF.jpg',
        features: [
            'Complete logo design with variations',
            'Comprehensive brand guidelines',
            'Color palette definition',
            'Typography system',
            'Usage rules and examples',
            'Business collateral templates',
        ],
        tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign'],
        duration: '2 weeks',
        client: 'Afrost Company',
        driveLink: 'https://drive.google.com/file/d/14osfoErbtEaMV9sL5b0l24JQ2rZceSSJ/view?usp=sharing',
    },
    // Video Editing Projects
    {
        id: 7,
        slug: 'marketing-promotional-reel',
        title: 'Marketing Agency Promotional Reel',
        description: 'Edited a 30-second promotional reel with dynamic transitions and engaging visuals, optimized for social media platforms.',
        fullDescription: 'This 30-second promotional reel was crafted to capture attention on social media platforms. Using professional video editing techniques, I created a dynamic piece featuring smooth transitions, engaging motion graphics, and perfectly timed cuts that maintain viewer interest throughout. The reel was optimized for various social media formats and designed to communicate the agency\'s value proposition quickly and effectively.',
        category: 'video',
        tags: ['Video Editing', 'Motion Graphics', 'Social Media'],
        imageSrc: '/projects/vd1.png',
        features: [
            'Dynamic 30-second format',
            'Smooth, professional transitions',
            'Engaging motion graphics',
            'Social media optimized',
            'Multiple aspect ratios',
            'Branded elements integration',
        ],
        tools: ['Adobe Premiere Pro', 'Adobe After Effects'],
        duration: '1 week',
        driveLink: 'https://drive.google.com/file/d/1l8qRG0RLVqmsRphdxYQtVfdrSvEjEN8k/view?usp=sharing',
    },
    {
        id: 8,
        slug: 'upnow-agency-reel',
        title: 'UpNow Agency Reel',
        description: 'Created a short promotional reel showcasing the agency\'s services using motion graphics and clean editing.',
        fullDescription: 'The UpNow Agency promotional reel was designed to showcase their full range of digital services in a concise, visually compelling format. I combined clean editing techniques with custom motion graphics to create a professional reel that highlights the agency\'s expertise. The video features smooth transitions, dynamic text animations, and a cohesive visual style that aligns with the agency\'s brand identity.',
        category: 'video',
        tags: ['Video Editing', 'Motion Graphics', 'Promo'],
        imageSrc: '/projects/vd2.png',
        features: [
            'Service showcase format',
            'Custom motion graphics',
            'Clean, professional editing',
            'Brand-aligned visuals',
            'Engaging storytelling',
            'High-quality output',
        ],
        tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Illustrator'],
        duration: '1 week',
        client: 'UpNow Agency',
        driveLink: 'https://drive.google.com/file/d/1WCyzsVMCpMVTT1H1qG_fYM7lFGkEmrme/view?usp=sharing',
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find(p => p.slug === slug);
}

export function getProjectById(id: number): Project | undefined {
    return projects.find(p => p.id === id);
}
