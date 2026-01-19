'use client';
import { motion } from 'framer-motion';
import { Mail, Phone, Globe, MessageCircle, Send, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactClient() {
    const currentDate = 'Saturday, 18 October 2025';

    return (
        <>
            <main className="relative z-10 pt-8 sm:pt-12">
                {/* Header */}
                <div className="text-center pt-12 sm:pt-16 pb-8 sm:pb-12 px-4">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 mb-6 border border-black/10 dark:border-white/20 mx-auto"
                    >
                        <MessageCircle className="w-5 h-5 text-primary" />
                        <span className="font-semibold tracking-wide text-sm sm:text-base">
                            CONTACT DAILY NEWZE
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4"
                    >
                        Contact <span className="text-primary">Us</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-primary/10 rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto border border-primary/20 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                    >
                        <p className="text-sm sm:text-base text-muted-foreground mb-1">
                            If you have any questions, suggestions, or want to discuss collaboration,
                            you can reach out directly to the owner of Daily Newze.
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                            <strong>Last updated:</strong> {currentDate}
                        </p>
                    </motion.div>
                </div>

                {/* Content */}
                <div className="max-w-4xl mx-auto px-4 pb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 lg:p-10"
                    >
                        {/* Quick Info */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                How You Can Reach Us
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg border dark:border-gray-700">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <strong>Daily Newze</strong> is a worldwide online blog operated by{' '}
                                    <strong>YT Teacher</strong>. We try to keep communication simple and direct.
                                    For most questions related to content, suggestions, support, or general
                                    feedback, the best way to contact us is by email or WhatsApp.
                                </p>
                            </div>
                        </section>

                        {/* Contact Cards */}
                        <section className="mb-10">
                            <div className="grid sm:grid-cols-2 gap-6">
                                {/* Email */}
                                <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-5 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-base mb-1">
                                            Email (Primary)
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            For general questions, feedback, corrections, or collaboration.
                                        </p>
                                        <p className="text-sm font-medium">
                                            info@dailynewze.com
                                        </p>
                                    </div>
                                </div>

                                {/* Phone / WhatsApp */}
                                <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-5 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-base mb-1">
                                            Phone / WhatsApp
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            For quick messages during reasonable hours (Pakistan time).
                                        </p>
                                        <p className="text-sm font-medium">
                                            +92 300 6708486
                                        </p>
                                    </div>
                                </div>

                                {/* Website */}
                                <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-5 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                                        <Globe className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-base mb-1">
                                            Official Website
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Access our latest articles and tips here.
                                        </p>
                                        <p className="text-sm font-medium break-all">
                                            https://dailynewze.com
                                        </p>
                                    </div>
                                </div>

                                {/* Owner Info */}
                                <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-5 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                                        <Info className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-base mb-1">
                                            Website Owner
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            Daily Newze is owned and operated by <strong>YT Teacher</strong>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Simple Contact Form UI */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Send Us a Message
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-6 border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                    You can use the form below to send us a message. Please note this is a UI demonstration and is not connected to a backend.
                                </p>

                                <form
                                    onSubmit={(e) => e.preventDefault()}
                                    className="space-y-6"
                                >
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Your Name
                                            </label>
                                            <Input
                                                type="text"
                                                placeholder="Enter your name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Your Email
                                            </label>
                                            <Input
                                                type="email"
                                                placeholder="Enter your email"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Subject
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="What is this about?"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Message
                                        </label>
                                        <Textarea
                                            rows={4}
                                            placeholder="Write your message..."
                                            className="resize-none"
                                        />
                                    </div>

                                    <div className="flex">
                                        <Button
                                            type="submit"
                                            size="lg"
                                        >
                                            <Send className="mr-2 h-4 w-4" />
                                            Send
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </section>

                        {/* Small Note */}
                        <section>
                            <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-4 text-xs sm:text-sm text-muted-foreground text-center transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                We do not use this page to collect extra tracking data. Any
                                information you send to us is used only to respond to your message,
                                as described in our Privacy Policy.
                            </div>
                        </section>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
