import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { getCategories } from '@/lib/data';
import { Footer } from '@/components/layout/footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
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
      <body
        className={cn(
          'font-body antialiased',
          poppins.variable
        )}
      >
        <div className="flex flex-col min-h-screen">
          <Header categories={categories} />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
