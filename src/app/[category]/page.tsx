import { getArticlesByCategory, getCategoryBySlug } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';
import { notFound } from 'next/navigation';
import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: { category: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const category = getCategoryBySlug(params.category);
 
  if (!category) {
    return {
        title: 'Category Not Found',
        description: 'The category you are looking for does not exist.',
    }
  }

  const description = `Browse the latest articles in the ${category.name} category on Daily Newze. Stay updated with our expert insights and trending topics.`;
 
  return {
    title: `${category.name} Articles | Daily Newze`,
    description: description,
    openGraph: {
        title: `${category.name} Articles | Daily Newze`,
        description: description,
        type: 'website',
        url: `https://dailynewze.com/${category.slug}`,
        siteName: 'Daily Newze',
    },
    twitter: {
        card: 'summary',
        title: `${category.name} Articles | Daily Newze`,
        description: description,
    }
  }
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = getCategoryBySlug(params.category);
  const articles = getArticlesByCategory(params.category);

  if (!category) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold font-headline">
        Category: {category.name}
      </h1>
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} clampLines={3} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No articles found in this category yet.</p>
      )}
    </div>
  );
}
