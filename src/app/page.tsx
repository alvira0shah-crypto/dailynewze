import { getArticles, getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleCard } from '@/components/article-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const articles = getArticles();
  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);
  const featuredImage = PlaceHolderImages.find(
    (img) => img.id === featuredArticle.image
  );
  const featuredCategory = getCategoryBySlug(featuredArticle.categorySlug);

  return (
    <div className="space-y-8">
      <section>
        {featuredArticle && featuredImage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-xl shadow-sm">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={featuredImage.imageUrl}
                alt={featuredImage.description}
                fill
                className="object-cover"
                data-ai-hint={featuredImage.imageHint}
                priority
              />
            </div>
            <div>
              {featuredCategory && (
                <Badge variant="secondary" className="mb-2">
                  {featuredCategory.name}
                </Badge>
              )}
              <h1 className="text-3xl md:text-4xl font-bold mb-4 font-headline">
                <Link
                  href={`/${featuredArticle.categorySlug}/${featuredArticle.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h1>
              <p className="text-muted-foreground mb-4">
                {featuredArticle.excerpt}
              </p>
              <Button asChild>
                <Link
                  href={`/${featuredArticle.categorySlug}/${featuredArticle.slug}`}
                >
                  Read More <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6 font-headline">
          Latest Articles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
