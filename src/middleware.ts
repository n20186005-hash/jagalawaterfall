import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { APEX_HOST, CANONICAL_HOST } from './lib/seo';

// Each page already declares its HTTPS language alternatives in metadata.
const intlMiddleware = createMiddleware({ ...routing, alternateLinks: false });

/**
 * HTTPS + canonical host + no trailing slash, enforced with 301 before the
 * next-intl middleware runs. Preview hosts (*.workers.dev, localhost) are
 * left untouched.
 */
export default async function middleware(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const { pathname } = request.nextUrl;

  const needsHostRedirect = host === APEX_HOST ||
    (host === CANONICAL_HOST && request.nextUrl.protocol === 'http:');
  const needsSlashRedirect = pathname.length > 1 && pathname.endsWith('/');

  if (needsHostRedirect || needsSlashRedirect) {
    const url = new URL(request.url);
    if (needsHostRedirect) {
      url.host = CANONICAL_HOST;
      url.protocol = 'https';
      url.port = '';
    }
    if (needsSlashRedirect) {
      url.pathname = pathname.replace(/\/+$/, '');
    }
    return NextResponse.redirect(url, 301);
  }

  return intlMiddleware(request);
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
