
import { getArticleBySlug, getArticlesByCategory, getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User, Clock, Tag, Share2 } from 'lucide-react';
import { SocialShare } from '@/components/social-share';
import { ArticleCard } from '@/components/article-card';
import type { Metadata, ResolvingMetadata } from 'next'
import { Badge } from '@/components/ui/badge';
import { AdSense } from '@/components/adsense';
import { DownloadButton } from '@/components/download-button';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { ArticleFeedback } from '@/components/article-feedback';
import { Separator } from '@/components/ui/separator';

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

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: category.name, href: `/${category.slug}` },
    { label: article.title, href: `/${category.slug}/${article.slug}` }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumb items={breadcrumbItems} />
      <article>
        <header className="mb-8">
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
        
        <AdSense adSlot="1234567890" />

        {image && (
          <div className="w-full aspect-video relative my-8 rounded-xl overflow-hidden">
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
          className="prose prose-lg max-w-none 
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

        <DownloadButton redirectUrl="https://google.com" />
        
        <AdSense adSlot="1234567890" />
        
        <ArticleFeedback />

        <footer className="mt-12 pt-8 border-t">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Tag className="h-4 w-4" />
                        Tags
                    </h4>
                    <div className="flex flex-wrap items-center gap-3">
                        <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">Heart</Badge>
                        <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">Health</Badge>
                        <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">Anatomy</Badge>
                    </div>
                </div>
                 <div className="w-full md:w-auto">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Share2 className="h-4 w-4" />
                        Share Article
                    </h4>
                    <SocialShare title={article.title} />
                </div>
            </div>
        </footer>
      </article>

      {relatedArticles.length > 0 && (
          <section className="mt-16" aria-labelledby="related-articles-heading">
              <h2 id="related-articles-heading" className="text-3xl font-bold mb-8 text-center">Related Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                  {relatedArticles.map((relatedArticle) => (
                      <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                  ))}
              </div>
          </section>
      )}
    </>
  );
}
