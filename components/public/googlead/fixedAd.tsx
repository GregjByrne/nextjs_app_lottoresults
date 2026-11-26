'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdBannerProps = {
  adSlot: string;
  adFormat?: string;
  dataFullWidthResponsive: boolean;
};

const emptySubscribe = () => () => {};

export default function AdBanner({ adSlot, adFormat = 'auto', dataFullWidthResponsive }: AdBannerProps) {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!isClient) return;
    const el = insRef.current;
    if (!el || pushed.current) return;

    const tryPush = () => {
      if (pushed.current) return true;
      // already filled (e.g. after a hot reload): nothing to do
      if (el.getAttribute('data-adsbygoogle-status')) {
        pushed.current = true;
        return true;
      }
      if (el.offsetWidth === 0) return false; // slot not visible / no width yet
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      } catch {
        // ad blockers can make this throw; nothing useful to do
      }
      return true;
    };

    if (tryPush()) return;

    // push later, as soon as the slot gets a width (resize, tab shown, etc.)
    const ro = new ResizeObserver(() => {
      if (tryPush()) ro.disconnect();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [isClient]);

   return (
    <div
      className="relative mx-auto my-5 w-full max-w-4xl"
      style={{ overflow: 'hidden', minWidth: '250px', minHeight: '100px' }}
    >
      {isClient && (
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client={`ca-${process.env.NEXT_PUBLIC_ADSENSE_PUB_ID}`}
          data-ad-slot={adSlot}
          data-ad-format={adFormat}
          data-full-width-responsive={dataFullWidthResponsive.toString()}
        />
      )}
    </div>
  );
}