"use client";

import { GoogleAnalytics } from '@next/third-parties/google';

import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { AdSenseScript } from '@/components/adsense';
import Script from 'next/script';
import { MainLayout } from '@/components/layout/main-layout';
import { usePathname } from 'next/navigation';
import { FooterSection } from '@/components/layout/footer-section';
import { AdBlockerDetector } from '@/components/adblock-detector';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const isHomePage = pathname === '/';
  const isTermsPage = pathname === '/terms-of-service';
  const isPrivacyPage = pathname === '/privacy-policy';
  const isDisclaimerPage = pathname === '/disclaimer';
  const isAboutPage = pathname === '/about';
  const isContactPage = pathname === '/contact';

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Daily Newze',
    url: 'https://dailynewze.com',
    description: 'Your daily source for the latest insights on Technology, Health, Apps, and more.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://dailynewze.com/?s={search_term_string}'
      },
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Daily Newze',
      logo: {
        '@type': 'ImageObject',
        url: 'https://dailynewze.com/logo.png', // Replace with your actual logo URL
      },
    },
  };

  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="google-site-verification" content="VfebkP7X7QTXjOTLhayf-QsxaaAtaYKe_tgKEmhA548" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={cn('font-body antialiased bg-gray-50')}>
        <Script
          id="amp-ad-script"
          async
          custom-element="amp-ad"
          src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"
          strategy="beforeInteractive"
        />
        <AdSenseScript />
        <AdBlockerDetector />
        <div className="flex flex-col min-h-screen">
          <Header />

          <div className="pt-24 flex-grow mb-24">
            {isHomePage || isTermsPage || isPrivacyPage || isDisclaimerPage || isAboutPage || isContactPage ? (
              children
            ) : (
              <MainLayout>{children}</MainLayout>
            )}
          </div>

          <FooterSection />
        </div>
        <Toaster />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"} />
      </body>
    </html>
  );
}
