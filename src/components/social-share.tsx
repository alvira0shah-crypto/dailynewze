'use client';

import { Twitter, Facebook, Linkedin } from 'lucide-react';
import { useEffect, useState } from 'react';

export function SocialShare({ title }: { title: string }) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
  };

  if (!currentUrl) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-semibold">Share:</span>
      <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1DA1F2] text-white transition-transform hover:scale-110">
        <Twitter className="h-4 w-4" />
      </a>
      <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1877F2] text-white transition-transform hover:scale-110">
        <Facebook className="h-4 w-4" />
      </a>
      <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#0A66C2] text-white transition-transform hover:scale-110">
        <Linkedin className="h-4 w-4" />
      </a>
    </div>
  );
}
