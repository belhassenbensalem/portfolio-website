'use client';

import { memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import { timeline } from '@/content/portfolio';
import { staggerContainer, fadeInUp, slideInLeft, slideInRight } from '@/lib/animations';

function Experience() {
    const experiences = timeline.filter((item) => item.type === 'experience');
    const education = timeline.filter((item) => item.type === 'education');

    const formatDate = (date: string) => {
        if (date === 'Present') return date;
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    const TimelineItem = ({ item, index }: { item: typeof timeline[0]; index: number }) => {
        const isEven = index % 2 === 0;
        return (
            <motion.div
                className={`relative flex items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                variants={isEven ? slideInLeft : slideInRight}
            >
                {/* Content */}
                <div className="flex-1">
                    <div className={`rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                        <div className="mb-2 text-sm font-medium text-accent-primary">
                            {formatDate(item.startDate)} - {formatDate(item.endDate)}
                        </div>
                        <h3 className="mb-1 text-2xl font-bold text-white">{item.title}</h3>
                        <div className="mb-4 text-lg text-accent-secondary">{item.organization}</div>
                        <div className="mb-4 text-sm text-gray-400">{item.location}</div>
                        <ul className={`space-y-2 text-gray-300 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                            {item.description.map((desc, i) => (
                                <li key={i} className="text-sm leading-relaxed">
                                    {desc}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10 flex h-4 w-4 shrink-0 items-center justify-center">
                    <div className="h-4 w-4 rounded-full border-4 border-accent-primary bg-black shadow-lg shadow-accent-primary/50" />
                </div>

                {/* Spacer */}
                <div className="hidden flex-1 md:block" />
            </motion.div>
        );
    };

    return (
        <Section id="experience" className="bg-white/[0.02]">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                {/* Section Title */}
                <motion.h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl" variants={fadeInUp}>
                    Experience & Education
                </motion.h2>
                <motion.div className="mx-auto mb-16 h-1 w-20 bg-gradient-to-r from-accent-primary to-accent-secondary" variants={fadeInUp} />

                {/* Timeline */}
                <div className="relative mx-auto max-w-5xl">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-primary md:block" />

                    {/* Timeline Items */}
                    <motion.div className="space-y-12" variants={staggerContainer}>
                        {timeline.map((item, index) => (
                            <TimelineItem key={item.id} item={item} index={index} />
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </Section>
    );
}

export default memo(Experience);
