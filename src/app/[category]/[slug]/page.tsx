
import { getArticleBySlug, getArticlesByCategory, getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User, Clock, Tag, Share2 } from 'lucide-react';
import { SocialShare } from '@/components/social-share';
import { ArticleCard } from '@/components/article-card';
import type { Metadata, ResolvingMetadata } from 'next'
import { AdSense } from '@/components/adsense';
import { DownloadButton } from '@/components/download-button';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { ArticleFeedback } from '@/components/article-feedback';
import { TagsCarousel } from '@/components/ui/tags-carousel';
import { Card, CardContent } from '@/components/ui/card';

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
  const siteName = 'Daily Newze';
  const url = `https://dailynewze.com/${article.categorySlug}/${article.slug}`;

  return {
    title: `${article.title} | Daily Newze`,
    description: article.excerpt,
    alternates: {
        canonical: url,
    },
    openGraph: {
        title: article.title,
        description: article.excerpt,
        url: url,
        siteName: siteName,
        images: [
            {
                url: image,
                width: 1200,
                height: 630,
                alt: article.title,
            }
        ],
        locale: 'en_US',
        type: 'article',
        publishedTime: article.date,
        authors: [article.author],
    },
    twitter: {
        card: 'summary_large_image',
        title: article.title,
        description: article.excerpt,
        images: [image],
        creator: '@YourTwitterHandle', // Replace with your actual Twitter handle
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

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: category.name, href: `/${category.slug}` },
    { label: article.title, href: `/${category.slug}/${article.slug}` }
  ];

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://dailynewze.com/${category.slug}/${article.slug}`,
    },
    headline: article.title,
    image: [image?.imageUrl],
    datePublished: article.date,
    dateModified: article.date,
    author: {
        '@type': 'Person',
        name: article.author,
    },
    publisher: {
        '@type': 'Organization',
        name: 'Daily Newze',
        logo: {
            '@type': 'ImageObject',
            url: 'https://dailynewze.com/logo.png', // Replace with your actual logo URL
        },
    },
    description: article.excerpt,
  };

  const jsonLdBreadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `https://dailynewze.com${item.href}`,
    })),
  };

  const readingTime = Math.ceil(article.content.split(/\s+/).length / 200);

  const tags = ["Heart", "Health", "Anatomy", "Medical", "Biology", "Science"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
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

        <footer className="mt-12">
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="w-full md:w-1/2 space-y-4">
                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <Tag className="h-4 w-4" />
                                Tags
                            </h4>
                            <TagsCarousel tags={tags} />
                        </div>
                        <div className="w-full md:w-1/2 space-y-4 flex flex-col items-center">
                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <Share2 className="h-4 w-4" />
                                Share This Article
                            </h4>
                            <SocialShare title={article.title} />
                        </div>
                    </div>
                </CardContent>
            </Card>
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
