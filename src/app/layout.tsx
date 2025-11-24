"use client";

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { getCategories } from '@/lib/data';
import { Footer } from '@/components/layout/footer';
import { AdSenseScript } from '@/components/adsense';
import { MainLayout } from '@/components/layout/main-layout';
import { usePathname } from 'next/navigation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// Metadata export is still valid in a client component layout in Next.js 13+
// export const metadata: Metadata = {
//   title: 'Daily Newze - Your Daily Dose of News',
//   description: 'The latest updates on Technology, Health, Apps, and more.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = getCategories();
  const pathname = usePathname();

  const isHomePage = pathname === '/';

  return (
    <html lang="en" className="h-full">
      <head>
        <AdSenseScript />
        <title>Daily Newze - Your Daily Dose of News</title>
        <meta name="description" content="The latest updates on Technology, Health, Apps, and more." />
      </head>
      <body className={cn('font-body antialiased', inter.variable)}>
        <div className="flex flex-col min-h-screen">
          <Header categories={categories} />
          
          {isHomePage ? (
            children
          ) : (
            <MainLayout>{children}</MainLayout>
          )}

          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
