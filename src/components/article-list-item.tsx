'use client';
import type { Article } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, Clock } from 'lucide-react';

function formatReadTime(content: string) {
  const minutes = Math.ceil(content.split(/\s+/).length / 200);
  return `${minutes} min`;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function ArticleListItem({ article }: { article: Article }) {
  const readingTime = formatReadTime(article.content);
  const formattedDate = formatDate(article.date);
  const image = PlaceHolderImages.find((p) => p.id === article.image);

  return (
    <div className="bg-card p-4 rounded-xl border hover:shadow-lg transition-shadow duration-300">
        <Link href={`/${article.categorySlug}/${article.slug}`} className="group block">
            <div className="flex flex-col sm:flex-row gap-6 items-center">
                {image && (
                    <div className="w-full sm:w-48 flex-shrink-0">
                        <div className="relative aspect-video sm:aspect-square rounded-lg overflow-hidden">
                            <Image 
                                src={image.imageUrl} 
                                alt={article.title} 
                                fill 
                                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                                data-ai-hint={image.imageHint}
                            />
                        </div>
                    </div>
                )}
                <div className="flex-grow">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            <time dateTime={article.date}>{formattedDate}</time>
                        </div>
                         <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            <span>{readingTime}</span>
                        </div>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors">{article.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{article.excerpt}</p>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                        Read More
                    </span>
                </div>
            </div>
        </Link>
    </div>
  );
}
