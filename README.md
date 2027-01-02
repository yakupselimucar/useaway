# away: lansman sitesi

Ürünün tanıtım ve bekleme listesi sitesi. Next.js 16 (App Router), TypeScript, Tailwind CSS v4.

## Çalıştırma

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # düz HTML olarak out/ klasörüne çıkar
```

## Yayın

Adres: https://useaway.co (GitHub Pages). `main` dalına gönderilen her değişikliği `.github/workflows/pages.yml` yayınlar.
Sunucu yoktur (`output: "export"`): Server Action, `proxy.ts`, rewrite ve görsel optimizasyonu kullanılamaz.

GitHub'da depo ayarlarındaki Actions değişkenleri (değiştirince iş akışını yeniden çalıştır):

- `WAITLIST_WEBHOOK_URL`: bekleme listesi kayıtlarının gideceği adres.
- `META_PIXEL_ID`: Meta Pixel kimliği (isteğe bağlı).

## Sayfanın kurgusu

Tek ürün, tek hikâye: "Telefonun yanında. Anahtarı uzakta." Kaydırdıkça sahneler adım adım ilerler.

1. **Açılış** (`scenes/hero`): başlığın iki cümlesi bilerek birbirinden uzak durur.
2. **Gece saati** (`scenes/clock-scene`): kaydırdıkça saat 22.14'ten 00.38'e gider, akış hiç bitmez.
3. **Dokunma** (`scenes/tap-scene`): telefon away'e değer, sayfa geceden gündüze döner. Ekranda uygulamanın gerçek ana ekranı çalışır (aşağıda "Telefon ve uygulama ekranı").
4. **Ürün turu** (`scenes/product-scene`): dört poz; ölçüler ve mıknatıs.
5. **Kimler için** (`scenes/day-scene`): günün dört saati, dört kişi.
6. **Neden bu, kaça geliyor, künye, satın alma, sorular** (`sections/*`).

Ortak parçalar: `use-scene-progress` (kaydırma ilerlemesi), `frame-sequence` (kare oynatıcı), `use-frame-loop` (ekran karesi döngüsü), `steps`, `ticks`.
"Hareketi azalt" ayarı açıksa ya da veri tasarrufu varsa yalnız ana pozlar gösterilir.

## Telefon kuralları

- Dokunulan her yer en az 44 px, form alanları en az 16 px (altına inilirse iPhone sayfayı yakınlaştırır).
- Sahneler `lvh`, içindeki yazılar `svh` boyunda: Safari'nin alt çubuğu yazıyı kapatmaz, arkası boş kalmaz.
- Açılışta fotoğrafın altı "Anahtarı uzakta." satırına bağlı; kısa ekranda da yazı ürüne binmez.
- `globals.css` içindeki `wide`, `side`, `short` ekranları yan tutulan telefon için.
- Çerez bandı açılış ekranı geçilince çıkar, ilk butonu kapatmaz.
- Büyük değişiklikten sonra 320, 390 ve 844×390 boylarında ve gerçek iPhone Safari'de (Xcode simülatörü) bak.

## Neyi nereden değiştiririm?

| Ne | Dosya |
|----|-------|
| Shopier bağlantıları, marka adı, e-posta, sosyal medya | `src/config/site.ts` |
| Türkçe metinler ve fiyat | `src/i18n/dictionaries/tr.ts` |
| İngilizce metinler ve fiyat | `src/i18n/dictionaries/en.ts` |
| Renkler, yazı ölçeği | `src/app/globals.css` (`@theme`) |
| Bölümlerin sırası | `src/app/[lang]/page.tsx` |

## Yasal metinler ve güvenlik

Metinler iki sözlükte `legal` altında; değiştirince `legal.updated` tarihini de güncelle.
Satıcının adı/unvanı ve adresi `src/config/site.ts` → `seller` alanına yazılınca KVKK metninde görünür (satıştan önce şart).

## Mağaza sayfaları (adresleri DEĞİŞTİRME)

`/tr/uygulama-gizlilik/`, `/en/app-privacy/`, `/tr/destek/`, `/en/support/`: App Store ve Google Play bu adresleri açar.
`/basla/`: kutudaki karekod bunu açar; `public/basla/index.html` iPhone'u App Store'a, Android'i Google Play'e, diğer cihazları diline göre `/tr/basla/` ya da `/en/start/` sayfasına götürür.
Metinler `src/content/pages/*.md`, adres listesi `src/i18n/paths.ts`. Metin uygulamanın davranışını anlatır; uygulama değişmeden değiştirme.

## Satışı açmak (Shopier)

Bağlantı yokken site bekleme listesi toplar. `src/config/site.ts` içindeki `shopier` alanı dolunca kendiliğinden satışa geçer:
butonlar "Satın al" olur, form yerine "Shopier'de satın al" butonu gelir.

- **Her renk için ayrı ürün (önerilen):** `colors` alanına üç bağlantıyı yaz. Müşteri seçtiği rengin sayfasına gider.
- **Tek ürün, renk varyasyonlu:** yalnız `product` alanını doldur. Müşteri rengi Shopier'de bir kez daha seçer, site bunu hatırlatır.
- `shipDays`: kargoya veriliş süresi (iş günü). Boşsa sitede süre sözü verilmez.

Shopier'deki fiyat, renk adları (Turuncu, Gri, Beyaz), kargo ve iade koşulları siteyle aynı olmalı.
Satışın kendisi Shopier'de gerçekleşir; sitedeki Pixel yalnız Shopier'e geçişi (`InitiateCheckout`) görür.

## Diller (TR / EN)
- Adresler `/tr/` ve `/en/`. Kök adres (`/`) `public/index.html` ile tarayıcı diline göre yönlendirir
  (Türkçe → `/tr/`, diğer diller → `/en/`); seçilen dil çerezde hatırlanır.
- İki sözlük aynı tipe (`src/i18n/types.ts`) uymak zorunda: bir dilde alan eksikse derleme hata verir.
- İngilizce yasal sayfa adresleri: `/en/data-protection/`, `/en/privacy/`, `/en/cookies/`.

### Görseller
- Fotoğraflar Google Flow (Nano Banana 3, 2K) ile üretildi. Ham dosyalar `../tasarim/site-foto/flow/v2/`; her sahnenin yatay ve dikey (telefon) kadrajı ayrı.
- İçlerindeki ürün, `../tasarim/scripts/site_foto_urun.py` ile son tasarıma çevrilir (turuncu, gri, beyaz; yazı ve halka CAD ölçüsünde). Sonuç `../tasarim/site-foto/v3/`.
  İş sahnesindeki kadın `../tasarim/scripts/site_foto_kisi.py` ile eklenir (ham kareler `../tasarim/site-foto/flow/v3/`).
  Ham kare değişirse sırayla: `site_foto_urun.py`, `site_foto_kisi.py`, `site_kareleri.py … foto`.
- Beyaz ürünün ön yüzü basılmış ürünün fotoğrafından gelir: `../tasarim/scripts/beyaz_yuz_foto.py` (girdi `../tasarim/site-foto/gercek/beyaz-on.png`).
- Ürün hareketleri doğrudan 3B modelden: `../tasarim/scripts/away_site_sekans.py` (Blender) kareleri üretir,
  `../tasarim/scripts/site_kareleri.py` siteye uygun WebP'ye çevirir (`public/seq/`).

### Telefon ve uygulama ekranı
- **Ekran** (`components/app/app-screen.tsx`) görsel değil HTML. Ölçü, renk, yazı ve geçişler uygulama deposundaki ana ekranla aynı
  (`src/app/(tabs)/index.tsx`, `components/stone-faces.tsx`, `theme/palette.ts`). Uygulama değişirse burası da değişmeli.
- **Uygulamanın hareketi** (`lib/app-motion.ts`): basılı tutma, NFC penceresi, sayaç. Süreler uygulamadakiyle aynı ve zamana bağlı;
  kaydırma yalnız hangi aşamada olunduğunu seçer. NFC penceresi iOS'un kendi penceresidir.
- **Yazılar**: sözlüklerde `tap.app`; uygulamanın dil dosyalarından harfi harfine alındı.
- **Telefonun yolu** (`scenes/phone-film.tsx`): cihaz, gölge ve telefon ayrı katman. En yakın iki kare, ekranın o andaki dört köşesine
  perspektifle oturtulup karıştırılır; hareket kare sayısına değil ekranın tazeleme hızına bağlıdır. Köşeler `src/content/telefon.json` içinde (elle değiştirme).
- **Ekrandaki 3B cihaz**: uygulamanın kendi modeli. Uygulamada model değişince:
  `swift uygulama_cihaz.swift <uygulama deposu> <render klasörü>/cihaz`, sonra `site_kareleri.py <render klasörü> cihaz`.
- **Sahnedeki cihaz** beyaz, uygulamadaki cihazla aynı. Yalnız rengi değişirse: `away_site_sekans.py -- dokun <klasör>/dokun --katman zemin --renk <renk>`, sonra `site_kareleri.py <klasör> zemin`.
- **Telefonun yolu ya da ürün değişirse**: yol `../tasarim/scripts/telefon_yolu.py`; `away_site_sekans.py` ile `dokun`, sonra `site_kareleri.py <render klasörü> dokun`.

## Bekleme listesi
- Form: `src/components/sections/waitlist-form.tsx`
- Gönderim: `src/lib/waitlist/submit.ts` (zod doğrulama, bot tuzağı). Tarayıcıdan, form kodlamalı `POST` ile gider.
- Kayıt adresi `NEXT_PUBLIC_WAITLIST_WEBHOOK_URL` (yayında `WAITLIST_WEBHOOK_URL` değişkeni). Boşsa form hata verir.
- Reklamdan gelen ziyaretçinin UTM bilgisi (ilk geliş) oturum boyunca saklanır ve kayda eklenir.
- Kayıt sonrası ekranda WhatsApp / X / bağlantı kopyalama ile davet (`utm_source=referral`).

## Çerez onayı ve Meta Pixel
- `NEXT_PUBLIC_META_PIXEL_ID` tanımlanınca Pixel **yalnızca kullanıcı "Kabul et" derse** yüklenir.
- Başarılı kayıtta `Lead` olayı gönderilir (`src/lib/analytics.ts`).
- Footer'daki "Çerez tercihin" bağlantısı onay bandını yeniden açar.
