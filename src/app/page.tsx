import { getArticles } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { AdSense } from '@/components/adsense';

export default function Home() {
  const articles = getArticles();
  const mainArticles = articles.slice(0, 6);
  const featuredArticles = articles.slice(0, 3);

  return (
    <>
      {/* This container can be removed if you want the main layout to handle the container */}
      <div className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-16">
          {/* Left Section: Latest Articles */}
          <div className="lg:col-span-8">
            <section>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {mainArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                  ))}
              </div>
            </section>
          </div>
          
          {/* Right Section: Sidebar */}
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
      </div>
    </>
  );
}
