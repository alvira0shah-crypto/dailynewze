import Link from 'next/link';
import Image from 'next/image';
import { getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Article } from '@/types';

interface FeaturedPostCardProps {
  article: Article;
}

export function FeaturedPostCard({ article }: FeaturedPostCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === article.image);

  return (
    <Link href={`/${article.categorySlug}/${article.slug}`} className="flex items-center gap-4 group">
        {image && (
            <div className="flex-shrink-0 h-20 w-20 relative rounded-lg overflow-hidden">
                <Image 
                    src={image.imageUrl} 
                    alt={article.title} 
                    fill 
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                />
            </div>
        )}
        <div>
            <p className="text-xs text-muted-foreground mb-1">
                {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                })}
            </p>
            <h4 className="font-bold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-3">
                {article.title}
            </h4>
        </div>
    </Link>
  )
}
