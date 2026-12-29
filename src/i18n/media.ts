/**
 * Sitedeki fotoğrafların tek listesi (dosyalar `public/images/`). İki dil aynı görselleri
 * kullanır, sadece açıklama (alt) metinleri sözlüklerde çevrilir.
 * Yatay kare masaüstünde, dikey kare telefonda görünür.
 */
export const img = {
  hero: { src: "/images/acilis.jpg", mobileSrc: "/images/acilis-dikey-b.jpg" },
  work: { src: "/images/is.jpg", mobileSrc: "/images/is-dikey.jpg" },
  study: { src: "/images/ders.jpg", mobileSrc: "/images/ders-dikey.jpg" },
  dinner: { src: "/images/sofra.jpg", mobileSrc: "/images/sofra-dikey.jpg" },
  sleep: { src: "/images/uyku.jpg", mobileSrc: "/images/uyku-dikey.jpg" },
  palm: "/images/avuc.jpg",
} as const;
