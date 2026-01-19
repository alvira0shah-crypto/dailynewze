'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle: any;
  }
}

interface AdSenseProps {
  adSlot: string;
  adFormat?: string;
  adLayout?: string;
  isAdTest?: boolean;
}

export function AdSense({
  adSlot,
  adFormat = 'auto',
  adLayout,
  isAdTest = false,
  fullWidthResponsive = false,
}: AdSenseProps & { fullWidthResponsive?: boolean }) {
  const adRef = useRef<HTMLModElement>(null);
  const isPushed = useRef(false);

  useEffect(() => {
    // strict mode guard: if already pushed in this instance, ignore
    if (isPushed.current) return;

    // safety guard: if DOM element already populated (hydration/fast-refresh)
    if (adRef.current && (adRef.current.innerHTML || adRef.current.getAttribute('data-ad-status'))) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      isPushed.current = true;
    } catch (err) { }
  }, []); // Run once on mount

  return (
    <div className="my-8 text-center min-h-[250px] bg-gray-100/50 flex items-center justify-center overflow-hidden">
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-4216297294055065"}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
        {...(adLayout ? { 'data-ad-layout': adLayout } : {})}
        {...(isAdTest ? { 'data-adtest': 'on' } : {})}
      ></ins>
    </div>
  );
}

import Script from 'next/script';

export function AdSenseScript() {
  return (
    <Script
      id="adsense-script"
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4216297294055065"
      crossOrigin="anonymous"
      strategy="lazyOnload"
    />
  );
}
