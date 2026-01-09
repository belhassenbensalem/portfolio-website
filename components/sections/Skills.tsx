'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import GlassCard from '@/components/ui/GlassCard';
import { skillGroups } from '@/content/portfolio';
import { staggerContainer, fadeInUp } from '@/lib/animations';

function Skills() {
    return (
        <Section id="skills">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
                {/* Section Title */}
                <motion.h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl" variants={fadeInUp}>
                    Skills & Expertise
                </motion.h2>
                <motion.div className="mx-auto mb-16 h-1 w-20 bg-gradient-to-r from-accent-primary to-accent-secondary" variants={fadeInUp} />

                {/* Skill Groups */}
                <motion.div className="grid gap-8 md:grid-cols-2" variants={staggerContainer}>
                    {skillGroups.map((group) => (
                        <motion.div key={group.category} variants={fadeInUp}>
                            <GlassCard>
                                <h3 className="mb-6 text-2xl font-bold text-accent-primary">{group.category}</h3>
                                <div className="space-y-4">
                                    {group.skills.map((skill) => (
                                        <div key={skill.name}>
                                            <div className="mb-2 flex items-center justify-between">
                                                <span className="font-medium text-white">{skill.name}</span>
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4, 5].map((level) => (
                                                        <div
                                                            key={level}
                                                            className={`h-2 w-2 rounded-full ${level <= skill.proficiency
                                                                    ? 'bg-accent-primary shadow-sm shadow-accent-primary'
                                                                    : 'bg-white/10'
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                                                <motion.div
                                                    className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary will-change-transform"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${(skill.proficiency / 5) * 100}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.2 }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </Section>
    );
}

export default memo(Skills);
