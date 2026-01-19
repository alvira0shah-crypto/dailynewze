import type { Metadata } from 'next';
import PrivacyPolicyClient from './client';

export const metadata: Metadata = {
  title: 'Privacy Policy | Daily Newze',
  description: 'Privacy Policy of Daily Newze (https://dailynewze.com). Learn how we handle ads, Google services, and basic technical access while you read our daily trending articles and social media growth tips.',
  keywords: 'Daily Newze privacy policy, Daily Newze data, Google AdSense privacy, Google Analytics, social media tips blog',
  openGraph: {
    title: 'Privacy Policy | Daily Newze',
    description: 'Read how Daily Newze uses Google AdSense, Google Analytics, and Google Search Console while keeping tracking limited and transparent.',
    url: 'https://dailynewze.com/privacy-policy',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | Daily Newze',
    description: 'Read how Daily Newze uses Google AdSense, Google Analytics, and Google Search Console.',
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
