import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, localePath } from "@/lib/site-url";

export function pageMetadata(
  locale: Locale,
  pathname: string,
  details: { title?: string; description?: string; publishedTime?: string } = {},
): Metadata {
  const languages = {
    en: localePath("en", pathname),
    sv: localePath("sv", pathname),
    "x-default": localePath("en", pathname),
  };

  return {
    ...(details.title ? { title: details.title } : {}),
    ...(details.description ? { description: details.description } : {}),
    alternates: {
      canonical: localePath(locale, pathname),
      languages,
    },
    openGraph: {
      ...(details.title ? { title: details.title } : {}),
      ...(details.description ? { description: details.description } : {}),
      siteName: site.name,
      images: [{ url: "/filip-stojkovski.jpg", alt: site.name }],
      url: absoluteUrl(locale, pathname),
      locale: locale === "sv" ? "sv_SE" : "en_US",
      alternateLocale: locale === "sv" ? ["en_US"] : ["sv_SE"],
      ...(details.publishedTime
        ? { type: "article" as const, publishedTime: details.publishedTime }
        : { type: "website" as const }),
    },
  };
}
