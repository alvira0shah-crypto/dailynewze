import type { Metadata } from 'next';
import TermsOfServiceClient from './client';

export const metadata: Metadata = {
  title: 'Terms of Service | Daily Newze',
  description: 'Read the Terms of Service for Daily Newze. By accessing or using our website, you agree to be bound by these terms and conditions.',
  openGraph: {
    title: 'Terms of Service | Daily Newze',
    description: 'Read the Terms of Service for Daily Newze.',
    url: 'https://dailynewze.com/terms-of-service',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service | Daily Newze',
    description: 'Read the Terms of Service for Daily Newze.',
  },
};

export default function TermsOfServicePage() {
  return <TermsOfServiceClient />;
}
