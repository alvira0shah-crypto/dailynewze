import RSS from 'rss';
import { getArticles } from '@/lib/data';

export async function GET() {
    const articles = getArticles();
    const siteUrl = 'https://www.dailynewze.com';

    const feed = new RSS({
        title: 'Daily Newze',
        description: 'Your daily source for the latest insights on Technology, Health, Apps, and more.',
        site_url: siteUrl,
        feed_url: `${siteUrl}/feed.xml`,
        copyright: `${new Date().getFullYear()} Daily Newze`,
        language: 'en',
        pubDate: new Date(),
    });

    articles.forEach((article) => {
        feed.item({
            title: article.title,
            description: article.excerpt,
            url: `${siteUrl}/${article.categorySlug}/${article.slug}`,
            guid: `${siteUrl}/${article.categorySlug}/${article.slug}`,
            date: new Date(article.date),
            author: article.author,
            categories: [article.categorySlug],
        });
    });

    return new Response(feed.xml({ indent: true }), {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 's-maxage=3600, stale-while-revalidate',
        },
    });
}
