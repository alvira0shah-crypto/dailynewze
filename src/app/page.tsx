import { getArticlesByCategory } from '@/lib/data';
import { AdSense } from '@/components/adsense';
import { SearchComponent } from '@/components/search';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { ArticleListItem } from '@/components/article-list-item';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const technologyArticles = getArticlesByCategory('technology').slice(0, 2);
  const healthArticles = getArticlesByCategory('health').slice(0, 2);
  const featuredArticles = [...technologyArticles, ...healthArticles].slice(0, 3);

  return (
    <>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-16">
          
          <div className="lg:col-span-8 space-y-16">
            <section aria-labelledby="technology-articles-heading" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                <div className="md:col-span-1 bg-gray-800 text-white p-8 rounded-2xl flex flex-col justify-between">
                    <div>
                        <h2 id="technology-articles-heading" className="text-sm font-semibold uppercase tracking-wide mb-4">
                            Technology
                        </h2>
                        <p className="text-2xl font-bold leading-tight">
                            The Latest in Tech and Innovation
                        </p>
                    </div>
                    <Button variant="secondary" asChild className="mt-8 w-fit group">
                        <Link href="/technology">
                            See All Tech
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>
                <div className="md:col-span-2 flex flex-col space-y-6">
                  {technologyArticles.map((article) => (
                    <ArticleListItem key={article.id} article={article} />
                  ))}
                </div>
              </div>
            </section>
            
            <section aria-labelledby="health-articles-heading" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                <div className="md:col-span-1 bg-blue-900 text-white p-8 rounded-2xl flex flex-col justify-between">
                    <div>
                        <h2 id="health-articles-heading" className="text-sm font-semibold uppercase tracking-wide mb-4">
                            Health
                        </h2>
                        <p className="text-2xl font-bold leading-tight">
                            Your Guide to a Healthier Lifestyle
                        </p>
                    </div>
                    <Button variant="secondary" asChild className="mt-8 w-fit group">
                        <Link href="/health">
                            See All Health
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>
                <div className="md:col-span-2 flex flex-col space-y-6">
                  {healthArticles.map((article) => (
                    <ArticleListItem key={article.id} article={article} />
                  ))}
                </div>
              </div>
            </section>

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
                <AdSense adSlot="1234567890" />
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
