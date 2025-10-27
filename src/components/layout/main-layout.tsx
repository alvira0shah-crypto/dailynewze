"use client";

import { usePathname } from 'next/navigation';
import { getArticles } from '@/lib/data';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { AdSense } from '@/components/adsense';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const featuredArticles = getArticles().slice(0, 3);

    // Sidebar is always present on desktop, children are on the left
    const mainContentSpan = "lg:col-span-8";

    // If we are on the homepage, this component only renders the sidebar.
    // The main content is handled by page.tsx
    if (pathname === '/') {
        return (
            <aside className="lg:col-span-4 space-y-8 sticky top-24">
                <div className="bg-card p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Featured</h3>
                    <div className="space-y-6">
                        {featuredArticles.map((article) => (
                            <FeaturedPostCard key={article.id} article={article} />
                        ))}
                    </div>
                </div>
                <div className="bg-card p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Advertisement</h3>
                    <AdSense adSlot="1234567890" />
                </div>
            </aside>
        );
    }
    
    // For all other pages, it renders the full layout with sidebar
    return (
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-16">
                <div className={mainContentSpan}>
                    {children}
                </div>
                <aside className="lg:col-span-4 space-y-8 sticky top-24">
                    <div className="bg-card p-6 rounded-xl shadow-sm">
                        <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Featured</h3>
                        <div className="space-y-6">
                            {featuredArticles.map((article) => (
                                <FeaturedPostCard key={article.id} article={article} />
                            ))}
                        </div>
                    </div>
                    <div className="bg-card p-6 rounded-xl shadow-sm">
                        <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Advertisement</h3>
                        <AdSense adSlot="1234567890" />
                    </div>
                </aside>
            </div>
        </main>
    );
}
