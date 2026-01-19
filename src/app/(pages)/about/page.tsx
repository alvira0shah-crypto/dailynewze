import type { Metadata } from 'next';
import AboutClient from './client';

export const metadata: Metadata = {
  title: 'About Us | Daily Newze',
  description: 'Learn about Daily Newze, our mission to provide trending articles, helpful blog content, and practical social media growth tips. Owned and operated by YT Teacher.',
  keywords: 'about daily newze, yt teacher, social media tips, trending articles',
  openGraph: {
    title: 'About Us | Daily Newze',
    description: 'Learn about Daily Newze, our mission to provide trending articles, and our approach to content.',
    url: 'https://dailynewze.com/about',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'About Us | Daily Newze',
    description: 'Learn about Daily Newze, our mission to provide trending articles, and our approach to content.',
  },
};

export default function AboutUs() {
  return <AboutClient />;
}
