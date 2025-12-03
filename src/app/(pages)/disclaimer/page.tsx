'use client'
import { motion } from 'framer-motion'
import { AlertTriangle, Mail, Phone, Globe } from 'lucide-react'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer | Daily Newze',
  description: 'Disclaimer page of Daily Newze. Read important information about content accuracy, social media tips, external links, and use of information on our website.',
  keywords: 'Daily Newze disclaimer, website disclaimer, social media tips disclaimer, blog disclaimer',
};

export default function Disclaimer() {
  const currentDate = 'Saturday, 18 October 2025'
  const companyInfo = 'Daily Newze operated by YT Teacher (Worldwide Online Blog)'

  return (
    <>
        <main className="relative z-10 pt-8 sm:pt-12">
          {/* Header */}
          <div className="text-center pt-12 pb-10 px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 rounded-2xl px-6 py-3 mb-6 border border-black/10 dark:border-white/20 mx-auto"
            >
              <AlertTriangle className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">DISCLAIMER</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-semibold text-foreground mb-6"
            >
              Website <span className="text-primary">Disclaimer</span>
            </motion.h1>

            <div className="bg-primary/10 rounded-2xl p-5 max-w-4xl mx-auto border border-primary/20">
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Last updated:</strong> {currentDate}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Website:</strong> {companyInfo}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto px-4 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card/80 backdrop-blur-sm rounded-2xl border p-8"
            >
              {/* General Info */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  General Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The information provided on <strong>Daily Newze</strong> 
                  (https://dailynewze.com) is published in good faith and for 
                  general informational and educational purposes only. 
                  We make reasonable efforts to provide accurate and updated 
                  content, but we do not make any warranties about the 
                  completeness, reliability, or accuracy of the information.
                </p>
              </section>

              {/* No Guarantees */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  No Guarantees or Promises
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Daily Newze publishes daily trending articles, blogs, news-style 
                  content, and social media growing tips, including Instagram 
                  followers tips. We do not guarantee any specific results such as 
                  follower growth, reach, engagement, income, or performance on 
                  social media platforms.
                </p>
              </section>

              {/* Social Media Disclaimer */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  Social Media & Platform Disclaimer
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Social media platforms frequently update their policies, 
                  algorithms, and terms of service. Any tips or strategies shared 
                  on Daily Newze may become outdated over time. Users are advised 
                  to always follow the official guidelines of platforms such as 
                  Instagram, Facebook, YouTube, or others.
                </p>
              </section>

              {/* External Links */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  External Links Disclaimer
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Daily Newze may contain links to third-party websites for 
                  reference or additional information. We do not control or take 
                  responsibility for the content, privacy policies, or practices 
                  of any third-party websites.
                </p>
              </section>

              {/* Ads */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  Advertising Disclaimer
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Daily Newze displays advertisements through <strong>Google AdSense</strong>. 
                  Ads shown on this website are controlled and served by Google and 
                  its partners. We are not responsible for the accuracy, legality, 
                  or content of any advertisements displayed.
                </p>
              </section>

              {/* Liability */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Any action you take based on the information found on Daily Newze 
                  is strictly at your own risk. Daily Newze and its owner (YT Teacher) 
                  will not be liable for any losses or damages in connection with 
                  the use of our website.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 border-b pb-3">
                  Contact Information
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-sm text-muted-foreground">info@dailynewze.com</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">WhatsApp</div>
                      <div className="text-sm text-muted-foreground">+92 300 6708486</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">Website</div>
                      <div className="text-sm text-muted-foreground">https://dailynewze.com</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Footer Note */}
              <div className="mt-10 text-center text-sm text-muted-foreground">
                By using Daily Newze, you hereby consent to our disclaimer and 
                agree to its terms.
              </div>
            </motion.div>
          </div>
        </main>
    </>
  )
}
