'use client';
import { motion } from 'framer-motion';
import { Shield, Mail, Phone, Globe, FileText } from 'lucide-react';

export default function PrivacyPolicyClient() {
    const currentDate = 'Saturday, 18 October 2025';
    const companyLocation = 'Daily Newze operated by YT Teacher (Worldwide Online Blog)';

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
                        <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                            PRIVACY POLICY
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
                    >
                        Privacy <span className="text-primary">Policy</span>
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
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    Welcome to <strong className="text-primary">Daily Newze</strong>{' '}
                                    (<a href="https://dailynewze.com" className="underline">
                                        https://dailynewze.com
                                    </a>
                                    ). We are a worldwide online blog operated by <strong>YT Teacher</strong>,
                                    focused on daily trending articles, blog posts, and social media
                                    growing tips, including Instagram followers tips.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    This Privacy Policy explains in simple language how information
                                    is handled when you visit Daily Newze. We keep tracking to the
                                    minimum, and we mainly allow trusted Google services to do the
                                    necessary technical work (ads, analytics, search visibility).
                                </p>
                            </div>
                        </section>

                        {/* What We Do NOT Collect Directly */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                What Information We Collect Directly
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    Daily Newze is designed as a simple content website. From our
                                    side:
                                </p>

                                <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            We do <strong>not</strong> create user accounts for reading articles.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            We do <strong>not</strong> intentionally collect or store detailed
                                            technical usage profiles (like per-user page history, device
                                            fingerprinting, etc.).
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            We only see or use basic aggregated information provided by
                                            Google tools (explained below) and information you choose to
                                            send us directly (for example, if you email us).
                                        </div>
                                    </li>
                                </ul>

                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
                                    In other words: apart from necessary standard server operations,
                                    we do not run our own separate tracking system to collect your
                                    personal data or build marketing profiles about individual
                                    visitors.
                                </p>
                            </div>
                        </section>

                        {/* Cookies & Tracking – Google Services Only */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Cookies and Tracking by Google Services
                            </h2>

                            <div className="bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 sm:p-6 border border-amber-200 dark:border-amber-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    Daily Newze itself does <strong>not</strong> set any extra tracking
                                    cookies for our own custom analytics or advertising. However, we
                                    explicitly allow the following Google services to operate on our
                                    website and use their own cookies or tracking technologies:
                                </p>

                                <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                                        <div>
                                            <strong>Google AdSense:</strong> We use AdSense to display
                                            advertisements on Daily Newze. AdSense may use cookies and
                                            similar technologies to show relevant ads and to prevent
                                            invalid activity. These cookies belong to Google and its ad
                                            partners, not to Daily Newze.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                                        <div>
                                            <strong>Google Analytics:</strong> We allow Google Analytics
                                            to measure traffic and general usage in an aggregated way, so
                                            we can see which content topics (trending articles, social
                                            media tips, etc.) perform better overall. Analytics may use
                                            cookies or similar identifiers to create anonymous statistics.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                                        <div>
                                            <strong>Google Search Console:</strong> This service helps
                                            us monitor how Daily Newze appears in Google Search and to
                                            fix indexing or technical issues. It works mainly with
                                            search-related data and Google&apos;s own crawlers.
                                        </div>
                                    </li>
                                </ul>

                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
                                    We also allow necessary Google ads code and Google bots
                                    (crawlers) to access and scan our pages for:
                                </p>

                                <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-1">
                                    <li className="flex items-start space-x-2">
                                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                        <div>Serving and optimizing advertisements.</div>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                        <div>Measuring site performance and traffic.</div>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                        <div>Indexing content for search engines.</div>
                                    </li>
                                </ul>

                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
                                    All such tracking is done under Google&apos;s own privacy and
                                    cookie policies. You can manage many of these behaviors from
                                    your browser or Google account settings.
                                </p>
                            </div>
                        </section>

                        {/* How Information is Used (High-Level) */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                How Information Is Used
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    The limited information that may be processed through Google
                                    services and your direct messages is used for the following
                                    main purposes:
                                </p>

                                <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            <strong>Ads:</strong> Google AdSense uses data to show, limit,
                                            and improve advertisements displayed on Daily Newze, in line
                                            with Google&apos;s ad policies.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            <strong>Analytics:</strong> Google Analytics provides us
                                            with aggregated reports, such as which pages are popular and
                                            how visitors generally reach the site, so we can improve
                                            content and design.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            <strong>Site improvement:</strong> Information from Google
                                            Search Console and Analytics helps us fix technical issues,
                                            improve loading, and adjust what kind of content we publish
                                            (trending topics, social media tips, etc.).
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            <strong>Contact replies:</strong> If you email or message us,
                                            we use your contact details only to respond to your question,
                                            feedback, or request.
                                        </div>
                                    </li>
                                </ul>

                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
                                    We do <strong>not</strong> use this information to personally
                                    identify individual visitors for selling data, spamming, or
                                    building custom marketing databases.
                                </p>
                            </div>
                        </section>

                        {/* No Extra Tracking by Us */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                No Extra Tracking by Daily Newze
                            </h2>

                            <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-4 sm:p-6 border border-green-200 dark:border-green-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    Apart from the Google services mentioned above, Daily Newze
                                    does <strong>not</strong> run additional tracking pixels, ad
                                    networks, or third-party profiling tools. We do not:
                                </p>

                                <ul className="mt-3 space-y-2 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <li className="flex items-start space-x-2">
                                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" />
                                        <span>Sell your personal data to other companies.</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" />
                                        <span>Run separate behavioral advertising systems.</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" />
                                        <span>Collect sensitive categories of personal data.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        {/* Children's Privacy */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Children&apos;s Privacy
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    Daily Newze is mainly aimed at a general audience interested
                                    in online articles and social media growth. We do not knowingly
                                    collect personal information from children below the minimum
                                    legal age in their country. If a parent or guardian believes
                                    that a child has provided personal details to us, they can
                                    contact us and we will take reasonable steps to remove such
                                    information where possible.
                                </p>
                            </div>
                        </section>

                        {/* Your Choices & Controls */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Your Choices and Controls
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-3">
                                    Because tracking on Daily Newze is handled mainly by Google
                                    services, many of your privacy options are controlled from
                                    your own device and Google account. In general, you can:
                                </p>

                                <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            Use your browser settings to block or delete cookies set
                                            by websites and third parties.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            Manage ad personalization and activity across Google
                                            services via your Google account (where available),
                                            including turning off personalized ads.
                                        </div>
                                    </li>
                                    <li className="flex items-start space-x-3">
                                        <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <div>
                                            Choose to stop using Daily Newze at any time if you are
                                            not comfortable with the way Google services handle data.
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        {/* Changes to This Policy */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Changes to This Privacy Policy
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    If we change the tools we use, the way we show ads, or if laws
                                    and platform policies are updated, we may revise this Privacy
                                    Policy. When that happens, we will update the &quot;Last
                                    updated&quot; date at the top. By continuing to use Daily Newze
                                    after changes are posted, you agree to the updated version.
                                </p>
                            </div>
                        </section>

                        {/* Contact Information */}
                        <section>
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Contact Daily Newze About Privacy
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                                For any questions or requests related to this Privacy Policy,
                                data handling, or Google services on Daily Newze, you can
                                contact the website owner:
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
                                                    <div><strong>General / Privacy:</strong> info@dailynewze.com</div>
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
                                            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                                                    Website Owner
                                                </div>
                                                <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                                                    Daily Newze is owned and operated by <strong>YT Teacher</strong> as a worldwide online blog
                                                    for trending articles, blog posts, and social media
                                                    growth tips.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Last Updated Note */}
                            <div className="mt-8 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-center text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                                    This Privacy Policy was last updated on {currentDate} and
                                    applies to all visitors of Daily Newze worldwide.
                                </p>
                            </div>
                        </section>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
