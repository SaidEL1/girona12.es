import type { LocaleCode } from "@/types";
import { DEFAULT_LOCALE, isLocaleCode } from "@/lib/i18n";

/**
 * Temporary site lock until project payment/release (GE-30).
 *
 * Public (no gate): localized `/menu-original` + static `/menu/pages/*` and `/menu/qr/*`.
 * Everything else rewrites to `/{locale}/acceso-restringido`.
 *
 * Control:
 * - Active in production by default (NODE_ENV=production) unless SITE_LOCK_ENABLED=false
 * - Or force on in any env with SITE_LOCK_ENABLED=true
 * - Do NOT use Netlify site-wide password (would block the printed QR menu)
 */

const LOCALE = "(?:es|en|ar)";
export const SITE_LOCK_PATH = "/acceso-restringido" as const;

/** Paths that must remain reachable without the lock page. */
export function isSiteLockPublicPath(pathname: string): boolean {
  if (pathname === "/favicon.ico") return true;

  // Lock notice itself (prevent rewrite loops).
  if (new RegExp(`^/${LOCALE}${SITE_LOCK_PATH}(?:/|$)`).test(pathname)) {
    return true;
  }

  // Exact PDF digital menu viewer (printed QR target).
  // Locale-prefixed and bare `/menu-original` (locale proxy then redirects).
  if (
    pathname === "/menu-original" ||
    pathname.startsWith("/menu-original/") ||
    new RegExp(`^/${LOCALE}/menu-original(?:/|$)`).test(pathname)
  ) {
    return true;
  }

  // Static originals (proxy matcher also skips these via file extension).
  if (pathname.startsWith("/menu/pages/")) return true;
  if (pathname.startsWith("/menu/qr/")) return true;

  return false;
}

export function isSiteLockActive(): boolean {
  if (process.env.SITE_LOCK_ENABLED === "false") return false;
  if (process.env.SITE_LOCK_ENABLED === "true") return true;
  return process.env.NODE_ENV === "production";
}

export function localeFromPathname(pathname: string): LocaleCode {
  const segment = pathname.split("/")[1];
  if (segment && isLocaleCode(segment)) return segment;
  return DEFAULT_LOCALE;
}

export function siteLockNoticePath(locale: LocaleCode): string {
  return `/${locale}${SITE_LOCK_PATH}`;
}
