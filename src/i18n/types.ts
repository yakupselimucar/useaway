import type { Photo } from "@/lib/images";

/**
 * Bir dilin sitede gösterilen tüm metinleri.
 * Her sözlük bu tipe uymak zorunda; bir dilde eksik alan varsa derleme hata verir.
 * Metinlerde `{n}`, `{hours}` gibi yer tutucular `fmt()` ile doldurulur.
 */

export type Link = { label: string; href: string };

export type LegalSlug = "kvkk" | "gizlilik" | "cerez" | "guvenlik";

export type LegalDoc = {
  /** Adres çubuğunda görünen yol (örn. "privacy"). */
  path: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

/** Kaydırma sahnelerindeki tek adım: kısa bir cümle ve altına bir açıklama. */
export type Step = { title: string; body: string };

export type ColorId = "turuncu" | "gri" | "beyaz";

export type Dictionary = {
  meta: { title: string; description: string; tagline: string; ogLocale: string };
  language: { name: string; short: string; switchLabel: string };

  /** `buy` metinleri yalnız Shopier bağlantısı yazılınca kullanılır. */
  cta: { join: string; joinShort: string; buy: string };
  price: {
    /** Hesaplayıcının kullandığı sayı. */
    amount: number;
    /** ISO para birimi; Shopier'de tahsil edilen para. */
    currency: "TRY";
    /** `{n}` sayının yazılacağı yer. */
    format: string;
    current: string;
    launch: string;
    after: string;
  };
  /** Saat ayırıcı: "22.14" / "22:14". */
  clockSeparator: "." | ":";
  numberLocale: string;
  nav: Link[];

  ui: {
    openMenu: string;
    closeMenu: string;
    mainMenu: string;
    homeLabel: string;
    skipToContent: string;
  };

  hero: {
    /** İki cümle fotoğrafta birbirinden uzak durur; mesafe başlığın kendisinde. */
    near: string;
    far: string;
    body: string;
    how: string;
    note: string;
    media: Photo;
  };

  /** Ziyaretçi kaydırdıkça ilerleyen gece saati. */
  night: { steps: { time: string; text: string }[]; end: { time: string; title: string; body: string } };

  /** Telefonun away'e dokunduğu sahne. */
  tap: {
    label: string;
    steps: Step[];
    /** Telefondaki uygulama ekranı. Metinler uygulamanın kendi kataloglarından (`src/i18n/locales`) aynen alınır. */
    app: {
      time: string;
      wordmark: string;
      name: string;
      streak: number;
      streakLabel: string;
      today: string;
      /** Sayı ve birim çiftleri: 1 sa 25 dk. */
      duration: [string, string][];
      awayToday: string;
      hold: string;
      mode: string;
      modeSummary: string;
      focusing: string;
      locked: string;
      started: string;
      endHint: string;
      end: string;
      emergency: string;
      tabs: [string, string, string, string];
      /** iOS'un NFC penceresi. */
      sheet: { title: string; prompt: string; done: string; cancel: string };
    };
  };

  /** Cihazın döndüğü sahne. Adım sırası render pozlarıyla aynı: önden, üstten, yandan (ölçüler), dik (mıknatıs). */
  product: { label: string; steps: Step[]; diameter: string; height: string };

  /** Kimler için: bir günün dört saati. */
  day: { title: string; body: string; moments: { time: string; title: string; body: string; media: Photo }[] };

  tried: { title: string; rows: { method: string; why: string }[]; answer: { method: string; why: string } };

  value: {
    title: string;
    body: string;
    slider: string;
    /** `{n}` dakika. */
    minutes: string;
    /** `{hours}` saat. */
    yearly: string;
    yearlyNote: string;
    /** `{price}` saat başına ücret. */
    perHour: string;
    after: string;
    footnote: string;
  };

  facts: { title: string; rows: { label: string; body: string }[]; palmAlt: string };

  waitlist: {
    title: string;
    body: string;
    perks: string[];
    /** Satın alma kutusunun altındaki kısa güvenlik uyarısı; `safetyLink` ayrıntı sayfasına gider. */
    safety: string;
    safetyLink: string;
    colorLabel: string;
    colors: Record<ColorId, { name: string; alt: string }>;
    form: {
      name: string;
      email: string;
      kvkkLink: string;
      kvkkText: string;
      marketing: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      shareTitle: string;
      shareText: string;
      copyLink: string;
      copied: string;
      honeypot: string;
    };
    errors: {
      name: string;
      nameLong: string;
      email: string;
      kvkk: string;
      generic: string;
      server: string;
    };
  };

  /** Satış açıkken bekleme listesi formunun yerine geçen metinler. */
  sale: {
    title: string;
    body: string;
    button: string;
    /** Tek ürün bağlantısı varken: Shopier'de de renk seçilmesi gerektiğini söyler. `{color}` */
    pickColor: string;
    /** `{days}` iş günü. */
    shipping: string;
    /** Teslimat sorusunun satış açıkken görünen cevabı; süre belli değilse soru gizlenir. `{days}` */
    faqShipping: string;
  };

  faq: { title: string; notFound: string; contact: string; items: { q: string; a: string }[]; shipping: { q: string; a: string } };

  footer: {
    /** `{time}` bu sayfada geçen süre. */
    spent: string;
    minutes: string;
    seconds: string;
    rest: string;
    support: Link[];
    legalTitle: string;
    supportTitle: string;
    supportPage: string;
    appPrivacy: string;
    socialTitle: string;
    rights: string;
    madeIn: string;
  };

  cookie: { title: string; body: string; accept: string; reject: string; policy: string };

  legal: {
    /** Sayfaların altındaki tarih; metin değişince elle güncellenir. */
    updated: string;
    /** Satıcı bilgisi (`site.seller`) dolunca KVKK metninin başında görünür. */
    seller: string;
    docs: Record<LegalSlug, LegalDoc>;
  };

  notFound: { title: string; body: string; cta: string };
};
