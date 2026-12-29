import { lang } from "next/root-params";
import { defaultLocale, hasLocale, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";

/**
 * Prop geçmeden bulunulan dili ve sözlüğünü okur (Server Component'lerde).
 * `not-found` gibi parametre almayan dosyalar için gerekli.
 */
export async function getCurrentLocale(): Promise<Locale> {
  const value = await lang();
  return value && hasLocale(value) ? value : defaultLocale;
}

export async function getCurrentDictionary() {
  return getDictionary(await getCurrentLocale());
}
