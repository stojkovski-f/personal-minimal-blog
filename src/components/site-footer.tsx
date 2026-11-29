import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";

const year = 2026;

export async function SiteFooter() {
  const t = await getTranslations("footer");

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-5xl items-center gap-3 px-5 py-8 text-sm sm:grid-cols-3 sm:px-8">
        <p>{site.name}</p>
        <p className="text-center text-muted">© {year}</p>
        <p className="text-muted sm:text-right">{t("built")}</p>
      </div>
    </footer>
  );
}
