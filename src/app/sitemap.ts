import type { MetadataRoute } from "next";
import { getPosts } from "@/content/posts";
import { projects } from "@/content/work";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/site-url";

function languages(pathname: string) {
  return {
    en: absoluteUrl("en", pathname),
    sv: absoluteUrl("sv", pathname),
    "x-default": absoluteUrl("en", pathname),
  };
}

function entries(pathname: string, lastModified?: string): MetadataRoute.Sitemap {
  return routing.locales.map((locale: Locale) => ({
    url: absoluteUrl(locale, pathname),
    lastModified,
    alternates: { languages: languages(pathname) },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/portfolio", "/blog", "/about", "/contact"];

  return [
    ...paths.flatMap((pathname) => entries(pathname)),
    ...projects.flatMap((project) =>
      entries(`/portfolio/${project.slug}`),
    ),
    ...getPosts().flatMap((post) =>
      entries(`/blog/${post.slug}`, post.date),
    ),
  ];
}
