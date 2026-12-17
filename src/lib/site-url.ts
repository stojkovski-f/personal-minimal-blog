import { routing, type Locale } from "@/i18n/routing";

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) return configured;

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production}`;

  return "http://localhost:3000";
}

export function localePath(locale: Locale, pathname: string) {
  const path = pathname === "/" ? "" : pathname;
  if (locale === routing.defaultLocale) return path || "/";
  return `/sv${path}`;
}

export function absoluteUrl(locale: Locale, pathname: string) {
  const path = localePath(locale, pathname);
  return `${getSiteUrl()}${path === "/" ? "" : path}`;
}
