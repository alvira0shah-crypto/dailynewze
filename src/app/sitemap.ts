import { MetadataRoute } from 'next'
import { getArticles, getCategories } from '@/lib/data';

const URL = 'https://www.dailynewze.com';

export default function sitemap(): MetadataRoute.Sitemap {
    const articles = getArticles();
    const categories = getCategories();

    const articleRoutes = articles.map(article => ({
        url: `${URL}/${article.categorySlug}/${article.slug}`,
        lastModified: new Date(article.date).toISOString(),
        changeFrequency: 'weekly' as 'weekly',
        priority: 0.8,
    }));

    const categoryRoutes = categories.map(category => ({
        url: `${URL}/${category.slug}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly' as 'weekly',
        priority: 0.7,
    }));

    const staticRoutes = [
        {
            url: URL,
            lastModified: new Date().toISOString(),
            changeFrequency: 'daily' as 'daily',
            priority: 1,
        },
        {
            url: `${URL}/about`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'monthly' as 'monthly',
            priority: 0.5,
        },
        {
            url: `${URL}/contact`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'monthly' as 'monthly',
            priority: 0.5,
        },
        {
            url: `${URL}/privacy-policy`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'yearly' as 'yearly',
            priority: 0.3,
        },
        {
            url: `${URL}/terms-of-service`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'yearly' as 'yearly',
            priority: 0.3,
        },
        {
            url: `${URL}/disclaimer`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'yearly' as 'yearly',
            priority: 0.3,
        },
        {
            url: `${URL}/dmca`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'yearly' as 'yearly',
            priority: 0.3,
        },
        {
            url: `${URL}/cookies-policy`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'yearly' as 'yearly',
            priority: 0.3,
        },
        {
            url: `${URL}/legal/privacy-hub`,
            lastModified: new Date().toISOString(),
            changeFrequency: 'monthly' as 'monthly',
            priority: 0.6,
        },
    ]

    return [
        ...staticRoutes,
        ...categoryRoutes,
        ...articleRoutes,
    ]
}
