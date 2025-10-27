import { getArticleBySlug, getArticlesByCategory, getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User, Clock } from 'lucide-react';
import { SocialShare } from '@/components/social-share';
import { ArticleCard } from '@/components/article-card';
import type { Metadata, ResolvingMetadata } from 'next'
import { Badge } from '@/components/ui/badge';
import { AdSense } from '@/components/adsense';
import { DownloadButton } from '@/components/download-button';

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
 
  const image = PlaceHolderImages.find(p => p.id === article.image)?.imageUrl || '';

  return {
    title: `${article.title} | Daily Newze`,
    description: article.excerpt,
    openGraph: {
        title: article.title,
        description: article.excerpt,
        images: [image],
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
  const relatedArticles = getArticlesByCategory(category.slug).filter(a => a.id !== article.id).slice(0, 2);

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

  const readingTime = Math.ceil(article.content.split(/\s+/).length / 200);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-card rounded-xl shadow-sm overflow-hidden">
        <article>
          <header className="p-6 sm:p-8 md:p-10 border-b">
             {category && (
              <span className="inline-block bg-primary text-primary-foreground py-1.5 px-4 rounded-md text-sm font-bold mb-4 uppercase tracking-wider">{category.name}</span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground leading-tight">
              {article.title}
            </h1>
            <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>{readingTime} min read</span>
              </div>
            </div>
          </header>
          
          <div className="p-6 sm:p-8 md:p-10">
            <AdSense adSlot="1234567890" />
          </div>

          {image && (
            <div className="w-full aspect-video relative mb-8">
              <Image
                src={image.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                priority
                data-ai-hint={image.imageHint}
              />
            </div>
          )}

          <div
            className="prose prose-lg max-w-none p-6 sm:p-8 md:p-10
                       prose-p:leading-relaxed 
                       prose-headings:font-bold
                       prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b
                       prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                       prose-a:text-primary hover:prose-a:underline
                       prose-ul:list-disc prose-ul:pl-6 prose-li:marker:text-primary
                       prose-ol:list-decimal prose-ol:pl-6 prose-li:marker:text-primary
                       prose-li:my-2
                       prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-6 prose-blockquote:italic"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="p-6 sm:p-8 md:p-10">
             <DownloadButton redirectUrl="https://google.com" />
          </div>

          <div className="p-6 sm:p-8 md:p-10">
            <AdSense adSlot="1234567890" />
          </div>
          
          <footer className="px-6 sm:px-8 md:p-10 py-6 border-t bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
             <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold self-center mr-2">Tags:</span>
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs">Heart</Badge>
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs">Health</Badge>
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs">Anatomy</Badge>
            </div>
            <SocialShare title={article.title} />
          </footer>

        </article>
      </div>

        {relatedArticles.length > 0 && (
            <section className="mt-16">
                <h2 className="text-3xl font-bold mb-8 text-center">Related Articles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {relatedArticles.map((relatedArticle) => (
                        <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                    ))}
                </div>
            </section>
        )}
    </>
  );
}
