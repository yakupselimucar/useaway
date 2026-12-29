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
      alt: `Önde beton zeminde kiremit rengi ${n}, uzakta pencere önünde kızıyla oyun oynayan bir baba; telefonu yanında, yerde duruyor`,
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
      { title: "Bir kez dokundur.", body: `Kilitlenecek uygulamaları önceden sen seçersin. Sonra telefonunu ${n}’e yaklaştırman yeter.` },
      { title: "Akış kapandı.", body: "Seçtiğin uygulamalar açılmaz. Aramalar, mesajlar ve haritan çalışmaya devam eder." },
      { title: "Telefon seninle, anahtar burada.", body: `Kilidi açmak için ${n}’e geri gelip yeniden dokundurman gerekir. O birkaç adım, “bir bakayım”ı durdurur.` },
    ],
    screen: {
      time: "00.38",
      notifications: [
        { app: "Kısa video", text: "Senin için 18 yeni video var" },
        { app: "Sosyal medya", text: "Elif yeni bir hikâye paylaştı" },
        { app: "Alışveriş", text: "Sepetindeki ürün indirimde" },
      ],
      locked: `${n}’desin.`,
      lockedNote: "6 uygulama kilitli",
      openLabel: "Açık kalanlar",
      open: ["Aramalar", "Mesajlar", "Harita", "Müzik"],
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
        media: { ...img.work, alt: `Önde ahşap rafta lacivert ${n}, arkadaki odada dizüstü bilgisayarında çalışan bir kadın; telefonu masada` },
      },
      {
        time: "16.40",
        title: "Sınava çalışanlara.",
        body: "Mola mandalina kadar sürsün, bir saat değil.",
        media: { ...img.study, alt: `Mutfak tezgâhında kırık beyaz ${n} ve bir mandalina, arkadaki odada ders çalışan bir öğrenci; telefonu masada` },
      },
      {
        time: "19.30",
        title: "Sofrada birbirini dinlemek isteyenlere.",
        body: `Bir ${n} evdeki herkese yeter. Buzdolabında durur, sofraya geçerken herkes telefonunu dokundurur.`,
        media: { ...img.dinner, alt: `Buzdolabının kapağında kiremit rengi ${n}, arkada akşam sofrasında ekmek paylaşan üç kuşak bir aile` },
      },
      {
        time: "23.15",
        title: "Uykusunu geri isteyenlere.",
        body: `Alarmın başucunda, ${n} koridorda. “Bir video daha” için artık yataktan kalkman gerekir.`,
        media: { ...img.sleep, alt: `Gece koridordaki konsolda lacivert ${n}, açık kapının ardında uyuyan bir adam; telefonu komodinde` },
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
      { label: "Telefon", body: "iOS 17 ve üzeri iPhone’lar, NFC’si olan Android 12 ve üzeri telefonlar." },
      { label: "Ev halkı", body: `Bir ${n} istediğin kadar telefonla çalışır. Herkes kendi listesini seçer.` },
      { label: "Acil durum", body: `Aramalar hiç kilitlenmez. Mesajlar, sen seçmediğin sürece açık kalır. ${n} yanında değilse uygulamada 5 acil açma hakkın var.` },
      { label: "Kararlılık", body: "Katı Mod açıkken uygulama silinerek kilit aşılamaz (iPhone)." },
      { label: "İade", body: "30 gün içinde, sebep sormadan." },
      { label: "Garanti", body: "2 yıl." },
    ],
    palmAlt: `Açık bir avucun ortasında duran kiremit rengi ${n}`,
  },

  waitlist: {
    title: "İlk partiden seninkini ayır.",
    body: "İlk üretim sınırlı sayıda. Listedekilere satış herkesten önce ve lansman fiyatından açılır. Şimdi ödeme yapmazsın.",
    perks: ["İlk 1.000 siparişte kargo ücretsiz", "30 gün koşulsuz iade", "2 yıl garanti"],
    colorLabel: "Rengin",
    colors: {
      kil: { name: "Kil", alt: `Kiremit rengi ${n}` },
      gece: { name: "Gece", alt: `Lacivert ${n}` },
      tebesir: { name: "Tebeşir", alt: `Kırık beyaz ${n}` },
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
        a: `Biz de denedik, o yüzden Katı Mod var. iPhone'da Katı mod açıkken oturum boyunca uygulamalar silinemez. Android'de Katı mod yok.`,
      },
      {
        q: `${n}’i kaybedersem telefonum kilitli mi kalır?`,
        a: `Hayır. Uygulamadaki 5 acil açma hakkından birini kullanırsın, bütün uygulamalar anında açılır. Yeni bir ${n} aldığında birkaç saniyede tanımlarsın.`,
      },
      {
        q: "Acil bir durumda ne olur?",
        a: "Aramalar hiç kilitlenmez. Mesajlar, sen seçmediğin sürece açık kalır. Kilitli bir uygulamaya o an ihtiyacın olursa acil açma hakkını kullanırsın. En fazla 5 hakkın olur, her ayın başında 1 hak geri gelir.",
      },
      {
        q: `Aynı işi neden ücretsiz bir uygulama yapmıyor?`,
        a: `Çünkü uygulamanın anahtarı da telefonun içinde. Canın istediğinde açması iki saniye sürer. ${n}’de anahtar fiziksel olarak başka yerde; karar verdiğin anla açabildiğin an arasına birkaç adım girer.`,
      },
      {
        q: "Hangi telefonlarla çalışır?",
        a: "iOS 17 ve üzeri çalışan iPhone’lar ile NFC özelliği olan Android 12 ve üzeri telefonlar.",
      },
      {
        q: "Bir evde birden fazla kişi kullanabilir mi?",
        a: `Evet. Tek bir ${n} istediğin kadar telefonla çalışır; iPhone ve Android aynı evde sorun olmaz. Herkes kendi kilit listesini seçer.`,
      },
      {
        q: "Abonelik ya da ek ücret var mı?",
        a: `Yok. ${n}’i bir kez alırsın, uygulama ücretsizdir ve bütün özellikleri içerir.`,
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
    draftNote: "Bu sayfa taslaktır. Yayına almadan önce bir hukukçuya kontrol ettir.",
    docs: {
      kvkk: {
        path: "kvkk",
        title: "KVKK aydınlatma metni",
        intro: `${n} olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu sıfatıyla kişisel verilerinizi aşağıda açıklanan amaçlarla işliyoruz.`,
        sections: [
          { heading: "İşlenen veriler", body: "Bekleme listesi formunda paylaştığınız ad ve e-posta adresiniz, renk tercihiniz ile onay tercihleriniz." },
          { heading: "İşleme amacı ve hukuki sebep", body: "Ürün satışa çıktığında sizi bilgilendirmek ve lansman avantajlarını iletmek. Ticari elektronik iletiler yalnızca ayrıca onay vermeniz halinde gönderilir." },
          { heading: "Aktarım", body: "Verileriniz, e-posta gönderim hizmeti aldığımız tedarikçilerle sınırlı olarak paylaşılabilir." },
          { heading: "Haklarınız", body: `KVKK’nın 11. maddesindeki haklarınızı kullanmak için ${site.email} adresine yazabilirsiniz.` },
        ],
      },
      gizlilik: {
        path: "gizlilik",
        title: "Gizlilik politikası",
        intro: `Bu politika, ${n} web sitesini ziyaret ettiğinizde hangi bilgilerin toplandığını ve nasıl kullanıldığını açıklar.`,
        sections: [
          { heading: "Toplanan bilgiler", body: "Formlarda paylaştığınız bilgiler ile onayınız varsa çerezler aracılığıyla toplanan kullanım verileri." },
          { heading: "İletişim", body: `Sorularınız için ${site.email} adresine yazabilirsiniz.` },
        ],
      },
      cerez: {
        path: "cerez",
        title: "Çerez politikası",
        intro: "Sitemiz, temel işlevler ve (onayınızla) reklam ölçümü için çerezler kullanır.",
        sections: [
          { heading: "Zorunlu çerezler", body: "Dil tercihin gibi sitenin çalışması için gerekli çerezlerdir ve kapatılamaz." },
          { heading: "Pazarlama çerezleri", body: "Meta Pixel ve Google Analytics gibi araçlar yalnızca onay vermeniz halinde çalışır. Tercihini sayfanın altındaki bağlantıdan değiştirebilirsin." },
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
