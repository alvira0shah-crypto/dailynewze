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
      <div className="bg-card rounded-xl p-4 sm:p-8 shadow-sm">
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
                       prose-p:leading-relaxed prose-p:mb-6
                       prose-headings:font-bold prose-headings:font-headline prose-headings:mt-10 prose-headings:mb-4
                       prose-h2:text-3xl prose-h2:border-b prose-h2:pb-3
                       prose-h3:text-2xl 
                       prose-a:text-primary hover:prose-a:underline
                       prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2
                       prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-2
                       prose-li:mb-2
                       prose-strong:font-semibold
                       prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground"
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
    </>
  );
}
