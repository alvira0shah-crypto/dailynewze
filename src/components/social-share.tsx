'use client';

import {
  Facebook,
  Instagram,
  Linkedin,
  Share,
  Share2,
  Twitter,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DribbbleIcon, PinterestIcon } from './icons';

export function SocialShare({ title }: { title: string }) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(title);

  const socialLinks = [
    {
      name: 'Facebook',
      icon: <Facebook className="w-5 h-5" />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: 'Twitter',
      icon: <Twitter className="w-5 h-5" />,
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-5 h-5" />,
      url: `https://www.instagram.com/`, // Instagram does not have a direct share URL
    },
    {
      name: 'Dribbble',
      icon: <DribbbleIcon className="w-5 h-5" />,
      url: `https://dribbble.com/`,
    },
    {
      name: 'Pinterest',
      icon: <PinterestIcon className="w-5 h-5" />,
      url: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=&description=${encodedTitle}`,
    },
  ];

  if (!currentUrl) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[#20204a] p-2">
      <button
        aria-label="Share"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#20204a] transition-transform hover:scale-110"
      >
        <Share2 className="h-5 w-5" />
      </button>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${social.name}`}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#30305c] text-white transition-transform hover:scale-110 hover:bg-white hover:text-[#20204a]"
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}
