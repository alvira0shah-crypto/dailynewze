'use client';

import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Copy,
  Check,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DribbbleIcon, PinterestIcon } from './icons';
import { useToast } from '@/hooks/use-toast';

export function SocialShare({ title }: { title: string }) {
  const [currentUrl, setCurrentUrl] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const handleCopy = async () => {
    if (isCopied) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setIsCopied(true);
      toast({
        title: "Link Copied!",
        description: "The article link has been copied to your clipboard.",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy the link. Please try again.",
      });
    }
  };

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
        onClick={handleCopy}
        aria-label="Copy link"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#20204a] transition-all duration-200 hover:scale-110"
      >
        {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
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
