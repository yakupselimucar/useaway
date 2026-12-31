import { site } from "@/config/site";
import { img } from "@/i18n/media";
import type { Dictionary } from "@/i18n/types";

/**
 * Türkçe metinler.
 *
 * Kural: ölçülmemiş rakam, uydurma yorum, uydurma basın yok (Ticari Reklam Yönetmeliği).
 * Fiyat değişirse `price` ile birlikte `value` bölümünün hesabı da kendiliğinden değişir.
 */
const n = site.name;
const amount = 1499;
const price = "1.499 ₺";

export const tr: Dictionary = {
  meta: {
    title: `${n} | Telefonun yanında, anahtarı uzakta`,
    tagline: "Telefonun yanında. Anahtarı uzakta.",
    description: `${n}, telefonunu bir kez dokundurduğunda seçtiğin uygulamaları kilitleyen küçük bir disk. Açmak için kalkıp geri gelmen gerekir. Abonelik yok, pil yok. iPhone ve Android.`,
    ogLocale: "tr_TR",
  },
  language: { name: "Türkçe", short: "TR", switchLabel: "Dil seç" },

  cta: { join: "Bekleme listesine katıl", joinShort: "Listeye katıl", buy: "Satın al" },
  price: {
    amount,
    currency: "TRY",
    format: "{n} ₺",
    current: price,
    launch: `Lansman fiyatı ${price}`,
    after: "Lansmandan sonra 1.999 ₺",
  },
  clockSeparator: ".",
  numberLocale: "tr-TR",
  nav: [
    { label: "Nasıl çalışır", href: "#nasil-calisir" },
    { label: "Ürün", href: "#urun" },
    { label: "Kimler için", href: "#kimler-icin" },
    { label: "Sorular", href: "#sss" },
  ],

  ui: {
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    mainMenu: "Ana menü",
    homeLabel: `${n} ana sayfa`,
    skipToContent: "İçeriğe geç",
  },

  hero: {
    near: "Telefonun yanında.",
    far: "Anahtarı uzakta.",
    body: `Telefonunu ${n}’e bir kez dokundur, seçtiğin uygulamalar kilitlensin. Açmak için kalkıp ${n}’e geri gelmen gerekir.`,
    how: "Nasıl çalışır?",
    note: `Lansman fiyatı ${price}. Abonelik yok. iPhone ve Android.`,
    media: {
      ...img.hero,
      alt: `Önde beton zeminde turuncu ${n}, uzakta pencere önünde kızıyla oyun oynayan bir baba; telefonu yanında, yerde duruyor`,
    },
  },

  night: {
    steps: [
      { time: "22.14", text: "Bir bakıp çıkacaktın." },
      { time: "22.31", text: "Bir video daha." },
      { time: "23.02", text: "Bu son, sonra uyku." },
      { time: "23.47", text: "Neye bakacaktın, unuttun." },
    ],
    end: {
      time: "00.38",
      title: "Sorun sende değil.",
      body: "Akışın sonu yok, çünkü öyle tasarlandı. İradeni zorlamak yerine araya mesafe koy.",
    },
  },

  tap: {
    label: `${n} nasıl çalışır`,
    steps: [
      { title: "Bir kez dokundur.", body: `Kilitlenecek uygulamaları önceden sen seçersin. Uygulamada ekrandaki ${n}’e basılı tut, telefonunu yaklaştır.` },
      { title: "Akış kapandı.", body: "Seçtiğin uygulamalar açılmaz. Aramalar, mesajlar ve haritan çalışmaya devam eder." },
      { title: "Telefon seninle, anahtar burada.", body: `Kilidi açmak için ${n}’e geri gelip yeniden dokundurman gerekir. O birkaç adım, “bir bakayım”ı durdurur.` },
    ],
    app: {
      time: "22:14",
      wordmark: "away",
      name: "AWAY",
      streak: 4,
      streakLabel: "günlük seri",
      today: "BUGÜN",
      duration: [["1", "sa"], ["25", "dk"]],
      awayToday: "telefondan uzaktaydın",
      hold: "BASILI TUT",
      mode: "Çalışma",
      modeSummary: "Engeller · 12 uygulama, 4 site",
      focusing: "Odaktasın",
      locked: "Kilitli",
      started: "Başlangıç 22:14",
      endHint: "Bitirmek için telefonu yaklaştır",
      end: "Bitirmek için telefonu Away’e yaklaştır",
      emergency: "Acil çıkış · 5/5 hak",
      tabs: ["Away", "Rutinler", "İstatistik", "Ayarlar"],
      sheet: { title: "Okumaya Hazır", prompt: "Başlamak için iPhone’unu Away’e yaklaştır.", done: "Away hazır.", cancel: "Vazgeç" },
    },
  },

  product: {
    label: "Ürün",
    steps: [
      { title: "Üstünde tek kelime.", body: "Ekran yok, ışık yok, ses yok. Dikkatini isteyen bir alet daha almıyorsun." },
      { title: "Pili yok, bitmez.", body: "Gücünü dokunduğun anda telefondan alır. Şarj aleti de kablo da yok." },
      { title: "Avucuna sığar.", body: "Rafta, konsolda ya da mutfak tezgâhında gözüne batmaz." },
      { title: "Buzdolabına da tutunur.", body: "Arkasında mıknatıs var. Buzdolabı, çelik kapı, metal raf: anahtarın yerini sen seçersin." },
    ],
    diameter: "50 mm",
    height: "15 mm",
  },

  day: {
    title: "Aynı telefon. Başka bir gün.",
    body: `${n}, telefonunu bırakmak istemeyen ama akıştan çıkmak isteyenler için.`,
    moments: [
      {
        time: "09.10",
        title: "İşini bölünmeden bitirmek isteyenlere.",
        body: "Telefon masada, müşterin arayabilir. Akışın anahtarı koridordaki rafta.",
        media: { ...img.work, alt: `Önde ahşap rafta gri ${n}, arkadaki odada dizüstü bilgisayarında çalışan bir kadın; telefonu masada` },
      },
      {
        time: "16.40",
        title: "Sınava çalışanlara.",
        body: "Mola mandalina kadar sürsün, bir saat değil.",
        media: { ...img.study, alt: `Mutfak tezgâhında beyaz ${n} ve bir mandalina, arkadaki odada ders çalışan bir öğrenci; telefonu masada` },
      },
      {
        time: "19.30",
        title: "Sofrada birbirini dinlemek isteyenlere.",
        body: `Bir ${n} evdeki herkese yeter. Buzdolabında durur, sofraya geçerken herkes telefonunu dokundurur.`,
        media: { ...img.dinner, alt: `Buzdolabının kapağında turuncu ${n}, arkada akşam sofrasında ekmek paylaşan üç kuşak bir aile` },
      },
      {
        time: "23.15",
        title: "Uykusunu geri isteyenlere.",
        body: `Alarmın başucunda, ${n} koridorda. “Bir video daha” için artık yataktan kalkman gerekir.`,
        media: { ...img.sleep, alt: `Gece koridordaki konsolda gri ${n}, açık kapının ardında uyuyan bir adam; telefonu komodinde` },
      },
    ],
  },

  tried: {
    title: "Muhtemelen bunları denedin.",
    rows: [
      { method: "Ekran Süresi", why: "“Sınırı yoksay” tek dokunuş uzakta." },
      { method: "Engelleme uygulaması", why: "Kilit de anahtar da aynı telefonda. Çoğu her ay ücret ister." },
      { method: "Telefonu başka odaya koymak", why: "Aramalar, harita ve alarm da öbür odada kalır." },
      { method: "Kendine söz vermek", why: "Karşında seni bir dakika daha tutmak için çalışan ekipler var." },
    ],
    answer: { method: n, why: "Kilit telefonda, anahtar başka yerde. Aradaki yolu yürümek sana kalır." },
  },

  value: {
    title: "Bir kez öde, her gün geri al.",
    body: "Günde ne kadar zamanını geri istersin?",
    slider: "Günde geri almak istediğin dakika",
    minutes: "{n} dakika",
    yearly: "{hours} saat",
    yearlyNote: "ilk yıl sana geri dönen süre",
    perHour: "Geri aldığın her saat {price}.",
    after: "İkinci yıl 0 ₺, çünkü abonelik yok.",
    footnote: "Hesap: dakika × 365 ÷ 60 ve lansman fiyatı. Ne kadarını geri alacağın sana bağlı.",
  },

  facts: {
    title: "Almadan önce bilmek isteyeceklerin.",
    rows: [
      { label: "Ödeme", body: "Bir kez. Uygulama ücretsiz, bütün özellikler içinde." },
      { label: "Telefon", body: "iOS 16.4 ve üzeri iPhone’lar, NFC’si olan Android 7 ve üzeri telefonlar." },
      { label: "Ev halkı", body: `Bir ${n} istediğin kadar telefonla çalışır. Herkes kendi listesini seçer.` },
      { label: "Modlar", body: "İş, ders ya da uyku için ayrı listeler kurarsın. Uygulamaları ve web sitelerini kilitler; istersen yalnız seçtiklerini açık bırakır." },
      { label: "Rutinler", body: `Mod, belirlediğin gün ve saatte kendiliğinden başlar. Saatinde mi, ${n}’e dokununca mı biteceğini sen seçersin.` },
      { label: "Acil durum", body: `Aramalar hiç kilitlenmez. Mesajlar, sen kilitlemediğin sürece açık kalır. ${n} yanında değilse uygulamada 5 acil çıkış hakkın var.` },
      { label: "Gizlilik", body: "Hesap açmazsın. Seçimlerin ve geçmişin yalnız telefonunda kalır." },
      { label: "Kararlılık", body: "Katı mod açıkken uygulama silinerek kilit aşılamaz (iPhone)." },
      { label: "Güvenlik", body: "Oyuncak değildir. Küçük parçalar ve mıknatıs içerir; boğulma tehlikesine karşı çocuklardan uzak tut." },
      { label: "İade", body: "30 gün içinde, sebep sormadan." },
      { label: "Garanti", body: "2 yıl." },
    ],
    palmAlt: `Açık bir avucun ortasında duran turuncu ${n}`,
  },

  waitlist: {
    title: "İlk partiden seninkini ayır.",
    body: "İlk üretim sınırlı sayıda. Listedekilere satış herkesten önce ve lansman fiyatından açılır. Şimdi ödeme yapmazsın.",
    perks: ["İlk 1.000 siparişte kargo ücretsiz", "30 gün koşulsuz iade", "2 yıl garanti"],
    safety: "Oyuncak değildir. Küçük parçalar ve mıknatıs içerir, boğulma tehlikesi vardır. Çocuklardan uzak tut.",
    safetyLink: "Güvenlik uyarıları",
    colorLabel: "Rengin",
    colors: {
      turuncu: { name: "Turuncu", alt: `Turuncu ${n}, halkası ve yazısı beyaz` },
      gri: { name: "Gri", alt: `Gri ${n}, halkası ve yazısı beyaz` },
      beyaz: { name: "Beyaz", alt: `Beyaz ${n}, halkası ve yazısı gri` },
    },
    form: {
      name: "Adın",
      email: "E-posta adresin",
      kvkkLink: "KVKK aydınlatma metnini",
      kvkkText: "okudum, kişisel verilerimin bekleme listesi kapsamında işlenmesini kabul ediyorum.",
      marketing: "Kampanya ve yeniliklerle ilgili ticari elektronik ileti almak istiyorum. (İsteğe bağlı)",
      submit: "Yerimi ayır",
      submitting: "Gönderiliyor",
      successTitle: "Listedesin{name}.",
      successBody: "Satış açılmadan önce sana yazacağız. Lansman fiyatın ayrıldı.",
      shareTitle: "Bir arkadaşına da haber ver",
      shareText: `Telefona daha az bakmak için ${n}’in bekleme listesine katıldım. Sen de katıl:`,
      copyLink: "Bağlantıyı kopyala",
      copied: "Kopyalandı",
      honeypot: "Şirket",
    },
    errors: {
      name: "Adını yaz.",
      nameLong: "İsim en fazla 80 karakter olabilir.",
      email: "Geçerli bir e-posta adresi yaz (örnek: ad@eposta.com).",
      kvkk: "Devam etmek için aydınlatma metnini onayla.",
      generic: "İşaretli alanları kontrol et.",
      server: "Kaydın alınamadı. Birazdan yeniden dene.",
    },
  },

  sale: {
    title: "Rengini seç, akıştan çık.",
    body: "Ödemeni Shopier’in güvenli sayfasında yaparsın. Kart bilgilerin bize ulaşmaz.",
    button: "Shopier’de satın al",
    pickColor: "Açılan sayfada {color} rengini seçmeyi unutma.",
    shipping: "{days} iş günü içinde kargoda",
    faqShipping: "Siparişini {days} iş günü içinde kargoya veriyoruz.",
  },

  faq: {
    title: "Sorular",
    notFound: "Aradığın burada yok mu?",
    contact: "Bize yaz",
    items: [
      {
        q: "Uygulamayı silip kilidi aşamaz mıyım?",
        a: `Biz de denedik, o yüzden katı mod var. iPhone’da katı mod açıkken oturum boyunca uygulamalar silinemez. Android’de katı mod yok.`,
      },
      {
        q: `${n}’i kaybedersem telefonum kilitli mi kalır?`,
        a: `Hayır. Uygulamadaki 5 acil çıkış hakkından birini kullanırsın: 5 saniye basılı tutunca bütün uygulamalar açılır. Yeni bir ${n} aldığında birkaç saniyede tanımlarsın.`,
      },
      {
        q: "Acil bir durumda ne olur?",
        a: "Aramalar hiç kilitlenmez. Mesajlar, sen kilitlemediğin sürece açık kalır. Kilitli bir uygulamaya o an ihtiyacın olursa acil çıkış hakkını kullanırsın. En fazla 5 hakkın olur, her ayın başında 1 hak geri gelir.",
      },
      {
        q: `Aynı işi neden ücretsiz bir uygulama yapmıyor?`,
        a: `Çünkü uygulamanın anahtarı da telefonun içinde. Canın istediğinde açması iki saniye sürer. ${n}’de anahtar fiziksel olarak başka yerde; karar verdiğin anla açabildiğin an arasına birkaç adım girer.`,
      },
      {
        q: "Web sitelerini de kilitleyebilir miyim?",
        a: "Evet. Bir siteyi tamamen ya da yalnız bir bölümünü eklersin; örneğin ornek.com/sayfa. Samsung Internet ve Edge’de yalnız sitenin tamamı kilitlenebilir.",
      },
      {
        q: "Hangi uygulamaları kilitlediğimi görüyor musunuz?",
        a: "Hayır. Uygulamanın hesabı ve sunucusu yok. Listelerin, rutinlerin ve istatistiklerin yalnız telefonunda kalır; uygulamayı silersen onlar da silinir.",
      },
      {
        q: "Hangi telefonlarla çalışır?",
        a: "iOS 16.4 ve üzeri çalışan iPhone’lar (iPhone 8 ve sonrası) ile NFC özelliği olan Android 7 ve üzeri telefonlar.",
      },
      {
        q: "Bir evde birden fazla kişi kullanabilir mi?",
        a: `Evet. Tek bir ${n} istediğin kadar telefonla çalışır; iPhone ve Android aynı evde sorun olmaz. Herkes kendi kilit listesini seçer.`,
      },
      {
        q: "Abonelik ya da ek ücret var mı?",
        a: `Yok. ${n}’i bir kez alırsın, uygulama ücretsizdir ve bütün özellikleri içerir.`,
      },
      {
        q: "Nasıl üretiliyor, ne kadar ağır?",
        a: `${n} diski 3D yazıcı ile üretilir. Yüzeyinde ince katman çizgileri görülebilir; renk tonu ve dokuda görsellere göre küçük farklar olabilir. Ağırlığı 30 gramın üzerindedir.`,
      },
    ],
    shipping: {
      q: "Ne zaman elimde olur?",
      a: "Tarih, ilk üretim partisi kesinleşince belli olacak. Listedekilere satış açılmadan önce yazacağız.",
    },
  },

  footer: {
    spent: "Bu sayfada {time} geçirdin.",
    minutes: "dakika",
    seconds: "saniye",
    rest: "Gerisi senin.",
    supportTitle: "Destek",
    supportPage: "Yardım ve sorular",
    appPrivacy: "Uygulama gizliliği",
    support: [
      { label: "İletişim", href: `mailto:${site.email}` },
      { label: "Kurumlar için", href: `mailto:${site.email}?subject=Kurumsal` },
    ],
    legalTitle: "Yasal",
    socialTitle: "Takip et",
    rights: "Tüm hakları saklıdır.",
    madeIn: "Türkiye’de tasarlandı.",
  },

  cookie: {
    title: "Çerez tercihin",
    body: "Siteyi geliştirmek ve reklamlarımızın etkisini ölçmek için onayınla çerez kullanıyoruz. Zorunlu çerezler her zaman açık.",
    accept: "Kabul et",
    reject: "Sadece zorunlu",
    policy: "Çerez politikası",
  },

  legal: {
    updated: "Son güncelleme: 30 Aralık 2026",
    seller: "Veri sorumlusu ve satıcı: {seller}.",
    docs: {
      kvkk: {
        path: "kvkk",
        title: "KVKK aydınlatma metni",
        intro: `Bu metin, ${n} web sitesinde paylaştığın kişisel verilerin 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında nasıl işlendiğini anlatır. Veri sorumlusu, ${n} ürününü sunan ve bu siteyi işleten satıcıdır; ${site.email} adresinden ulaşabilirsin.`,
        sections: [
          { heading: "Hangi verileri işliyoruz?", body: "Sitedeki formu doldurursan: adın, e-posta adresin, renk tercihin, onayların ve onay zamanın, sayfanın dili ve siteye hangi bağlantıdan geldiğin. Bize yazarsan: e-posta adresin ve mesajında paylaştıkların. Sipariş verirsen: adın, teslimat adresin, telefonun ve sipariş bilgilerin." },
          { heading: "Neden ve hangi hukuki sebeple?", body: "Form bilgilerini seni satıştan haberdar etmek için, açık rızanla işleriz. Sipariş bilgilerini ürünü teslim etmek, iade ve garanti işlemlerini yürütmek için, sözleşmenin ifası ve yasal yükümlülüklerimiz gereği işleriz. Mesajlarını sana cevap verebilmek için, meşru menfaatimiz kapsamında işleriz. Kampanya e-postalarını yalnız ayrıca onay verirsen göndeririz." },
          { heading: "Nasıl topluyoruz?", body: "Verileri elektronik ortamda, sitedeki formdan, e-postadan ve siparişlerde Shopier üzerinden alırız." },
          { heading: "Kimlerle paylaşıyoruz?", body: "Verilerini satmayız. Yalnız işin gerektirdiği kadarını, form kayıtlarını ve e-postaları tutan hizmet sağlayıcılarla, ödemeyi alan Shopier’le, kargo şirketiyle ve yasa gerektirdiğinde yetkili kurumlarla paylaşırız. E-posta ve site barındırma hizmetlerinin sunucuları yurt dışında olabilir." },
          { heading: "Ne kadar saklıyoruz?", body: "Form bilgilerini, onayını geri alana ya da amacı sona erene kadar saklarız. Sipariş ve fatura kayıtlarını yasaların zorunlu tuttuğu süre boyunca saklar, sonra sileriz." },
          { heading: "Hakların", body: `KVKK’nın 11. maddesine göre verilerinin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, düzeltilmesini ya da silinmesini talep edebilir, işlenmesine itiraz edebilir ve zarara uğrarsan giderilmesini isteyebilirsin. Verdiğin onayı istediğin zaman geri alabilirsin. ${site.email} adresine yazman yeterli; en geç 30 gün içinde cevap veririz.` },
        ],
      },
      gizlilik: {
        path: "gizlilik",
        title: "Gizlilik politikası",
        intro: `Bu politika ${n} web sitesi içindir. Mobil uygulama hiçbir kişisel veri toplamaz; onun politikası sayfanın altındaki “Uygulama gizliliği” bağlantısındadır.`,
        sections: [
          { heading: "Siteyi gezerken", body: "Hesap açmazsın. Site GitHub Pages üzerinde barınır; GitHub, güvenlik için ziyaretçilerin IP adresini kaydedebilir. Bu kayıtlara biz erişmeyiz." },
          { heading: "Form doldurursan", body: "Adını, e-posta adresini ve renk tercihini seni satıştan haberdar etmek için kullanırız. Siteye bir reklamdan geldiysen hangi reklam olduğu da kayda eklenir." },
          { heading: "Satın alırsan", body: "Ödeme Shopier’in sayfasında yapılır. Kart bilgilerin bize ulaşmaz. Teslimat için gereken bilgileri Shopier bizimle paylaşır." },
          { heading: "Reklam ölçümü", body: "Meta Pixel yalnız çerez bandında “Kabul et” dersen çalışır. Kabul etmezsen hiçbir reklam aracı yüklenmez." },
          { heading: "İletişim", body: `Verilerinle ilgili soruların ve silme taleplerin için ${site.email} adresine yaz. Ayrıntılar KVKK aydınlatma metnindedir.` },
        ],
      },
      cerez: {
        path: "cerez",
        title: "Çerez politikası",
        intro: "Site, çalışması için gereken birkaç küçük kaydı tarayıcında tutar. Reklam çerezleri yalnız onayınla kullanılır.",
        sections: [
          { heading: "Zorunlu kayıtlar", body: "NEXT_LOCALE: seçtiğin dili hatırlar, 1 yıl kalır. cookie-consent: çerez tercihini hatırlar, sen silene kadar kalır. first-touch-utm: siteye hangi bağlantıdan geldiğini tutar, sekmeyi kapatınca silinir." },
          { heading: "Pazarlama çerezleri", body: "Onay verirsen Meta Pixel, reklamlarımızın işe yarayıp yaramadığını ölçmek için _fbp ve _fbc çerezlerini kullanabilir. Bunlar en fazla 90 gün kalır ve bilgiler Meta’ya iletilir." },
          { heading: "Tercihini değiştirmek", body: "Sayfanın altındaki “Çerez tercihin” bağlantısından kararını istediğin zaman değiştirebilirsin. Daha önce kaydedilmiş çerezleri tarayıcının ayarlarından silebilirsin." },
        ],
      },
      guvenlik: {
        path: "guvenlik",
        title: "Güvenlik uyarıları",
        intro: `${n} oyuncak değildir. Küçük parçalar ve güçlü bir mıknatıs içerir. Çocukların ulaşamayacağı yerde kullan ve sakla.`,
        sections: [
          { heading: "Boğulma tehlikesi", body: "Ürün kırılır ya da açılırsa içinden küçük parçalar çıkabilir. Bu parçalar boğaza kaçabilir. Ürünü bebeklerin ve küçük çocukların eline verme, çocukların uzanabileceği yükseklikte bırakma. Buzdolabında kullanıyorsan yükseğe yerleştir." },
          { heading: "Mıknatıs", body: "İçindeki neodyum mıknatıs yutulursa bağırsaklarda ağır yaralanmaya yol açabilir. Birinin mıknatıs ya da parça yuttuğundan şüpheleniyorsan belirti bekleme, hemen 112’yi ara ya da en yakın acil servise git." },
          { heading: "Kalp pili ve tıbbi cihazlar", body: "Mıknatıslar kalp pilini ve benzeri cihazları etkileyebilir. Ürünü bu cihazlardan en az 15 cm uzak tut ve doktoruna danış." },
          { heading: "Hasarlı ürün", body: `Kapağı gevşemiş, çatlamış ya da kırılmış ürünü kullanma. Açmaya çalışma. Parçaları çocuklardan uzak bir yere kaldır ve ${site.email} adresine yaz.` },
          { heading: "Isı ve kartlar", body: "Ocak, fırın ve kalorifer gibi ısı kaynaklarının üstüne ya da yanına koyma. Manyetik şeritli kartları üründen uzak tut." },
        ],
      },
    },
  },

  notFound: {
    title: "Bu sayfa mola vermiş",
    body: "Aradığın sayfayı bulamadık. Belki de telefonu bırakmanın tam zamanı.",
    cta: "Ana sayfaya dön",
  },
};
