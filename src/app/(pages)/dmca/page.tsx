import type { Metadata } from 'next';
import DMCAClient from './client';

export const metadata: Metadata = {
  title: 'DMCA Policy | Daily Newze',
  description: 'Daily Newze DMCA Policy for handling copyright infringement claims. Learn how to submit a takedown notice for content on dailynewze.com.',
  openGraph: {
    title: 'DMCA Policy | Daily Newze',
    description: 'DMCA Policy for dailynewze.com. We respect intellectual property rights and are committed to addressing infringement claims.',
    url: 'https://dailynewze.com/dmca',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'DMCA Policy | Daily Newze',
    description: 'DMCA Policy for dailynewze.com. We respect intellectual property rights and are committed to addressing infringement claims.',
  },
};

export default function DMCAPage() {
  return <DMCAClient />;
}
