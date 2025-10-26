import { getArticles, getCategories } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { FeaturedPostCard } from '@/components/featured-post-card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function Home() {
  const articles = getArticles();
  const featuredArticles = articles.slice(0, 3);
  const latestArticles = articles.slice(3, 5);
  const mainArticles = articles.slice(0, 2);
  const secondaryArticles = articles.slice(2, 4);

  return (
    <div className="space-y-16">
      <section className="text-center py-12">
        <Badge variant="outline" className="mb-4">Blog</Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover our latest news</h1>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
          Discover the achievements that set us apart. From groundbreaking projects to industry accolades, we take pride in our accomplishments.
        </p>
        <div className="flex max-w-lg mx-auto">
            <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Input Placeholder" className="pl-10 h-12 rounded-r-none focus-visible:ring-0" />
            </div>
            <Button className="h-12 rounded-l-none">Find Now</Button>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold">Latest articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {mainArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                ))}
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {secondaryArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                ))}
            </div>
          </div>

          <aside className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Featured</h3>
              <div className="space-y-6">
                {featuredArticles.map((article) => (
                  <FeaturedPostCard key={article.id} article={article} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary inline-block">Latest</h3>
              <div className="space-y-6">
                {latestArticles.map((article) => (
                  <FeaturedPostCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
