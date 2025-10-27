import { getArticles } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';
import { Badge } from '@/components/ui/badge';
import { SearchComponent } from '@/components/search';
import { MainLayout } from '@/components/layout/main-layout';

export default function Home() {
  const articles = getArticles();
  const mainArticles = articles.slice(0, 6);

  return (
    <>
      <section className="text-center w-full py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Badge variant="outline" className="mb-4">Blog</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover our latest news</h1>
            <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
              Discover the achievements that set us apart. From groundbreaking projects to industry accolades, we take pride in our accomplishments.
            </p>
            <SearchComponent />
        </div>
      </section>

      <div className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-16">
          <div className="lg:col-span-8">
            <section>
              <div className="space-y-8">
                <h2 className="text-2xl font-bold">Latest articles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {mainArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
              </div>
            </section>
          </div>
          <MainLayout>
            {/* Sidebar content is now rendered by MainLayout */}
          </MainLayout>
        </div>
      </div>
    </>
  );
}
