import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { getArticles, getCategories } from '@/lib/data';
import { Footer } from '@/components/layout/footer';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { AdSense, AdSenseScript } from '@/components/adsense';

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
  const latestArticles = getArticles().slice(0, 5);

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
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 bg-card p-6 sm:p-8 md:p-10 rounded-xl shadow-sm">
                {children}
              </div>
              <aside className="lg:col-span-4 space-y-8">
                <div className="bg-card p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Latest Articles</h3>
                  <div className="space-y-6">
                    {latestArticles.map((article) => (
                      <FeaturedPostCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
                <div className="sticky top-24 bg-card p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Advertisement</h3>
                   <AdSense adSlot="1234567890" />
                </div>
              </aside>
            </div>
          </main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
