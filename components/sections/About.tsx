'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import GlassCard from '@/components/ui/GlassCard';
import { personalInfo, highlights } from '@/content/portfolio';
import { staggerContainer, fadeInUp } from '@/lib/animations';

function About() {
    return (
        <Section id="about">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
                {/* Section Title */}
                <motion.h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl" variants={fadeInUp}>
                    About Me
                </motion.h2>
                <motion.div className="mx-auto mb-12 h-1 w-20 bg-gradient-to-r from-accent-primary to-accent-secondary" variants={fadeInUp} />

                {/* Bio */}
                <motion.div className="mx-auto mb-16 max-w-3xl" variants={fadeInUp}>
                    <GlassCard>
                        <p className="text-lg leading-relaxed text-gray-300">{personalInfo.bio}</p>
                    </GlassCard>
                </motion.div>

                {/* Highlights */}
                <motion.div className="grid grid-cols-2 gap-6 md:grid-cols-4" variants={staggerContainer}>
                    {highlights.map((highlight) => (
                        <motion.div key={highlight.label} variants={fadeInUp}>
                            <GlassCard className="text-center">
                                <div className="mb-2 text-4xl font-bold text-accent-primary">{highlight.value}</div>
                                <div className="text-sm text-gray-400">{highlight.label}</div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </Section>
    );
}

export default memo(About);
