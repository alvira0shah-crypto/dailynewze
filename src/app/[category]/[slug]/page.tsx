import { getArticleBySlug, getArticlesByCategory, getCategoryBySlug } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User, Clock } from 'lucide-react';
import { SocialShare } from '@/components/social-share';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { ArticleCard } from '@/components/article-card';
import type { Metadata, ResolvingMetadata } from 'next'
import { Badge } from '@/components/ui/badge';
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

  const readingTime = Math.ceil(article.content.split(/\s+/).length / 200);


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
            <Badge variant="default" className="mb-4 uppercase tracking-wider font-semibold">{category.name}</Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-headline leading-tight text-slate-800">
              {article.title}
            </h1>
            <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-primary" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-primary" />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>{readingTime} min read</span>
              </div>
            </div>
          </header>

          {image && (
            <div className="relative aspect-video rounded-lg overflow-hidden mb-8 shadow-lg">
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
                       prose-p:leading-relaxed prose-p:mb-6 prose-p:text-slate-600
                       prose-headings:font-bold prose-headings:font-headline prose-headings:mt-12 prose-headings:mb-4 prose-headings:text-slate-800
                       prose-h2:text-3xl prose-h2:border-b prose-h2:pb-3
                       prose-h3:text-2xl 
                       prose-a:text-primary hover:prose-a:underline hover:prose-a:text-blue-700
                       prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2 marker:text-primary
                       prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-2 marker:text-primary marker:font-bold
                       prose-li:mb-2 prose-li:text-slate-600
                       prose-strong:font-semibold prose-strong:text-slate-700
                       prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-muted-foreground prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:bg-slate-50 prose-blockquote:rounded-r-lg prose-blockquote:py-4"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          
          <Separator className="my-8" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
             <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium self-center">Tags:</span>
                <Badge variant="secondary">Heart</Badge>
                <Badge variant="secondary">Health</Badge>
                <Badge variant="secondary">Anatomy</Badge>
            </div>
            <SocialShare title={article.title} />
          </div>

        </article>
      </div>

        {relatedArticles.length > 0 && (
            <section className="mt-16">
                <h2 className="text-3xl font-bold mb-8 font-headline text-center">Related Articles</h2>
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
