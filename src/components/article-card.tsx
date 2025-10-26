import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Article } from '@/types';
import { Badge } from '@/components/ui/badge';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const category = getCategoryBySlug(article.categorySlug);
  const image = PlaceHolderImages.find((img) => img.id === article.image);

  return (
    <Card className="group overflow-hidden rounded-xl border-0 shadow-none">
       <Link href={`/${article.categorySlug}/${article.slug}`}>
        <div className="relative aspect-[16/10] text-white">
        {image && (
            <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover rounded-xl transition-transform duration-300 ease-in-out group-hover:scale-105"
                data-ai-hint={image.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent rounded-xl"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
            {category && (
                <Badge variant="secondary" className="mb-2 bg-white/20 text-white border-0">{category.name}</Badge>
            )}
            <h2 className="text-xl font-bold leading-tight line-clamp-3">
                {article.title}
            </h2>
            <p className="text-white/80 text-sm mt-2 line-clamp-3">
              {article.excerpt}
            </p>
        </div>
        </div>
    </Link>
    </Card>
  );
}
