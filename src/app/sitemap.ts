import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locales } from "@/i18n/config";
import { APP_PAGES, pageHref } from "@/i18n/paths";

const legalPaths: Record<(typeof locales)[number], string[]> = {
  tr: ["kvkk", "gizlilik", "cerez", "guvenlik"],
  en: ["data-protection", "privacy", "cookies", "safety"],
};

/** Her dil için ana sayfa ve yasal sayfalar; ana sayfalar birbirine hreflang ile bağlı. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}/`]));
  return locales.flatMap((lang) => [
    { url: `${site.url}/${lang}/`, changeFrequency: "weekly" as const, priority: 1, alternates: { languages } },
    ...Object.values(APP_PAGES).map((page) => ({
      url: `${site.url}${pageHref(lang, page.id)}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...legalPaths[lang].map((p) => ({
      url: `${site.url}/${lang}/${p}/`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ]);
}
