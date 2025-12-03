'use client';

import {
  Facebook,
  Twitter,
  Copy,
  Check,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';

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
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
    },
  ];

  if (!currentUrl) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-primary p-2">
      <Button
        onClick={handleCopy}
        aria-label="Copy link"
        variant="ghost"
        size="icon"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground text-primary transition-all duration-200 hover:scale-110 hover:bg-primary-foreground"
      >
        {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
      </Button>
      <div className="flex items-center gap-x-2">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${social.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-transform hover:scale-110 hover:bg-primary-foreground hover:text-primary"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
