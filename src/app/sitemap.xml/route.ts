import { getPosts } from "@/content/posts";
import { projects } from "@/content/work";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function urlEntry(pathname: string, locale: Locale, lastModified?: string) {
  const loc = escapeXml(absoluteUrl(locale, pathname));
  const en = escapeXml(absoluteUrl("en", pathname));
  const sv = escapeXml(absoluteUrl("sv", pathname));
  const lastmod = lastModified
    ? `\n    <lastmod>${escapeXml(lastModified)}</lastmod>`
    : "";

  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="sv" href="${sv}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />${lastmod}
  </url>`;
}

function sitemapXml() {
  const paths = ["/", "/portfolio", "/blog", "/about", "/contact"];
  const entries = [
    ...paths.flatMap((pathname) =>
      routing.locales.map((locale) => urlEntry(pathname, locale)),
    ),
    ...projects.flatMap((project) =>
      routing.locales.map((locale) =>
        urlEntry(`/portfolio/${project.slug}`, locale),
      ),
    ),
    ...getPosts().flatMap((post) =>
      routing.locales.map((locale) =>
        urlEntry(`/blog/${post.slug}`, locale, post.date),
      ),
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="${escapeXml(getSiteUrl())}/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}

export function GET() {
  return new Response(sitemapXml(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
