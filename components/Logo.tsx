'use client';

import { BRAND, SITE_NAME } from '@/lib/brand';
import { WORDMARKS } from '@/lib/wordmarks';
import { cn } from '@/lib/utils';

export function StarLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <img
      src={BRAND.svgUrl}
      alt={BRAND.alt}
      width={size}
      height={size}
      className={cn('drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]', className)}
      loading="eager"
    />
  );
}

export function Wordmark({ language = 'en', className = '' }: { language?: string; className?: string }) {
  const text = (WORDMARKS as Record<string, string>)[language] || (WORDMARKS as Record<string, string>).en;
  return <span className={cn('font-display font-bold tracking-tight', className)}>{text}</span>;
}

export function SiteName({ className = '' }: { className?: string }) {
  return <span className={cn('font-display font-bold tracking-tight', className)}>{SITE_NAME}</span>;
}
