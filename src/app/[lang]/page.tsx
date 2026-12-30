import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { fmt, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Dictionary } from "@/i18n/types";
import { getPurchase, onSale } from "@/lib/purchase";
import { ProductBar } from "@/components/layout/product-bar";
import { Footer } from "@/components/layout/footer";
import { ArtPhoto } from "@/components/ui/art-photo";
import { Hero } from "@/components/scenes/hero";
import { ClockScene } from "@/components/scenes/clock-scene";
import { TapScene } from "@/components/scenes/tap-scene";
import { ProductScene } from "@/components/scenes/product-scene";
import { DayScene } from "@/components/scenes/day-scene";
import { DayIntro } from "@/components/sections/day-intro";
import { Tried } from "@/components/sections/tried";
import { Value } from "@/components/sections/value";
import { Facts } from "@/components/sections/facts";
import { Buy } from "@/components/sections/buy";
import { Faq } from "@/components/sections/faq";

/** "Ne zaman elimde olur?" Satış açıkken süre belli değilse söz vermemek için soru hiç gösterilmez. */
function shippingQuestion({ faq, sale }: Dictionary): Dictionary["faq"]["items"] {
  if (!onSale) return [faq.shipping];
  const days = site.shopier.shipDays;
  return days ? [{ q: faq.shipping.q, a: fmt(sale.faqShipping, { days }) }] : [];
}

/**
 * Tek ürün, tek hikâye. Sıra bir satış konuşmasını izler:
 * fikir, dert, çözüm, ürün, kimin için, neden bu, kaça geliyor, güvence, satın alma, sorular.
 */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const purchase = getPurchase(lang, dict.cta);
  const faqItems = [...dict.faq.items, ...shippingQuestion(dict)];

  /** Arama motorları için yapılandırılmış veri (ürün + SSS). */
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: site.name,
      description: dict.meta.description,
      image: `${site.url}/images/acilis.jpg`,
      brand: { "@type": "Brand", name: site.name },
      ...(onSale && {
        offers: {
          "@type": "Offer",
          price: dict.price.amount,
          priceCurrency: dict.price.currency,
          availability: "https://schema.org/InStock",
          url: `${site.url}/${lang}`,
        },
      }),
      // Uydurma puan (aggregateRating) eklenmez; gerçek yorumlar olunca eklenebilir.
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProductBar
        lang={lang}
        nav={dict.nav}
        ui={dict.ui}
        price={dict.price.current}
        purchase={purchase}
        languageLabel={dict.language.switchLabel}
      />
      <main id="icerik">
        <Hero hero={dict.hero} purchase={purchase} />
        <ClockScene night={dict.night} separator={dict.clockSeparator} />
        <TapScene tap={dict.tap} />
        <ProductScene product={dict.product} />
        <DayIntro day={dict.day} />
        <DayScene
          label={dict.day.title}
          separator={dict.clockSeparator}
          moments={dict.day.moments.map(({ time, title, body }) => ({ time, title, body }))}
          photos={dict.day.moments.map((m) => (
            <ArtPhoto key={m.time} photo={m.media} />
          ))}
        />
        <Tried tried={dict.tried} />
        <Value value={dict.value} price={dict.price} locale={dict.numberLocale} purchase={purchase} />
        <Facts facts={dict.facts} />
        <Buy
          lang={lang}
          waitlist={dict.waitlist}
          sale={dict.sale}
          price={dict.price}
          kvkkHref={`/${lang}/${dict.legal.docs.kvkk.path}`}
          safetyHref={`/${lang}/${dict.legal.docs.guvenlik.path}/`}
        />
        <Faq faq={dict.faq} items={faqItems} />
      </main>
      <Footer lang={lang} dict={dict} closing />
    </>
  );
}
