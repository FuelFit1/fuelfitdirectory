'use client';

import { useEffect, useRef } from 'react';

interface AdContainerProps {
  slot: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'vertical' | 'horizontal';
  className?: string;
  style?: React.CSSProperties;
}

/**
 * AdContainer Component
 * CLS-optimized Google AdSense container
 * Fixed heights prevent layout shifts
 */
export function AdContainer({
  slot,
  format = 'auto',
  className = '',
  style = {},
}: AdContainerProps) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      // @ts-ignore - AdSense global
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  // Default heights to prevent CLS
  const defaultStyles: React.CSSProperties = {
    minHeight: format === 'horizontal' ? '90px' : format === 'vertical' ? '600px' : '250px',
    display: 'block',
    ...style,
  };

  return (
    <div
      ref={adRef}
      className={`ad-container glass rounded-lg overflow-hidden ${className}`}
      style={defaultStyles}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', height: '100%' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
