'use client';
import { getArticlesByCategory, getCategories } from '@/lib/data';
import { AdSense } from '@/components/adsense';
import { AmpAdSidebar } from '@/components/amp-ad-sidebar';
import { SearchComponent } from '@/components/search';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { ArticleListItem } from '@/components/article-list-item';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import Head from 'next/head';

export default function Home() {
  const allCategories = getCategories();
  const featuredArticles = getArticlesByCategory('technology').slice(0, 2).concat(getArticlesByCategory('health').slice(0, 1));

  const categoryColors = {
    technology: 'bg-gray-800',
    health: 'bg-blue-900',
    apps: 'bg-green-900',
    finance: 'bg-purple-900',
  };

  const categoryHeadlines = {
    technology: 'The Latest in Tech and Innovation',
    health: 'Your Guide to a Healthier Lifestyle',
    apps: 'Discover Must-Have Mobile Apps',
    finance: 'Master Your Finances',
  }

  return (
    <>
      <Head>
        <title>Daily Newze - Your Daily Dose of News, Tech & Health</title>
        <meta name="description" content="Your daily source for the latest insights on Technology, Health, Apps, Finance, and more. Stay informed with our trending articles and expert tips." />
        <meta property="og:title" content="Daily Newze - Your Daily Dose of News, Tech & Health" />
        <meta property="og:description" content="Your daily source for the latest insights on Technology, Health, Apps, Finance, and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dailynewze.com" />
        <meta property="og:image" content="https://dailynewze.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Daily Newze - Your Daily Dose of News, Tech & Health" />
        <meta name="twitter:description" content="Your daily source for the latest insights on Technology, Health, Apps, Finance, and more." />
        <meta name="twitter:image" content="https://dailynewze.com/og-image.jpg" />
      </Head>
      <section className="text-center bg-card border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-16 md:pb-24">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Explore a World of Knowledge
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Your daily source for the latest insights on Technology, Health, Apps, and more.
          </p>
          <SearchComponent />
        </div>
      </section>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start py-12 md:py-16">

          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            {allCategories.map((category, index) => {
              const articles = getArticlesByCategory(category.slug).slice(0, 2);
              const bgColor = categoryColors[category.slug as keyof typeof categoryColors] || 'bg-gray-800';
              const headline = categoryHeadlines[category.slug as keyof typeof categoryHeadlines] || `Latest in ${category.name}`;

              if (articles.length === 0) return null;

              return (
                <section key={category.id} aria-labelledby={`${category.slug}-articles-heading`}>
                  <div className="flex flex-col md:flex-row md:gap-8">
                    <div className={cn("md:w-1/3 text-white p-8 rounded-2xl flex flex-col justify-between mb-6 md:mb-0", bgColor)}>
                      <div>
                        <h2 id={`${category.slug}-articles-heading`} className="text-sm font-semibold uppercase tracking-wide mb-3 md:mb-4">
                          {category.name}
                        </h2>
                        <p className="text-2xl font-bold leading-tight">
                          {headline}
                        </p>
                      </div>
                      <Button variant="secondary" asChild className="mt-6 md:mt-8 w-fit group">
                        <Link href={`/${category.slug}`}>
                          See All {category.name}
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </div>
                    <div className="md:w-2/3 flex flex-col gap-8">
                      {articles.map((article) => (
                        <ArticleListItem key={article.id} article={article} />
                      ))}
                    </div>
                  </div>
                  {index < allCategories.length - 1 && (
                    <>
                      <Separator className="my-12 md:my-16" />
                      {index === 0 && (
                        <div className="mb-12 md:mb-16">
                          {/* 2025 new horizentel */}
                          <AdSense adSlot="2334178310" fullWidthResponsive={true} />
                        </div>
                      )}
                    </>
                  )}
                </section>
              );
            })}
          </div>

          <aside className="lg:col-span-4 space-y-8 sticky top-24">
            <section className="bg-card p-6 rounded-xl shadow-sm" aria-labelledby="featured-posts-heading">
              <h2 id="featured-posts-heading" className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Featured</h2>
              <div className="space-y-6">
                {featuredArticles.map((article) => (
                  <FeaturedPostCard key={article.id} article={article} />
                ))}
              </div>
            </section>
            <section className="bg-card p-6 rounded-xl shadow-sm" aria-labelledby="advertisement-heading">
              <h2 id="advertisement-heading" className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Advertisement</h2>
              <AmpAdSidebar />
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
