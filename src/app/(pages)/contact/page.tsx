import type { Metadata } from 'next';
import ContactClient from './client';

export const metadata: Metadata = {
  title: 'Contact Us | Daily Newze',
  description: 'Get in touch with Daily Newze. Whether you have a question, suggestion, or feedback, we would love to hear from you. Contact us via email or phone.',
  keywords: 'contact daily newze, daily newze support, daily newze email',
  openGraph: {
    title: 'Contact Us | Daily Newze',
    description: 'Get in touch with Daily Newze. We would love to hear from you.',
    url: 'https://dailynewze.com/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact Us | Daily Newze',
    description: 'Get in touch with Daily Newze. We would love to hear from you.',
  },
};

export default function ContactUs() {
  return <ContactClient />;
}
