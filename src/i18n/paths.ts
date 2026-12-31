import type { Locale } from "./config";

/**
 * Mağazalara verilen sayfalar ve kutudaki karekodun açtığı başlangıç sayfası.
 * Bu adresler DEĞİŞMEMELİ: App Store, Google Play ve basılı kutular bunları açar.
 * Metinleri `src/content/pages/<adres>.md` içinde.
 */
export const APP_PAGES = {
  appPrivacy: { id: "appPrivacy", tr: "uygulama-gizlilik", en: "app-privacy" },
  support: { id: "support", tr: "destek", en: "support" },
  start: { id: "start", tr: "basla", en: "start" },
} as const;

export type AppPageId = keyof typeof APP_PAGES;

/** Adresi iki dilde farklı olan sayfalar; TR/EN düğmesi karşılığını buradan bulur. */
const PAIRS: ReadonlyArray<Record<Locale, string>> = [
  { tr: "kvkk", en: "data-protection" },
  { tr: "gizlilik", en: "privacy" },
  { tr: "cerez", en: "cookies" },
  { tr: "guvenlik", en: "safety" },
  ...Object.values(APP_PAGES),
];

export const pageHref = (lang: Locale, id: AppPageId) => `/${lang}/${APP_PAGES[id][lang]}/`;

const slugOf = (pathname: string) => pathname.split("/").filter(Boolean)[1] ?? "";

export const isAppPage = (pathname: string) =>
  Object.values(APP_PAGES).some((p) => p.tr === slugOf(pathname) || p.en === slugOf(pathname));

/** Bulunulan adresin diğer dildeki karşılığı. */
export function translatePath(pathname: string, to: Locale): string {
  const slug = slugOf(pathname);
  if (!slug) return `/${to}/`;
  const pair = PAIRS.find((p) => p.tr === slug || p.en === slug);
  return `/${to}/${pair ? pair[to] : slug}/`;
}
