import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { ColorId, Dictionary } from "@/i18n/types";
import { COLOR_IDS } from "@/lib/colors";

export type Purchase = { href: string; label: string; short: string };

/** Rengin Shopier bağlantısı: renge özel ürün varsa o, yoksa genel ürün sayfası. */
export const storeLink = (color: ColorId): string | null => site.shopier.colors[color] ?? site.shopier.product;

/** Her rengin gidecek bir bağlantısı varsa satış açıktır; yoksa site bekleme listesinde kalır. */
export const onSale = COLOR_IDS.every((c) => storeLink(c) !== null);

/** Satın alma kutusunun sayfa içi adresi. */
export const BUY_ID = onSale ? "satin-al" : "bekleme-listesi";

/**
 * Sayfadaki bütün butonlar kutuya iner: renk ve fiyat orada görülür, Shopier'e oradan geçilir.
 */
export function getPurchase(lang: Locale, cta: Dictionary["cta"]): Purchase {
  const href = `/${lang}#${BUY_ID}`;
  return onSale ? { href, label: cta.buy, short: cta.buy } : { href, label: cta.join, short: cta.joinShort };
}
