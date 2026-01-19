import type { Metadata } from 'next';
import DisclaimerClient from './client';

export const metadata: Metadata = {
  title: 'Disclaimer | Daily Newze',
  description: 'The information provided on Daily Newze is for general informational and educational purposes only. We make no warranties about the completeness or accuracy of this information.',
  openGraph: {
    title: 'Disclaimer | Daily Newze',
    description: 'Read the website disclaimer for Daily Newze.',
    url: 'https://dailynewze.com/disclaimer',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Disclaimer | Daily Newze',
    description: 'Read the website disclaimer for Daily Newze.',
  },
};

export default function DisclaimerPage() {
  return <DisclaimerClient />;
}
