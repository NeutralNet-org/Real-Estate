import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const pathname = url.pathname;
  const host = req.headers.get('host') || '';
  const cleanHost = host.split(':')[0];

  // Exclude Next.js internals, API routes, sitemap/robots/llms, and static files
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/llms.txt' ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Allow direct /tenant/[slug] paths without rewriting
  if (pathname.startsWith('/tenant/')) {
    return NextResponse.next();
  }

  const baseDomain = process.env.BASE_DOMAIN || 'hybo-realestate.com';
  const isPlatformHost =
    cleanHost === 'localhost' ||
    cleanHost === '127.0.0.1' ||
    cleanHost === baseDomain ||
    cleanHost.endsWith('.onrender.com');

  // Keep root "/" as the multi-country platform showcase on shared platform hosts
  if (isPlatformHost && pathname === '/') {
    return NextResponse.next();
  }

  let tenantSlug = 'demo';

  if (cleanHost.endsWith(`.${baseDomain}`) && !cleanHost.endsWith('.onrender.com')) {
    tenantSlug = cleanHost.replace(`.${baseDomain}`, '');
  } else if (cleanHost.endsWith('.localhost')) {
    tenantSlug = cleanHost.replace('.localhost', '');
  } else if (cleanHost === 'luxeestates.com' || cleanHost === 'www.luxeestates.com') {
    tenantSlug = 'luxe';
  } else if (cleanHost === 'verdehomes.com' || cleanHost === 'www.verdehomes.com') {
    tenantSlug = 'verde';
  }

  url.pathname = `/tenant/${tenantSlug}${pathname}`;
  const response = NextResponse.rewrite(url);
  response.headers.set('x-resolved-tenant-slug', tenantSlug);
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next|_static|_vercel|sitemap\\.xml|robots\\.txt|llms\\.txt|[\\w-]+\\.\\w+).*)',
  ],
};
