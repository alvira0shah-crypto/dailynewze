import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const category = getCategoryBySlug(article.categorySlug);
  const image = PlaceHolderImages.find((img) => img.id === article.image);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 rounded-xl border-0 shadow-sm">
      <CardHeader className="p-0">
        <Link href={`/${article.categorySlug}/${article.slug}`}>
          <div className="relative aspect-video">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover rounded-t-xl"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex-grow flex flex-col">
        <div className="mb-3">
            {category && (
                <Badge variant="secondary" asChild>
                    <Link href={`/${category.slug}`}>{category.name}</Link>
                </Badge>
            )}
        </div>
        <CardTitle className="text-lg font-bold leading-snug mb-3 font-headline">
          <Link href={`/${article.categorySlug}/${article.slug}`} className="hover:text-primary transition-colors">
            {article.title}
          </Link>
        </CardTitle>
        <p className="text-muted-foreground text-sm flex-grow">
          {article.excerpt}
        </p>
        <div className="text-xs text-muted-foreground mt-4">
            <span>By {article.author}</span> &middot; <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </CardContent>
    </Card>
  );
}
