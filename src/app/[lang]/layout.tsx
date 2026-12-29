import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Figtree } from "next/font/google";
import { site } from "@/config/site";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { Analytics } from "@/components/layout/analytics";
import "../globals.css";

/*
 * Figtree: cihaza oyulan "away" yazısıyla aynı yuvarlak, açık harf yapısı.
 * Eşit genişlikte rakamları saat sahneleri için şart; Türkçe karakterler için latin-ext dahil.
 */
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s | ${site.name}` },
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/" },
    },
    openGraph: {
      type: "website",
      locale: dict.meta.ogLocale,
      siteName: site.name,
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      images: [{ url: `/og/${lang}.png`, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description, images: [`/og/${lang}.png`] },
  };
}

export const viewport: Viewport = { themeColor: "#e4e9ed" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={figtree.variable}>
      <body>
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          {dict.ui.skipToContent}
        </a>
        {children}
        <CookieConsent dict={dict.cookie} policyHref={`/${lang}/${dict.legal.docs.cerez.path}`} />
        <Analytics />
      </body>
    </html>
  );
}
