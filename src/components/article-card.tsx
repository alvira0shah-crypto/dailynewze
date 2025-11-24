'use client';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { Article } from '@/types';
import { getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

// Human-friendly read time: seconds -> "X min read"
export function formatReadTime(minutes: number): string {
  if (!minutes || minutes < 1) return 'Less than 1 min read';
  return `${minutes} min read`;
}

// Date -> "Aug 15, 2025" (localized but concise)
export function formatPostDate(date: string): string {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const ArticleCard: React.FC<{ article: Article, clampLines?: number }> = ({
  article,
  clampLines,
}) => {
    const category = getCategoryBySlug(article.categorySlug);
    const image = PlaceHolderImages.find((img) => img.id === article.image);
    const readingTime = Math.ceil(article.content.split(/\s+/).length / 200);

    const hasMeta = category || readingTime;
    const hasFooter = article.author || article.date;

  return (
    <Link href={`/${article.categorySlug}/${article.slug}`} className="block">
        <Card className="flex h-full w-full flex-col gap-2 overflow-hidden rounded-3xl border p-2 shadow-lg transition-transform hover:scale-[1.02] max-w-none">
        {image && (
            <CardHeader className="p-0">
            <div className="relative h-40 w-full">
                <Image
                src={image.imageUrl}
                alt={article.title}
                fill
                className="rounded-2xl object-cover"
                data-ai-hint={image.imageHint}
                />
            </div>
            </CardHeader>
        )}

        <CardContent className="flex-grow p-2">
            {hasMeta && (
            <div className="mb-2 flex items-center text-xs text-muted-foreground">
                {category && (
                <Badge className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground hover:bg-primary/10 hover:text-black">
                {category.name}
                </Badge>
                )}
                {category && readingTime && <span className="mx-1.5">•</span>}
                {readingTime && <span>{formatReadTime(readingTime)}</span>}
            </div>
            )}

            <h2 className="mb-1 text-lg font-bold leading-tight text-card-foreground">
            {article.title}
            </h2>

            <p
            className={cn('text-sm text-muted-foreground', {
                'overflow-hidden text-ellipsis [-webkit-box-orient:vertical] [display:-webkit-box]':
                clampLines && clampLines > 0,
            })}
            style={{
                WebkitLineClamp: clampLines,
            }}
            >
            {article.excerpt}
            </p>
        </CardContent>

        {hasFooter && (
            <CardFooter className="flex items-center justify-between p-2 mt-auto">
            {article.author && (
                <div>
                <p className="text-xs text-muted-foreground">By</p>
                <p className="text-sm font-semibold text-card-foreground">{article.author}</p>
                </div>
            )}
            {article.date && (
                <div className={article.author ? 'text-right' : ''}>
                <p className="text-xs text-muted-foreground">Published</p>
                <p className="text-sm font-semibold text-card-foreground">
                    {formatPostDate(article.date)}
                </p>
                </div>
            )}
            </CardFooter>
        )}
        </Card>
    </Link>
  );
};
