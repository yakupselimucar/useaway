import type { ColorId } from "@/i18n/types";

/** Satılan renkler; form, satın alma kutusu ve mağaza bağlantıları aynı listeyi kullanır. */
export const COLOR_IDS = ["kil", "gece", "tebesir"] as const satisfies readonly ColorId[];
