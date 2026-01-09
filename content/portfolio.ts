export interface PersonalInfo {
    name: string;
    role: string;
    tagline: string;
    email: string;
    location: string;
    timezone: string;
    bio: string;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface Highlight {
    value: string;
    label: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    problem: string;
    solution: string;
    image: string;
    techStack: string[];
    liveUrl?: string;
    githubUrl?: string;
}

export interface Skill {
    name: string;
    proficiency: number; // 1-5
}

export interface SkillGroup {
    category: string;
    skills: Skill[];
}

export interface TimelineItem {
    id: string;
    type: 'experience' | 'education';
    title: string;
    organization: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string[];
}

export interface Testimonial {
    id: string;
    quote: string;
    author: string;
    role: string;
    company: string;
}

export const personalInfo: PersonalInfo = {
    name: 'Belhassen Ben Salem',
    role: 'IoT & Embedded Systems Engineer',
    tagline: 'Bridging hardware and software to create innovative connected solutions',
    email: 'belhassen.bensalem@example.com',
    location: 'Tunisia',
    timezone: 'CET (UTC+1)',
    bio: 'I\'m a fresh IoT and Embedded Systems graduate passionate about creating innovative solutions. I specialize in IoT development, embedded systems, and also offer services in web development, video editing, and graphic design. I love bringing ideas to life through technology and creativity.',
};

export const socialLinks: SocialLink[] = [
    { name: 'GitHub', url: 'https://github.com/belhassenbensalem', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/belhassenbensalem', icon: 'linkedin' },
    { name: 'Twitter', url: 'https://twitter.com/belhassenbensalem', icon: 'twitter' },
];

export const highlights: Highlight[] = [
    { value: 'Fresh', label: 'Graduate' },
    { value: '10+', label: 'Projects Completed' },
    { value: '3', label: 'Services Offered' },
    { value: '100%', label: 'Dedication' },
];

export const projects: Project[] = [
    // Web Development Projects
    {
        id: 'project-1',
        title: 'UpNow Agency Website',
        description: 'Designed and developed a modern, responsive agency website using Next.js with interactive animations and smooth transitions. The project was fully deployed and optimized for performance.',
        problem: 'Agency needed a modern web presence with engaging animations and responsive design',
        solution: 'Built a fully responsive website using Next.js with Framer Motion animations, optimized for performance and SEO',
        image: '/projects/upnow.jpg',
        techStack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
        liveUrl: 'https://upnow-phi.vercel.app/',
    },
    {
        id: 'project-2',
        title: 'ComUp Marketing Agency Website',
        description: 'Built an interactive marketing website using React.js, focusing on modern UI design and motion effects to enhance user engagement and brand presentation.',
        problem: 'Marketing agency needed an engaging website to showcase services and attract clients',
        solution: 'Developed a React-based website with modern UI patterns, smooth animations, and intuitive navigation',
        image: '/projects/comup.jpg',
        techStack: ['React.js', 'CSS3', 'JavaScript', 'Motion Effects'],
    },
    {
        id: 'project-3',
        title: 'Afrost Company Website',
        description: 'Developed a promotional website using React.js, emphasizing responsiveness, interactivity, and clear service presentation.',
        problem: 'Company needed a responsive website to present services and information clearly',
        solution: 'Created a mobile-first responsive website with interactive components and optimized UX',
        image: '/projects/afrost.jpg',
        techStack: ['React.js', 'CSS3', 'JavaScript', 'Responsive Design'],
    },
    // Graphic Design Projects
    {
        id: 'project-4',
        title: 'Marketing Agency Poster',
        description: 'Designed a promotional poster using Adobe Photoshop, applying strong visual hierarchy and modern design principles for digital marketing.',
        problem: 'Agency needed eye-catching promotional material for marketing campaigns',
        solution: 'Created a visually striking poster with strong hierarchy, modern aesthetics, and effective messaging',
        image: '/projects/poster.jpg',
        techStack: ['Adobe Photoshop', 'Design Principles', 'Visual Hierarchy'],
    },
    {
        id: 'project-5',
        title: 'ComUp Agency Logo',
        description: 'Created a clean and scalable logo using Adobe Illustrator, aligned with the agency\'s branding and visual identity.',
        problem: 'Agency needed a professional logo that reflects their brand identity',
        solution: 'Designed a clean, modern, and scalable logo using vector graphics with strong brand alignment',
        image: '/projects/comup-logo.jpg',
        techStack: ['Adobe Illustrator', 'Brand Design', 'Vector Graphics'],
    },
    {
        id: 'project-6',
        title: 'Afrost Company Branding',
        description: 'Designed the logo and complete graphic charter for Afrost Company, defining colors, typography, and brand guidelines.',
        problem: 'Company needed comprehensive brand guidelines and visual identity system',
        solution: 'Created a complete branding package including logo, color palette, typography, and brand guidelines',
        image: '/projects/afrost-branding.jpg',
        techStack: ['Adobe Creative Suite', 'Brand Guidelines', 'Logo Design'],
    },
    // Video Editing Projects
    {
        id: 'project-7',
        title: 'Marketing Agency Promotional Reel',
        description: 'Edited a 30-second promotional reel with dynamic transitions and engaging visuals, optimized for social media platforms.',
        problem: 'Agency needed a professional promotional video for social media marketing',
        solution: 'Produced a dynamic 30-second reel with smooth transitions, engaging effects, and optimized for various platforms',
        image: '/projects/marketing-reel.jpg',
        techStack: ['Video Editing', 'Motion Graphics', 'Social Media Optimization'],
    },
    {
        id: 'project-8',
        title: 'UpNow Agency Reel',
        description: 'Created a short promotional reel showcasing the agency\'s services using motion graphics and clean editing.',
        problem: 'Agency needed professional video content to showcase their services',
        solution: 'Edited a professional promotional reel with motion graphics and clean transitions to highlight agency services',
        image: '/projects/upnow-reel.jpg',
        techStack: ['Video Editing', 'Motion Graphics', 'Professional Editing'],
    },
];

export const skillGroups: SkillGroup[] = [
    {
        category: 'Frontend',
        skills: [
            { name: 'React / Next.js', proficiency: 5 },
            { name: 'TypeScript', proficiency: 5 },
            { name: 'Tailwind CSS', proficiency: 5 },
            { name: 'Vue.js', proficiency: 4 },
            { name: 'Framer Motion', proficiency: 4 },
            { name: 'Three.js / WebGL', proficiency: 3 },
        ],
    },
    {
        category: 'Tools & Workflow',
        skills: [
            { name: 'Git / GitHub', proficiency: 5 },
            { name: 'Figma', proficiency: 5 },
            { name: 'Webpack / Vite', proficiency: 4 },
            { name: 'Storybook', proficiency: 4 },
            { name: 'Jest / Testing Library', proficiency: 4 },
        ],
    },
    {
        category: 'Backend & Data',
        skills: [
            { name: 'Node.js', proficiency: 4 },
            { name: 'PostgreSQL', proficiency: 3 },
            { name: 'REST APIs', proficiency: 4 },
            { name: 'GraphQL', proficiency: 3 },
        ],
    },
    {
        category: 'Design & UX',
        skills: [
            { name: 'UI Design', proficiency: 5 },
            { name: 'Responsive Design', proficiency: 5 },
            { name: 'Accessibility (WCAG)', proficiency: 4 },
            { name: 'Design Systems', proficiency: 5 },
        ],
    },
];

export const timeline: TimelineItem[] = [
    {
        id: 'exp-1',
        type: 'experience',
        title: 'Senior Frontend Engineer',
        organization: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        startDate: '2021-06',
        endDate: 'Present',
        description: [
            'Lead frontend development for flagship SaaS product serving 50k+ users',
            'Architected and implemented design system used across 12+ products',
            'Reduced bundle size by 40% through code splitting and optimization',
            'Mentored 5 junior developers and conducted code reviews',
        ],
    },
    {
        id: 'exp-2',
        type: 'experience',
        title: 'Frontend Engineer',
        organization: 'StartupXYZ',
        location: 'Remote',
        startDate: '2019-03',
        endDate: '2021-05',
        description: [
            'Built responsive web applications using React and TypeScript',
            'Implemented real-time features using WebSocket and Firebase',
            'Improved page load time by 60% through performance optimization',
            'Collaborated with designers to create pixel-perfect implementations',
        ],
    },
    {
        id: 'edu-1',
        type: 'education',
        title: 'B.S. Computer Science',
        organization: 'University of California',
        location: 'Berkeley, CA',
        startDate: '2015-09',
        endDate: '2019-05',
        description: [
            'Focus on Human-Computer Interaction and Web Technologies',
            'GPA: 3.8/4.0',
            'Dean\'s List all semesters',
        ],
    },
    {
        id: 'exp-3',
        type: 'experience',
        title: 'Frontend Developer Intern',
        organization: 'Digital Agency Co.',
        location: 'San Francisco, CA',
        startDate: '2018-06',
        endDate: '2018-08',
        description: [
            'Developed marketing websites for Fortune 500 clients',
            'Implemented animations and interactive features using GSAP',
            'Collaborated with cross-functional teams in agile environment',
        ],
    },
];

export const testimonials: Testimonial[] = [
    {
        id: 'test-1',
        quote: 'Alex is an exceptional frontend engineer who consistently delivers high-quality work. Their attention to detail and ability to translate designs into pixel-perfect implementations is outstanding.',
        author: 'Chahin barrani',
        role: 'CEO-Founder',
        company: 'Menance.tn',
    },
    {
        id: 'test-2',
        quote: 'Working with Alex was a game-changer for our project. They not only built a beautiful interface but also optimized our app\'s performance significantly. Highly recommended!',
        author: 'Michael Rodriguez',
        role: 'CTO',
        company: 'StartupXYZ',
    },
    {
        id: 'test-3',
        quote: 'Alex has a rare combination of technical expertise and design sensibility. They understand both the engineering and user experience aspects, making them invaluable to any team.',
        author: 'Emily Watson',
        role: 'Lead Designer',
        company: 'Digital Agency Co.',
    },
];
