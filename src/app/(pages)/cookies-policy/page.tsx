import type { Metadata } from 'next';
import CookiesPolicyClient from './client';

export const metadata: Metadata = {
  title: 'Cookie Policy | Daily Newze',
  description: 'Learn how Daily Newze uses cookies to enhance your experience. This policy explains what cookies are, how we use them (including for Google AdSense), and your choices regarding cookies.',
  openGraph: {
    title: 'Cookie Policy | Daily Newze',
    description: 'Our Cookie Policy explains how we use cookies and similar technologies to recognize you when you visit our website.',
    url: 'https://dailynewze.com/cookies-policy',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Cookie Policy | Daily Newze',
    description: 'Our Cookie Policy explains how we use cookies and similar technologies to recognize you when you visit our website.',
  },
};

export default function CookiesPolicyPage() {
  return <CookiesPolicyClient />;
}
