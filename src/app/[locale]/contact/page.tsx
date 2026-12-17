import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { site } from "@/content/site";
import { assertLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return pageMetadata(locale, "/contact", {
    title: t("title"),
    description: t("lede"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader kicker={t("kicker")} title={t("title")} lede={t("lede")} />
      <div className="mt-14 border-t border-line pt-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
          {t("linkedinLabel")}
        </p>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block max-w-full font-serif text-3xl tracking-tight break-words underline decoration-line underline-offset-8 sm:text-5xl"
        >
          linkedin.com/in/dev-filip-stojkovski
        </a>
      </div>
    </div>
  );
}
