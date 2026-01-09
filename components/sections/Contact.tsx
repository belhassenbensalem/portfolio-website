'use client';

import { useState, FormEvent, memo, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

function Contact() {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormState('submitting');

        try {
            // Option A: Simple mailto (uncomment to use)
            // const mailtoLink = `mailto:hello@example.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
            // window.location.href = mailtoLink;
            // setFormState('success');

            // Option B: API route
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setFormState('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setFormState('idle'), 5000);
            } else {
                setFormState('error');
                setTimeout(() => setFormState('idle'), 5000);
            }
        } catch (error) {
            setFormState('error');
            setTimeout(() => setFormState('idle'), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    const formVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <section id="contact" className="relative py-20 px-6 sm:px-8 lg:px-12">
            <div className="container mx-auto max-w-4xl">
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
                        Let&apos;s talk
                    </h2>
                    <p className="text-lg text-gray-300">
                        Are you interested in working together?
                    </p>
                </motion.div>

                {/* Form */}
                <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    variants={formVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Two Column Layout */}
                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-gray-300 mb-2"
                                >
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    autoComplete="name"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 bg-transparent border border-white/15 rounded-lg text-white placeholder:text-gray-500 transition-all duration-300 focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                                />
                            </div>

                            {/* Subject */}
                            <div>
                                <label
                                    htmlFor="subject"
                                    className="block text-sm font-medium text-gray-300 mb-2"
                                >
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="Project inquiry"
                                    className="w-full px-4 py-3 bg-transparent border border-white/15 rounded-lg text-white placeholder:text-gray-500 transition-all duration-300 focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                                />
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-gray-300 mb-2"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 bg-transparent border border-white/15 rounded-lg text-white placeholder:text-gray-500 transition-all duration-300 focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                                />
                            </div>

                            {/* Message */}
                            <div className="md:row-span-2">
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-gray-300 mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    placeholder="Tell me about your project..."
                                    className="w-full px-4 py-3 bg-transparent border border-white/15 rounded-lg text-white placeholder:text-gray-500 transition-all duration-300 resize-none focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex flex-col items-center gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={formState === 'submitting'}
                            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-accent-primary text-black font-medium transition-all duration-300 hover:bg-accent-primary/90 hover:shadow-lg hover:shadow-accent-primary/30 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-black"
                        >
                            {formState === 'submitting' ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    Send inquiry
                                    <Send className="h-4 w-4" />
                                </>
                            )}
                        </button>

                        {/* Success/Error Messages */}
                        {formState === 'success' && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 text-green-400"
                            >
                                <CheckCircle className="h-5 w-5" />
                                <span className="text-sm font-medium">Message sent successfully!</span>
                            </motion.div>
                        )}

                        {formState === 'error' && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 text-red-400"
                            >
                                <AlertCircle className="h-5 w-5" />
                                <span className="text-sm font-medium">Failed to send message. Please try again.</span>
                            </motion.div>
                        )}
                    </div>
                </motion.form>
            </div>
        </section>
    );
}

export default memo(Contact);
