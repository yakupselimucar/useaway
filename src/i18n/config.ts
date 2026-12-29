/**
 * Dil ayarları. Hem sunucu hem istemci tarafında güvenle içe aktarılabilir.
 * Yeni bir dil eklemek için: buraya ekle, `dictionaries/` altına sözlüğünü yaz.
 */
export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "tr";

/** Tarayıcı dili desteklenmiyorsa (örn. Almanca) gösterilecek dil: uluslararası ziyaretçi için İngilizce. */
export const fallbackLocale: Locale = "en";

/** Kullanıcının dil seçimini hatırlayan çerez. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** "{n} uygulama" gibi kalıplardaki değişkenleri doldurur. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

/** Dil seçicide görünen adlar (her dil kendi dilinde yazılır). */
export const localeNames: Record<Locale, { short: string; name: string }> = {
  tr: { short: "TR", name: "Türkçe" },
  en: { short: "EN", name: "English" },
};

/** Dil seçimini bir yıl hatırlar (tarayıcıda çağrılır; bkz. `public/index.html`). */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
