"use client";

import { usePathname } from 'next/navigation';
import { getArticles } from '@/lib/data';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { AdSense } from '@/components/adsense';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHomePage = pathname === '/';
    const featuredArticles = getArticles().slice(0, 3);

    const mainContentSpan = isHomePage ? "lg:col-span-8" : "lg:col-span-8 bg-card p-6 sm:p-8 md:p-10 rounded-xl shadow-sm";

    return (
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className={mainContentSpan}>
                    {children}
                </div>
                <aside className="lg:col-span-4 space-y-8 py-8">
                    <div className="bg-card p-6 rounded-xl shadow-sm">
                        <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Featured</h3>
                        <div className="space-y-6">
                            {featuredArticles.map((article) => (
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
    );
}
