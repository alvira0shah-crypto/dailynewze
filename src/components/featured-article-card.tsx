import Link from 'next/link';
import Image from 'next/image';
import { getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Article } from '@/types';

interface FeaturedArticleCardProps {
  article: Article;
}

export function FeaturedArticleCard({ article }: FeaturedArticleCardProps) {
  const category = getCategoryBySlug(article.categorySlug);
  const image = PlaceHolderImages.find((img) => img.id === article.image);

  return (
    <Link href={`/${article.categorySlug}/${article.slug}`}>
        <div className="relative w-full aspect-[16/8] md:aspect-[16/6] text-white">
        {image && (
            <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
                priority
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
            {category && (
                <p className="text-sm font-medium mb-2 uppercase tracking-widest">{category.name}</p>
            )}
            <h1 className="text-2xl md:text-4xl font-bold font-headline leading-tight">
                {article.title}
            </h1>
            </div>
        </div>
        </div>
    </Link>
  );
}
