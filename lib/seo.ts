import { Metadata } from 'next';
import { LANGUAGES, getLanguageBySubdomain, getLanguageDomain, getMainDomain } from '@/lib/languages';

export const SITE = {
  name: 'Star Hindis',
  tagline: 'Where Every Indian Becomes a Digital Star.',
  taglineHi: 'जहां हर हिंदुस्तानी डिजिटल स्टार बंटा है।',
  description:
    "India's largest multilingual digital media & monetization ecosystem — 31 channels · 24 languages · Academy · Creator Network · Brand Portal · Sponsorships · Revenue Systems — sab ek jagah.",
  url: 'https://www.starhindis.com',
  ogImage: '/og-image.jpg',
  founder: {
    name: 'Mohammad Ishaq',
    handle: '@StarIshaaq',
    bio: 'The visionary behind Star Hindis.',
  },
  channelsCount: 31,
  languagesCount: 24,
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/channels', label: '31 Channels' },
  { href: '/academy', label: 'Academy' },
  { href: '/creator', label: 'Join as Creator' },
  { href: '/brands', label: 'Brand Portal' },
  { href: '/plans', label: 'Plans' },
  { href: '/founder', label: 'Founder' },
  { href: '/sacred', label: 'Sacred Channel' },
] as const;

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/StarHindis', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/StarHindis', icon: 'facebook' },
  { label: 'YouTube', href: 'https://www.youtube.com/@StarHindis', icon: 'youtube' },
  { label: 'WhatsApp', href: 'https://whatsapp.com/channel/0029VbB4Rv1It5rwuKwvst1o', icon: 'message-circle' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/starhindis/', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com/@StarHindis', icon: 'external-link' },
  { label: 'Telegram', href: 'https://t.me/starhindis', icon: 'send' },
  { label: 'Email', href: 'mailto:starhindis@outlook.com', icon: 'mail' },
  { label: 'Website', href: 'https://www.starhindis.com', icon: 'globe' },
  { label: 'IMO', href: 'https://s.channelcom.tech/1BThx6?from=copy_link', icon: 'file-text' },
  { label: 'Linktree', href: 'https://linktr.ee/starhindis', icon: 'link' },
  { label: 'Arattai', href: 'https://aratt.ai/@starhindis', icon: 'external-link' },
] as const;

export function baseMetadata(title?: string, desc?: string): Metadata {
  return {
    title: title ? `${title} | Star Hindis` : SITE.name,
    description: desc || SITE.description,
    metadataBase: new URL(SITE.url),
    openGraph: {
      title: title ? `${title} | Star Hindis` : SITE.name,
      description: desc || SITE.description,
      type: 'website',
      url: SITE.url,
      siteName: SITE.name,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
      locale: 'en_IN',
      alternateLocale: ['hi_IN', 'ur_PK'],
    },
    twitter: {
      card: 'summary_large_image',
      title: title ? `${title} | Star Hindis` : SITE.name,
      description: desc || SITE.description,
      images: [SITE.ogImage],
    },
    robots: 'index, follow',
    authors: [{ name: SITE.founder.name }],
  };
}

export function languageMetadata(langCode: string): Metadata | null {
  const lang = LANGUAGES.find((l) => l.languageCode === langCode);
  if (!lang) return null;

  const canonicalUrl = getLanguageDomain(lang.subdomain);
  const alternates = LANGUAGES.filter((l) => l.enabled && l.subdomain !== lang.subdomain).map((l) => ({
    lang: l.languageCode === 'en' ? 'en-US' : l.languageCode,
    url: getLanguageDomain(l.subdomain),
  }));

  return {
    ...baseMetadata(lang.seoTitle, lang.seoDescription),
    metadataBase: new URL(canonicalUrl),
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(alternates.map((a) => [a.lang, a.url])),
    },
    openGraph: {
      title: lang.seoTitle,
      description: lang.seoDescription,
      type: 'website',
      url: canonicalUrl,
      siteName: SITE.name,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: lang.nativeStarHindisName }],
      locale: lang.languageCode === 'en' ? 'en_IN' : `${lang.languageCode}_IN`,
    },
    twitter: {
      card: 'summary_large_image',
      title: lang.seoTitle,
      description: lang.seoDescription,
      images: [SITE.ogImage],
    },
    robots: 'index, follow',
    authors: [{ name: SITE.founder.name }],
    other: {
      'og:locale': lang.languageCode === 'en' ? 'en_IN' : `${lang.languageCode}_IN`,
    },
  };
}

