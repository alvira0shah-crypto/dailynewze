'use client';
import { motion } from 'framer-motion';
import { FileText, Globe, Mail, Phone, Target, Users } from 'lucide-react';

export default function AboutClient() {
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
                        <Users className="w-5 h-5 text-primary" />
                        <span className="font-semibold tracking-wide text-sm sm:text-base">
                            ABOUT DAILY NEWZE
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4"
                    >
                        About <span className="text-primary">Us</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-primary/10 rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto border border-primary/20 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                    >
                        <p className="text-sm sm:text-base text-muted-foreground mb-2">
                            <strong>Website:</strong> Daily Newze – https://dailynewze.com
                        </p>
                        <p className="text-sm sm:text-base text-muted-foreground mb-1">
                            <strong>Owner:</strong> YT Teacher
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
                        {/* Who We Are */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Who We Are
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg border dark:border-gray-700">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                                    <strong>Daily Newze</strong> is a worldwide online blog operated
                                    by <strong>YT Teacher</strong>. Our mission is simple: to bring
                                    together{' '}
                                    <strong>
                                        daily trending articles, helpful blog content, and
                                        practical social media growing tips
                                    </strong>{' '}
                                    in one clean, easy-to-read place.
                                </p>
                            </div>
                        </section>

                        {/* What We Publish */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                What We Publish
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-5">
                                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <h3 className="font-semibold mb-2 text-sm sm:text-base">
                                        Daily Trending Articles
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                        Short, digestible articles on what people are talking about
                                        right now: online trends, digital topics, and useful
                                        information from around the web.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <h3 className="font-semibold mb-2 text-sm sm:text-base">
                                        Blog & News-Style Content
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                        Blog-style posts that explain ideas in simple language,
                                        giving readers quick value without unnecessary complexity.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <h3 className="font-semibold mb-2 text-sm sm:text-base">
                                        Social Media Growing Tips
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                        Practical tips, strategies, and best practices to help you
                                        grow your social media presence in a clean and ethical way.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <h3 className="font-semibold mb-2 text-sm sm:text-base">
                                        Instagram Followers Guidance
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                        Educational content around growing an Instagram audience,
                                        focusing on content quality, consistency, and platform-friendly
                                        methods. No fake promises, no shortcuts.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Our Audience */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Our Audience
                            </h2>

                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start bg-gray-50 dark:bg-white/5 p-6 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                <div className="rounded-full bg-primary/10 border border-primary/30 w-16 h-16 flex items-center justify-center flex-shrink-0">
                                    <Users className="w-7 h-7 text-primary" />
                                </div>
                                <div>
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                                        Daily Newze is built for a <strong>worldwide audience</strong>.
                                        Whether you are just starting in social media, already running
                                        an online brand, or simply love reading helpful trending
                                        content, our goal is to give you value in every visit.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Our Approach */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Our Approach to Content
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-5">
                                <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Target className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-sm sm:text-base mb-1">
                                            Simple and Actionable
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                            We avoid unnecessary jargon and try to share tips that you
                                            can actually test and apply in your daily online activity.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Globe className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-sm sm:text-base mb-1">
                                            Worldwide Friendly
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                            Our examples and articles are written with a global audience
                                            in mind, not limited to one country or region.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <FileText className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-sm sm:text-base mb-1">
                                            Informational, Not Guarantee-Based
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                            We share information and ideas, but we never guarantee fixed
                                            results like “exact followers” or “instant growth”. What you
                                            do with the information is always your choice.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-sm sm:text-base mb-1">
                                            Open to Feedback
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                            If you have suggestions, corrections, or ideas for new
                                            topics, you are always welcome to contact us directly.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Monetization Transparency */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                How This Website Is Supported
                            </h2>
                            <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-4 sm:p-6 border border-green-200 dark:border-green-500/20 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base mb-3">
                                    Daily Newze is monetized using <strong>Google AdSense</strong>{' '}
                                    only. We do not run other ad networks at this time. Ads may appear
                                    beside or inside content to help keep the website online and
                                    content free for readers.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-xs sm:text-sm">
                                    Ads are served and controlled by Google and its partners according
                                    to their own policies. We do not sell your personal data or run
                                    extra third-party tracking scripts beyond the Google services
                                    mentioned in our Privacy Policy.
                                </p>
                            </div>
                        </section>

                        {/* About YT Teacher */}
                        <section className="mb-10">
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                About the Owner – YT Teacher
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                                    <strong>YT Teacher</strong> is the creator and operator of Daily
                                    Newze. The idea behind the project is to share practical knowledge
                                    in a way that feels like learning from a helpful teacher rather
                                    than reading a rigid textbook. Many topics are inspired by real
                                    online experience, community questions, and trends observed on
                                    social media.
                                </p>
                            </div>
                        </section>

                        {/* Contact Section */}
                        <section>
                            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Contact Us
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                                If you want to ask something, suggest a topic, report an issue, or
                                discuss collaboration, you can reach out using the following
                                details:
                            </p>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                    <div>
                                        <div className="font-medium text-sm sm:text-base">
                                            Email
                                        </div>
                                        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                            info@dailynewze.com
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                    <div>
                                        <div className="font-medium text-sm sm:text-base">
                                            WhatsApp / Phone
                                        </div>
                                        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                                            +92 300 6708486
                                        </div>
                                    </div>
                                </div>

                                <div className="sm:col-span-2 flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border dark:border-gray-700 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Globe className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                    <div>
                                        <div className="font-medium text-sm sm:text-base">
                                            Website
                                        </div>
                                        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 break-all">
                                            https://dailynewze.com
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
