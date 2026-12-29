import "server-only";

import type { Locale } from "./config";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  tr: () => import("./dictionaries/tr").then((m) => m.tr),
  en: () => import("./dictionaries/en").then((m) => m.en),
};

/** Seçili dilin sözlüğünü yükler. Sadece sunucuda çalışır, istemci paketine girmez. */
export const getDictionary = (locale: Locale): Promise<Dictionary> => dictionaries[locale]();
