export type BrandAsset = {
  // Primary logo - SVG preferred for scalability
  svgUrl: string;
  // PNG fallback for clients that don't support SVG
  pngUrl: string | null;
  // Favicon
  faviconUrl: string;
  // Open Graph / social sharing image
  ogImageUrl: string;
  // Apple touch icon
  appleTouchIconUrl: string;
  // Logo alt text
  alt: string;
  // Logo dimensions for proper aspect ratio preservation
  width: number;
  height: number;
};

export const BRAND: BrandAsset = {
  svgUrl: '/logo.svg',
  pngUrl: null,
  faviconUrl: '/favicon.ico',
  ogImageUrl: '/og-image.jpg',
  appleTouchIconUrl: '/apple-touch-icon.png',
  alt: 'Star Hindis Logo',
  width: 200,
  height: 200,
};

export const BRAND_COLORS = {
  brand: '#a855f7',
  brandLight: '#e9d5ff',
  brandDark: '#7e22ce',
  gold: '#f59e0b',
  goldLight: '#fef3c7',
} as const;

export const SITE_NAME = 'Star Hindis';
export const SITE_TAGLINE = 'Where Every Indian Becomes a Digital Star.';
export const SITE_URL = 'https://www.starhindis.com';
export const FOUNDER_NAME = 'Mohammad Ishaq';
export const FOUNDER_HANDLE = '@StarIshaaq';
export const FOUNDER_URL = 'https://www.ishaaq.in';
