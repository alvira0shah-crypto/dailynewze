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

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Daily Newze - Your Daily Dose of News',
  description: 'The latest updates on Technology, Health, Apps, and more.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = getCategories();

  return (
    <html lang="en" className="h-full">
       <head>
        <AdSenseScript />
      </head>
      <body
        className={cn(
          'font-body antialiased',
          inter.variable
        )}
      >
        <div className="flex flex-col min-h-screen bg-background">
          <Header categories={categories} />
            <MainLayout>
              {children}
            </MainLayout>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
