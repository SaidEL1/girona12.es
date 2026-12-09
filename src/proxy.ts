import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocaleCode } from "@/lib/i18n";
import { supportedLocales } from "@/data/i18n";
import {
  isSiteLockActive,
  isSiteLockPublicPath,
  localeFromPathname,
  siteLockNoticePath,
} from "@/lib/site-lock";

/**
 * Locale routing proxy (Next.js 16 — formerly middleware).
 * - `/` → cookie locale or Spanish default
 * - Paths without a locale prefix get one prepended
 * - When site lock is active, non-menu routes rewrite to the multilingual
 *   access-restricted notice (menu-original + menu assets stay public)
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = supportedLocales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  // Resolve locale early for lock rewrite targets.
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const inferredLocale =
    (pathnameHasLocale && localeFromPathname(pathname)) ||
    (cookieLocale && isLocaleCode(cookieLocale) ? cookieLocale : DEFAULT_LOCALE);

  if (isSiteLockActive() && !isSiteLockPublicPath(pathname)) {
    // Temporary redirect so the address bar shows the notice route.
    // Menu-original and static menu assets never enter this branch.
    const notice = siteLockNoticePath(inferredLocale);
    if (pathname !== notice) {
      const url = request.nextUrl.clone();
      url.pathname = notice;
      return NextResponse.redirect(url);
    }
  }

  if (pathnameHasLocale) {
    const current = pathname.split("/")[1];
    if (current && isLocaleCode(current)) {
      const response = NextResponse.next();
      response.cookies.set(LOCALE_COOKIE, current, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
      return response;
    }
    return NextResponse.next();
  }

  const locale =
    cookieLocale && isLocaleCode(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname =
    pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  const response = NextResponse.redirect(url);
  if (!cookieLocale) {
    response.cookies.set(LOCALE_COOKIE, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all pathnames except:
     * - next internals, static files, images, favicon
     * Static /menu/pages/*.webp and /menu/qr/* remain public via extension skip.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
