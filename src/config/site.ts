import type { ColorId } from "@/i18n/types";

/** Tam adres ister; `https://` unutulursa derleme hata verir. Örnek: https://www.shopier.com/12345678 */
type StoreUrl = `https://${string}`;

/**
 * Dile bağlı olmayan site ayarları.
 * Metinler (slogan, menü, fiyat vb.) `src/i18n/dictionaries/` altında.
 *
 * Marka adı "away": her yerde küçük harf, noktasız. Türkçe ekler okunuşa ("evey")
 * göre gelir: away'e, away'i, away'in, away'desin.
 */
export const site = {
  name: "away",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://useaway.co",
  foundedYear: 2026,
  email: "fromphoneaway@gmail.com",
  /** Satıcının adı ya da unvanı ve açık adresi. KVKK metni veri sorumlusunu böyle tanıtır; adres boşken yalnız ad görünür. */
  seller: { name: "Yakup Selim Uçar" as string | null, address: null as string | null },
  /**
   * Satış Shopier'de. Bağlantı yokken site bekleme listesi toplar; yazılınca kendiliğinden satışa geçer.
   *
   * - Tek ürün açıp rengi Shopier'de seçtiriyorsan yalnız `product` alanını doldur.
   * - Her renk için ayrı ürün açtıysan `colors` alanlarını doldur; müşteri seçtiği rengin sayfasına gider.
   */
  shopier: {
    product: "https://www.shopier.com/useaway/54882723" as StoreUrl | null,
    colors: { turuncu: null, gri: null, beyaz: null } as Record<ColorId, StoreUrl | null>,
    /** Kargoya veriliş süresi, iş günü. Boşken sitede süre sözü verilmez. */
    shipDays: null as number | null,
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/fromphoneaway/" },
    { label: "TikTok", href: "https://www.tiktok.com/@fromphoneaway" },
    { label: "X", href: "https://x.com/fromphoneaway" },
  ],
} as const;
