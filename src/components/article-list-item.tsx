import type { Article } from '@/types';
import Link from 'next/link';

function formatReadTime(content: string) {
  const minutes = Math.ceil(content.split(/\s+/).length / 200);
  return `${minutes} Mins Read`;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).replace(/ /g, ' ');
}

export function ArticleListItem({ article }: { article: Article }) {
  const readingTime = formatReadTime(article.content);
  const formattedDate = formatDate(article.date);

  return (
    <div className="border-b border-border/50 pb-8 last:border-b-0 last:pb-0">
        <Link href={`/${article.categorySlug}/${article.slug}`} className="group block">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
                <div className="col-span-1 text-xs text-muted-foreground">
                    <p>{readingTime}</p>
                    <p>{formattedDate}</p>
                </div>
                <div className="col-span-2">
                    <h3 className="text-xl font-semibold text-primary mb-2 group-hover:underline">{article.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{article.excerpt}</p>
                </div>
                <div className="col-span-1 text-right">
                    <span className="text-primary font-semibold group-hover:underline">
                        Learn More
                    </span>
                </div>
            </div>
        </Link>
    </div>
  );
}
