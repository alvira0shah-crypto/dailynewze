import { getArticleBySlug, getArticlesByCategory, getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User } from 'lucide-react';
import { SocialShare } from '@/components/social-share';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { ArticleCard } from '@/components/article-card';
import type { Metadata, ResolvingMetadata } from 'next'
import { Badge } from '@/components/ui/badge';

type Props = {
  params: { slug: string, category: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
 
  if (!article) {
    return {
        title: 'Article Not Found',
        description: 'The article you are looking for does not exist.',
    }
  }
 
  return {
    title: `${article.title} | Daily Newze`,
    description: article.excerpt,
    openGraph: {
        title: article.title,
        description: article.excerpt,
        images: [PlaceHolderImages.find(p => p.id === article.image)?.imageUrl || ''],
    },
  }
}

export default function ArticlePage({ params }: { params: { slug: string, category: string } }) {
  const article = getArticleBySlug(params.slug);
  const category = getCategoryBySlug(params.category);

  if (!article || !category || article.categorySlug !== category.slug) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === article.image);
  const relatedArticles = getArticlesByCategory(category.slug).filter(a => a.id !== article.id).slice(0, 3);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: category.name, href: `/${category.slug}` },
    { label: article.title, href: `/${category.slug}/${article.slug}` },
  ];
  
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    image: [image?.imageUrl],
    datePublished: article.date,
    dateModified: article.date,
    author: [{
        '@type': 'Person',
        name: article.author,
    }],
    description: article.excerpt,
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-card rounded-xl p-8 shadow-sm">
        <Breadcrumb items={breadcrumbItems} />
        <article>
          <header className="mb-8">
            <Badge variant="secondary" className="mb-4">{category.name}</Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-headline leading-tight">
              {article.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
            </div>
          </header>

          {image && (
            <div className="relative aspect-video rounded-lg overflow-hidden mb-8">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={image.imageHint}
              />
            </div>
          )}

          <div
            className="prose-custom"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <SocialShare title={article.title} />
        </article>
      </div>

        {relatedArticles.length > 0 && (
            <section className="mt-12">
                <h2 className="text-2xl font-bold mb-6 font-headline">Related Articles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {relatedArticles.map((relatedArticle) => (
                        <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                    ))}
                </div>
            </section>
        )}
       <style jsx>{`
          .prose-custom {
            line-height: 1.75;
            color: hsl(var(--foreground) / 0.9);
          }
          .prose-custom :global(h2) {
            font-size: 1.5rem; /* 24px */
            line-height: 2rem; /* 32px */
            font-weight: 700;
            margin-top: 2.5rem;
            margin-bottom: 1.5rem;
          }
          .prose-custom :global(p) {
            margin-bottom: 1.25rem;
          }
          .prose-custom :global(a) {
            color: hsl(var(--primary));
            text-decoration: underline;
            transition: color 0.2s;
          }
          .prose-custom :global(a:hover) {
            color: hsl(var(--primary));
          }
          .prose-custom :global(ol), .prose-custom :global(ul) {
            margin-left: 1.5rem;
            margin-bottom: 1.25rem;
          }
      `}</style>
    </>
  );
}
