import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getLanguageBySubdomain } from '@/lib/languages';

const MAIN_DOMAIN = 'starhindis.com';
const MAIN_SUBDOMAIN = 'www';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const hostname = host.split(':')[0]; // Remove port if present

  // Extract subdomain from host
  // Examples:
  //   te.starhindis.com -> subdomain: 'te'
  //   ur.starhindis.com -> subdomain: 'ur'
  //   www.starhindis.com -> subdomain: 'www'
  //   starhindis.com -> subdomain: undefined (apex domain, treat as www)
  const parts = hostname.split('.');

  // Handle: subdomain.starhindis.com
  if (parts.length === 4 && parts[2] === 'starhindis' && parts[3] === 'com') {
    const subdomain = parts[0];
    const lang = getLanguageBySubdomain(subdomain);

    if (lang && lang.enabled) {
      // Rewrite to language-specific route
      const url = request.nextUrl.clone();
      url.pathname = `/${lang.languageCode}${url.pathname}`;
      url.search = url.search.toString();
      return NextResponse.rewrite(url);
    }

    // If subdomain doesn't match a known language, redirect to main site
    if (subdomain !== MAIN_SUBDOMAIN) {
      return NextResponse.redirect(`https://www.starhindis.com${request.nextUrl.pathname}`);
    }
  }

  // Handle: starhindis.com (apex, no www) -> redirect to www
  if (parts.length === 2 && parts[0] === 'starhindis' && parts[1] === 'com') {
    return NextResponse.redirect(`https://www.starhindis.com${request.nextUrl.pathname}`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - logo.svg, og-image.jpg, apple-touch-icon.png (brand assets)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|logo.svg|og-image.jpg|apple-touch-icon.png).*)',
  ],
};
