import { getArticles } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { FeaturedArticleCard } from '@/components/featured-article-card';

export default function Home() {
  const articles = getArticles();
  const featuredArticles = articles.slice(0, 3);
  const regularArticles = articles.slice(3);

  return (
    <div className="space-y-12">
      {featuredArticles.length > 0 && (
        <section className="relative -mx-4 sm:-mx-6 lg:-mx-8">
            <Carousel 
                opts={{ loop: true }}
                className="w-full"
            >
                <CarouselContent>
                    {featuredArticles.map((article) => (
                        <CarouselItem key={article.id}>
                            <FeaturedArticleCard article={article} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                    <div className="flex items-center space-x-4">
                        <CarouselPrevious className="static -translate-x-0 -translate-y-0 text-white bg-black/20 hover:bg-black/50 border-white/50 hover:text-white" />
                        <CarouselNext className="static -translate-x-0 -translate-y-0 text-white bg-black/20 hover:bg-black/50 border-white/50 hover:text-white" />
                    </div>
                </div>
            </Carousel>
        </section>
      )}

      {regularArticles.length > 0 && (
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {regularArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
