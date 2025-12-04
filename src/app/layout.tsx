"use client";

import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { AdSenseScript } from '@/components/adsense';
import { MainLayout } from '@/components/layout/main-layout';
import { usePathname } from 'next/navigation';
import { FooterSection } from '@/components/layout/footer-section';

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


  return (
    <html lang="en" className="h-full">
      <head>
        <AdSenseScript />
        <title>Daily Newze - Your Daily Dose of News</title>
        <meta name="description" content="The latest updates on Technology, Health, Apps, and more." />
      </head>
      <body className={cn('font-body antialiased bg-gray-50')}>
        <div className="flex flex-col min-h-screen">
          <Header />
          
          <div className="pt-24 flex-grow mb-16">
            {isHomePage || isTermsPage || isPrivacyPage || isDisclaimerPage || isAboutPage || isContactPage ? (
              children
            ) : (
              <MainLayout>{children}</MainLayout>
            )}
          </div>

          <FooterSection />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
