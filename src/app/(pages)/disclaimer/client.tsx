'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Mail, Phone, Globe } from 'lucide-react';

export default function DisclaimerClient() {
    const currentDate = 'Saturday, 18 October 2025';
    const companyInfo = 'Daily Newze operated by YT Teacher (Worldwide Online Blog)';

    return (
        <>
            <main className="relative z-10 pt-8 sm:pt-12">
                {/* Header */}
                <div className="text-center pt-12 sm:pt-16 pb-8 sm:pb-12 px-4">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 backdrop-blur-sm rounded-2xl px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 border border-black/10 dark:border-white/20 mx-auto"
                    >
                        <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                            DISCLAIMER
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
                    >
                        Website <span className="text-primary">Disclaimer</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-primary/10 rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto border border-primary/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg"
                    >
                        <p className="text-muted-foreground text-sm sm:text-base mb-3">
                            <strong>Last updated:</strong> {currentDate}
                        </p>
                        <p className="text-muted-foreground text-sm sm:text-base">
                            <strong>Website:</strong> {companyInfo}
                        </p>
                    </motion.div>
                </div>

                {/* Content */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 lg:p-12"
                    >
                        {/* General Info */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                General Information
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-gray-700">
                                <p className="text-muted-foreground leading-relaxed">
                                    The information provided on <strong>Daily Newze</strong>
                                    (https://dailynewze.com) is published in good faith and for
                                    general informational and educational purposes only.
                                    We make reasonable efforts to provide accurate and updated
                                    content, but we do not make any warranties about the
                                    completeness, reliability, or accuracy of the information.
                                </p>
                            </div>
                        </section>

                        {/* No Guarantees */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                No Guarantees or Promises
                            </h2>
                            <div className="bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-amber-500/20">
                                <p className="text-muted-foreground leading-relaxed">
                                    Daily Newze publishes daily trending articles, blogs, news-style
                                    content, and social media growing tips, including Instagram
                                    followers tips. We do not guarantee any specific results such as
                                    follower growth, reach, engagement, income, or performance on
                                    social media platforms.
                                </p>
                            </div>
                        </section>

                        {/* Social Media Disclaimer */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Social Media & Platform Disclaimer
                            </h2>
                            <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-blue-500/20">
                                <p className="text-muted-foreground leading-relaxed">
                                    Social media platforms frequently update their policies,
                                    algorithms, and terms of service. Any tips or strategies shared
                                    on Daily Newze may become outdated over time. Users are advised
                                    to always follow the official guidelines of platforms such as
                                    Instagram, Facebook, YouTube, or others.
                                </p>
                            </div>
                        </section>

                        {/* External Links */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                External Links Disclaimer
                            </h2>
                            <div className="bg-purple-50 dark:bg-purple-500/10 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-purple-500/20">
                                <p className="text-muted-foreground leading-relaxed">
                                    Daily Newze may contain links to third-party websites for
                                    reference or additional information. We do not control or take
                                    responsibility for the content, privacy policies, or practices
                                    of any third-party websites.
                                </p>
                            </div>
                        </section>

                        {/* Ads */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Advertising Disclaimer
                            </h2>
                            <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-green-500/20">
                                <p className="text-muted-foreground leading-relaxed">
                                    Daily Newze displays advertisements through <strong>Google AdSense</strong>.
                                    Ads shown on this website are controlled and served by Google and
                                    its partners. We are not responsible for the accuracy, legality,
                                    or content of any advertisements displayed.
                                </p>
                            </div>
                        </section>

                        {/* Liability */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Limitation of Liability
                            </h2>
                            <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-red-500/20">
                                <p className="text-muted-foreground leading-relaxed">
                                    Any action you take based on the information found on Daily Newze
                                    is strictly at your own risk. Daily Newze and its owner (YT Teacher)
                                    will not be liable for any losses or damages in connection with
                                    the use of our website.
                                </p>
                            </div>
                        </section>

                        {/* Contact */}
                        <section>
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Contact Information
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg flex items-start gap-4 border dark:border-gray-700">
                                    <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold text-foreground">Email</div>
                                        <div className="text-sm text-muted-foreground">info@dailynewze.com</div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg flex items-start gap-4 border dark:border-gray-700">
                                    <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold text-foreground">WhatsApp</div>
                                        <div className="text-sm text-muted-foreground">+92 300 6708486</div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg flex items-start gap-4 border dark:border-gray-700">
                                    <Globe className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold text-foreground">Website</div>
                                        <div className="text-sm text-muted-foreground break-all">https://dailynewze.com</div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Footer Note */}
                        <div className="mt-10 text-center text-sm text-muted-foreground bg-gray-50 dark:bg-white/5 rounded-xl p-4 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-gray-700">
                            By using Daily Newze, you hereby consent to our disclaimer and
                            agree to its terms.
                        </div>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
