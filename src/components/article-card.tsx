import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Article } from '@/types';
import { Calendar, MessageSquare, User } from 'lucide-react';
import { Badge } from '../ui/badge';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const category = getCategoryBySlug(article.categorySlug);
  const image = PlaceHolderImages.find((img) => img.id === article.image);

  return (
    <Card className="group border-0 bg-transparent shadow-none rounded-none overflow-visible">
      <CardContent className="p-0">
        {image && (
          <Link href={`/${article.categorySlug}/${article.slug}`} className="block overflow-hidden rounded-lg mb-6">
            <div className="relative aspect-[4/3]">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
              />
            </div>
          </Link>
        )}
        <div className="text-sm text-muted-foreground mb-2">
            {category && (
                <Link href={`/${category.slug}`} className="hover:text-primary transition-colors">{category.name}</Link>
            )}
        </div>
        <h2 className="text-xl font-bold leading-snug mb-3 font-headline">
          <Link href={`/${article.categorySlug}/${article.slug}`} className="hover:text-primary transition-colors">
            {article.title}
          </Link>
        </h2>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {article.excerpt}
        </p>
        <div className="text-xs text-muted-foreground flex items-center space-x-4">
            <div className="flex items-center space-x-1.5">
                <User className="h-3.5 w-3.5" />
                <span>{article.author}</span>
            </div>
            <div className="flex items-center space-x-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </time>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
