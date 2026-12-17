import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { getPost, getPosts } from "@/content/posts";
import { Link } from "@/i18n/navigation";
import { assertLocale, formatDate } from "@/lib/locale";
import { pageMetadata } from "@/lib/page-metadata";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  const safeLocale = assertLocale(locale);

  if (!post) {
    return {};
  }

  return pageMetadata(safeLocale, `/blog/${slug}`, {
    title: post.title[safeLocale],
    description: post.summary[safeLocale],
    publishedTime: post.date,
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = assertLocale(localeParam);
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("blog");

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader
        kicker={formatDate(post.date, locale)}
        title={post.title[locale]}
        lede={post.summary[locale]}
      />
      <div className="mt-12 max-w-2xl space-y-6 text-lg leading-relaxed">
        {post.body[locale].map((block, index) => {
          if (block.type === "h2") {
            return (
              <h2
                key={`${block.type}-${index}`}
                className="pt-4 font-serif text-2xl tracking-tight sm:text-3xl"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === "h3") {
            return (
              <h3
                key={`${block.type}-${index}`}
                className="pt-2 font-serif text-xl tracking-tight sm:text-2xl"
              >
                {block.text}
              </h3>
            );
          }
          if (block.type === "quote") {
            return (
              <blockquote
                key={`${block.type}-${index}`}
                className="font-serif text-2xl leading-snug tracking-tight text-muted italic sm:text-3xl"
              >
                “{block.text}”
              </blockquote>
            );
          }
          return <p key={`${block.type}-${index}`}>{block.text}</p>;
        })}
      </div>
      <Link
        href="/blog"
        className="mt-10 inline-flex min-h-11 items-center border-b border-foreground text-sm"
      >
        {t("back")}
      </Link>
    </div>
  );
}
