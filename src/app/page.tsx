import { getArticles } from '@/lib/data';
import { AdSense } from '@/components/adsense';
import { SearchComponent } from '@/components/search';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { ArticleListItem } from '@/components/article-list-item';

export default function Home() {
  const articles = getArticles();
  const mainArticles = articles.slice(0, 4);
  const featuredArticles = articles.slice(0, 3);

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
          
          <div className="lg:col-span-8">
            <section aria-labelledby="latest-articles-heading" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-1">
                  <h2 id="latest-articles-heading" className="text-4xl font-bold mb-4">
                    Our Recent Blog
                  </h2>
                  <p className="text-muted-foreground">
                    Discover the latest news and insights on Technology, Health, and Apps. Your daily dose of what matters.
                  </p>
                </div>
                <div className="md:col-span-2 flex flex-col space-y-8">
                  {mainArticles.map((article) => (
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
