import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { createMiddlewareClient } from '@/lib/supabase/middleware';
import { locales, defaultLocale } from '@/i18n';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
});

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ─── Admin routes: protect with auth ───
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const { supabase, response } = createMiddlewareClient(request);
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      const loginUrl = new URL('/admin/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    return response;
  }

  // ─── Admin login: refresh session ───
  if (pathname.startsWith('/admin/login')) {
    const { supabase, response } = createMiddlewareClient(request);
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      const adminUrl = new URL('/admin', request.url);
      return NextResponse.redirect(adminUrl);
    }

    return response;
  }

  // ─── Public routes: handle i18n ───
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Match all pathnames except static files and API routes
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
