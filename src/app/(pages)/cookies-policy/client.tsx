'use client';

import { motion } from 'framer-motion';
import { Cookie, Mail, Phone, Globe, FileText, CheckCircle, XCircle } from 'lucide-react';

export default function CookiesPolicyClient() {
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
                        <Cookie className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                            COOKIE POLICY
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
                    >
                        Cookie <span className="text-primary">Policy</span>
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

                {/* Main Content */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 lg:p-12"
                    >
                        {/* Introduction */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Introduction
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    This Cookie Policy explains how <strong className="text-primary">Daily Newze</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) uses cookies and similar technologies when you visit our website at <a href="https://dailynewze.com" className="underline">https://dailynewze.com</a>. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
                                </p>
                            </div>
                        </section>

                        {/* What Are Cookies? */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                What Are Cookies?
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used by website owners to make their websites work, or to work more efficiently, as well as to provide reporting information.
                                </p>
                            </div>
                        </section>

                        {/* How We Use Cookies */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                How We Use Cookies
                            </h2>

                            <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-4 sm:p-6 border border-blue-200 dark:border-blue-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                                    We use cookies for several reasons, including:
                                </p>

                                <div className="space-y-3">
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                            <strong>Third-Party Cookies (Google AdSense):</strong> We use Google AdSense to display advertisements on our website. Google AdSense uses cookies to serve ads based on a user's prior visits to our website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our sites and/or other sites on the Internet.
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                            <strong>Analytics Cookies:</strong> We use Google Analytics to understand how our visitors use the site. These cookies may track things such as how long you spend on the site and the pages that you visit so we can continue to produce engaging content.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Your Choices Regarding Cookies */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Your Choices Regarding Cookies
                            </h2>

                            <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-4 sm:p-6 border border-green-200 dark:border-green-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                                    You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by setting or amending your web browser controls.
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-start space-x-3">
                                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold text-foreground">Browser Controls</h4>
                                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                                You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas may be restricted.
                                            </p>
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold text-foreground">Disabling Most Interest-Based Advertising</h4>
                                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                                Most advertising networks offer you a way to opt out of Interest-Based Advertising. Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="underline">Google's Ads Settings</a>.
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        {/* Changes to this Cookie Policy */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Changes to This Cookie Policy
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal, or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.
                                </p>
                            </div>
                        </section>

                        {/* Contact Us */}
                        <section>
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Contact Us
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                                If you have any questions about our use of cookies or other technologies, please email us at:
                            </p>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg flex items-start gap-4 border dark:border-gray-700">
                                    <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold text-foreground">Email</div>
                                        <div className="text-sm text-muted-foreground">info@dailynewze.com</div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg flex items-start gap-4 border dark:border-gray-700">
                                    <Globe className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold text-foreground">Website</div>
                                        <div className="text-sm text-muted-foreground break-all">https://dailynewze.com</div>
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
