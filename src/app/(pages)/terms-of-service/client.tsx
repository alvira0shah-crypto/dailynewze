'use client';

import { motion } from 'framer-motion';
import { FileText, Mail, Phone, MapPin, Globe, Shield, AlertTriangle, BadgeCheck, Gavel, ShieldCheck } from 'lucide-react';

export default function TermsOfServiceClient() {
    const currentDate = "Saturday, 18 October 2025";
    const companyLocation = "Online publication operated by YT Teacher (Worldwide)";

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
                        <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                            TERMS & CONDITIONS
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
                    >
                        Terms of <span className="text-primary">Service</span>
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
                            <strong>Website Operator:</strong> {companyLocation}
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
                                    Welcome to <strong className="text-primary">Daily Newze</strong> (<a href="https://dailynewze.com" className="underline">https://dailynewze.com</a>).
                                    These Terms of Service (&quot;Terms&quot;) govern your access to and use of our website, content, articles, news updates, and social media growth tips and tricks
                                    (collectively, the &quot;Service&quot;). By accessing or using Daily Newze, you agree to be bound by these Terms.
                                </p>
                            </div>
                        </section>

                        {/* User Agreement */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                User Agreement
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-start space-x-3 p-4 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-200 dark:border-green-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                    <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                            By using Daily Newze, you confirm that you have read, understood, and agree to comply with these Terms.
                                            If you do not agree with any part of these Terms, you must stop using the website immediately.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="flex items-start space-x-3 p-4 bg-primary/10 rounded-lg border border-primary/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                        <BadgeCheck className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-semibold text-foreground mb-1">Age Requirement</h4>
                                            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                                                You should be at least 13 years old, or the minimum legal age in your country, to use this website.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3 p-4 bg-purple-50 dark:bg-purple-500/10 rounded-lg border border-purple-200 dark:border-purple-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                        <Gavel className="w-6 h-6 text-purple-500 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-semibold text-foreground mb-1">Lawful Use</h4>
                                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                                You agree to use Daily Newze only for lawful purposes and in accordance with these Terms.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* User Responsibilities */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                User Responsibilities
                            </h2>

                            <div className="bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 sm:p-6 border border-amber-200 dark:border-amber-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                                    While Daily Newze does not currently require users to create accounts to read content, you are still responsible for how you use the information and features on the website.
                                    By using the Service, you agree that you will:
                                </p>

                                <div className="space-y-3">
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                            Use the content for personal, non-commercial and lawful purposes, unless you have received written permission from us for other uses.
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                            Respect our intellectual property rights and not copy, reproduce, or redistribute our articles, news, or tips without permission.
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                            Avoid any actions that could damage, disable, or negatively affect the proper functioning, security, or availability of the website.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Prohibited Activities */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Prohibited Activities
                            </h2>

                            <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-4 sm:p-6 border border-red-200 dark:border-red-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                                    When using Daily Newze, you agree that you will not:
                                </p>

                                <div className="space-y-4">
                                    {[
                                        "Use the website or its content for any unlawful, harmful, fraudulent, or misleading purpose.",
                                        "Attempt to gain unauthorized access to any part of the Service, server, or any system or network connected to the Service.",
                                        "Interfere with or disrupt the operation, security, or performance of the website, including attempting to overload or attack our servers.",
                                        "Impersonate Daily Newze, YT Teacher, any member of our team, or any other person or entity, or falsely state or misrepresent your affiliation with any person or entity.",
                                        "Use automated tools (such as bots or scrapers) to copy or collect content, data, or information from the website without our prior written consent.",
                                        "Engage in any activity that may violate Google AdSense policies or interfere with the serving of ads on Daily Newze, including clicking your own ads or encouraging others to do so."
                                    ].map((activity, index) => (
                                        <div key={index} className="flex items-start space-x-3 p-3 bg-white dark:bg-black/20 rounded-lg transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5 flex-shrink-0" />
                                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                                {activity}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Content & Information Disclaimer */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Content and Information Disclaimer
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    Daily Newze publishes daily trending articles, general news-style content, and social media growth tips and tricks,
                                    including Instagram followers tips and other educational guidance. All content is provided for general informational and educational purposes only.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    We do not promise or guarantee any specific results, such as a certain number of followers, likes, reach, or earnings on any platform.
                                    Your results will depend on many factors outside our control, including your own efforts, strategy, audience, location, and platform policies.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    While we try to keep the information timely and accurate, social media platforms, algorithms, and policies change frequently.
                                    Some content may become outdated over time, and you should always verify important information and follow the latest official platform guidelines.
                                </p>
                            </div>
                        </section>

                        {/* Advertising & Third-Party Services */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Advertising and Third-Party Services
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    Daily Newze displays advertisements through <strong>Google AdSense</strong> only. We do not currently use any other ad networks.
                                    Ads shown on the website are provided by Google and its partners, and may be tailored based on users&apos; interests, browsing behavior, or other factors,
                                    in accordance with Google&apos;s own policies and settings.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    We also use tools such as <strong>Google Analytics</strong> and <strong>Google Search Console</strong> to monitor website performance,
                                    search visibility, and general usage trends. These tools may collect technical information such as device type, browser, and pages visited.
                                    No personally identifying information is intentionally collected by us through these tools.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    Your interaction with any third-party service, advertisement, or website linked from Daily Newze is solely between you and that third party.
                                    We are not responsible for any issues, losses, or disputes that arise from your dealings with third parties.
                                </p>
                            </div>
                        </section>

                        {/* Limitations of Liability */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Limitations of Liability
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center mb-3">
                                    To the fullest extent permitted by applicable law, <strong className="text-primary">Daily Newze</strong>,
                                    YT Teacher, and any associated team members will not be liable for any indirect, incidental, special,
                                    consequential, or punitive damages arising out of or related to your use of the website or reliance on any content.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                                    You use the website and act on any information at your own risk. If you are dissatisfied with any part of the Service,
                                    your sole and exclusive remedy is to stop using Daily Newze.
                                </p>
                            </div>
                        </section>

                        {/* Changes to These Terms */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Changes to These Terms
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    We may update or modify these Terms of Service from time to time, for example to reflect changes in our practices,
                                    in the law, or in the features of the website. Whenever we make significant changes, we will update the &quot;Last updated&quot;
                                    date at the top of this page. Your continued use of Daily Newze after any changes means that you accept the updated Terms.
                                </p>
                            </div>
                        </section>

                        {/* Contact Information */}
                        <section>
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Contact Daily Newze
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                                If you have any questions, concerns, or requests related to these Terms of Service, you can contact the website owner:
                            </p>

                            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                                {/* Contact Methods */}
                                <div className="flex flex-col space-y-4">
                                    <h3 className="text-lg sm:text-xl font-semibold text-black dark:text-white mb-0">
                                        Contact Methods
                                    </h3>
                                    <div className="flex flex-col space-y-4 h-full">
                                        {/* WhatsApp / Phone */}
                                        <div className="flex h-full items-start space-x-3 p-3 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-200 dark:border-green-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                                                    Phone / WhatsApp
                                                </div>
                                                <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm space-y-1">
                                                    <div>+92 300 6708486</div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Emails */}
                                        <div className="flex h-full items-start space-x-3 p-3 bg-primary/10 rounded-lg border border-primary/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 flex-shrink-0" />
                                            <div>
                                                <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                                                    Email Address
                                                </div>
                                                <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm space-y-1">
                                                    <div><strong>General / Support:</strong> info@dailynewze.com</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Website Info */}
                                <div className="flex flex-col space-y-4">
                                    <h3 className="text-lg sm:text-xl font-semibold text-black dark:text-white mb-0">
                                        Website Information
                                    </h3>
                                    <div className="flex flex-col space-y-4 h-full">
                                        {/* Website URL */}
                                        <div className="flex h-full items-start space-x-3 p-3 bg-purple-50 dark:bg-purple-500/10 rounded-lg border border-purple-200 dark:border-purple-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                            <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                                                    Official Website
                                                </div>
                                                <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                                                    <a href="https://dailynewze.com" className="underline">https://dailynewze.com</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Operator */}
                                        <div className="flex h-full items-start space-x-3 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-lg border border-amber-200 dark:border-amber-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                                                    Website Owner
                                                </div>
                                                <div className="text-gray-600 dark:text-gray-300 text-xs smtext-sm">
                                                    Daily Newze is owned and operated by <strong>YT Teacher</strong> as a worldwide online blog and information platform.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Agreement Acceptance */}
                            <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex items-center justify-center space-x-3">
                                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                        <ShieldCheck className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-center text-muted-foreground text-sm sm:text-base">
                                            By continuing to use Daily Newze, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Last Updated Note */}
                            <div className="mt-6 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-center text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                                    These Terms of Service were last updated on {currentDate} and take effect immediately for all users of Daily Newze.
                                </p>
                            </div>
                        </section>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
