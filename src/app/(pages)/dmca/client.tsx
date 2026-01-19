'use client';

import { motion } from 'framer-motion';
import { Shield, Mail, Phone, Globe } from 'lucide-react';

export default function DMCAClient() {
    const currentDate = 'Saturday, 18 October 2025';
    const companyInfo = 'Daily Newze operated by YT Teacher (Worldwide Online Blog)';
    const designatedAgentEmail = 'info@dailynewze.com';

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
                            DMCA POLICY
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
                    >
                        Digital Millennium Copyright Act <span className="text-primary">(DMCA)</span> Policy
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
                        {/* General Policy */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                General Policy
                            </h2>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    <strong>Daily Newze</strong> respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website at <a href="http://www.copyright.gov/legislation/dmca.pdf" target="_blank" rel="noopener noreferrer" className="underline">http://www.copyright.gov/legislation/dmca.pdf</a>, we will respond expeditiously to claims of copyright infringement committed using our website that are reported to our Designated Copyright Agent.
                                </p>
                            </div>
                        </section>

                        {/* Infringement Notice */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                DMCA Notice of Alleged Infringement
                            </h2>

                            <div className="bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 sm:p-6 border border-amber-200 dark:border-amber-500/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                                    If you are a copyright owner, or are authorized to act on behalf of one, please report alleged copyright infringements by completing the following DMCA Notice and delivering it to our Designated Copyright Agent. Your notice must include:
                                </p>

                                <ol className="list-decimal list-inside space-y-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                                    <li>Identification of the copyrighted work you claim has been infringed.</li>
                                    <li>Identification of the material you claim is infringing (including the specific URL of the page on Daily Newze).</li>
                                    <li>Your full contact information, including your mailing address, telephone number, and email address.</li>
                                    <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
                                    <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
                                    <li>Your physical or electronic signature.</li>
                                </ol>
                            </div>
                        </section>

                        {/* Designated Agent */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Designated Copyright Agent
                            </h2>

                            <div className="bg-primary/10 rounded-xl p-4 sm:p-6 border border-primary/20 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                                    Please deliver this notice, with all items completed, to our Designated Copyright Agent at:
                                </p>
                                <div className="flex items-center justify-center gap-3 mt-4">
                                    <Mail className="w-5 h-5 text-primary" />
                                    <a href={`mailto:${designatedAgentEmail}`} className="font-semibold text-primary text-lg">{designatedAgentEmail}</a>
                                </div>
                            </div>
                        </section>

                        {/* Counter-Notification */}
                        <section className="mb-8 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                Counter-Notification Procedure
                            </h2>
                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                                    If you believe that your material has been removed or disabled by mistake or misidentification, you may file a counter-notification with us by submitting a written notification to our copyright agent that includes substantially the following:
                                </p>
                                <ul className="list-disc list-inside space-y-2 mt-4 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                                    <li>Your physical or electronic signature.</li>
                                    <li>Identification of the material that has been removed or to which access has been disabled and the location at which the material appeared before it was removed or disabled.</li>
                                    <li>A statement under penalty of perjury that you have a good faith belief that the material was removed or disabled as a result of mistake or misidentification.</li>
                                    <li>Your name, address, telephone number, and a statement that you consent to the jurisdiction of the Federal Court for the judicial district in which you are located, and that you will accept service of process from the person who provided the original notification of infringement.</li>
                                </ul>
                            </div>
                        </section>

                        {/* Final Note */}
                        <div className="mt-10 text-center text-sm text-muted-foreground bg-gray-50 dark:bg-white/5 rounded-xl p-4 transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg border dark:border-gray-700">
                            Please note that under Section 512(f) of the DMCA, any person who knowingly materially misrepresents that material or activity is infringing may be subject to liability.
                        </div>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
