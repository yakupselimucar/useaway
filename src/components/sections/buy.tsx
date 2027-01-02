"use client";

import Image from "next/image";
import { useState } from "react";
import { fmt, type Locale } from "@/i18n/config";
import { site } from "@/config/site";
import type { ColorId, Dictionary } from "@/i18n/types";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Check } from "@/components/ui/icons";
import { trackCheckout } from "@/lib/analytics";
import { COLOR_IDS } from "@/lib/colors";
import { BUY_ID, onSale, storeLink } from "@/lib/purchase";
import { cn } from "@/lib/cn";
import { WaitlistForm } from "./waitlist-form";

type Props = { lang: Locale; waitlist: Dictionary["waitlist"]; sale: Dictionary["sale"]; price: Dictionary["price"]; kvkkHref: string; safetyHref: string };

const swatches: Record<ColorId, string> = { turuncu: "#f07238", gri: "#767d84", beyaz: "#f1f4f6" };

/**
 * Satın alma kutusu: renk seç, fiyatı gör.
 * Shopier bağlantısı varsa ödemeye geçer, yoksa bekleme listesine yazar.
 */
export function Buy({ lang, waitlist, sale, price, kvkkHref, safetyHref }: Props) {
  const [color, setColor] = useState<ColorId>("turuncu");
  const { shipDays, colors: storeColors } = site.shopier;
  const copy = onSale ? sale : waitlist;
  const perks = onSale && shipDays ? [fmt(sale.shipping, { days: shipDays }), ...waitlist.perks] : waitlist.perks;

  const picker = (
    <fieldset>
      <legend className="text-[17px] font-semibold">
        {waitlist.colorLabel}: {waitlist.colors[color].name}
      </legend>
      <div className="mt-3 flex gap-4">
        {COLOR_IDS.map((c) => (
          <label key={c} className="relative cursor-pointer">
            <input
              type="radio"
              name="color"
              value={c}
              checked={c === color}
              onChange={() => setColor(c)}
              className="peer absolute inset-0 cursor-pointer appearance-none rounded-full"
            />
            <span
              className={cn(
                "pointer-events-none block size-11 rounded-full ring-1 ring-ink/20 ring-inset",
                "outline-2 outline-offset-3 outline-transparent transition-[outline-color] duration-200 peer-checked:outline-ink",
              )}
              style={{ background: swatches[c] }}
            />
            <span className="sr-only">{waitlist.colors[c].name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <section id={BUY_ID} data-tone="day" aria-labelledby="liste-baslik" className="scroll-mt-0 overflow-hidden bg-haze-deep">
      <Container className="grid items-center gap-x-16 pt-20 pb-20 md:pb-28 side:grid-cols-[1.15fr_1fr] short:gap-x-8 short:pt-24 lg:pt-28">
        <div className="relative -mx-5 aspect-[1.23] md:mx-0 side:-ml-24 short:-ml-14">
          {COLOR_IDS.map((c) => (
            <Image
              key={c}
              src={`/images/renk-${c}.webp`}
              alt={c === color ? waitlist.colors[c].alt : ""}
              fill
              sizes="(min-width: 1024px) 85vw, 145vw"
              className={cn("scale-[1.45] object-contain transition-opacity duration-500 ease-out-soft", c === color ? "opacity-100" : "opacity-0")}
            />
          ))}
        </div>

        <div className="max-w-[36rem]">
          <h2 id="liste-baslik" className="heading text-[clamp(2.1rem,4vw,3.75rem)]">
            {copy.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{copy.body}</p>

          <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[2.5rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">{price.current}</span>
            <span className="text-[17px] text-ink-soft">{price.after}</span>
          </p>

          {onSale ? (
            <div className="mt-8">
              {picker}
              <ButtonLink
                href={storeLink(color) ?? undefined}
                size="lg"
                className="mt-8 w-full"
                onClick={() => trackCheckout({ content_name: site.name, content_category: color, value: price.amount, currency: price.currency })}
              >
                {sale.button}
              </ButtonLink>
              {!storeColors[color] && (
                <p aria-live="polite" className="mt-3 text-[15px] text-ink-soft">
                  {fmt(sale.pickColor, { color: waitlist.colors[color].name })}
                </p>
              )}
            </div>
          ) : (
            <WaitlistForm lang={lang} form={waitlist.form} errors={waitlist.errors} kvkkHref={kvkkHref}>
              {picker}
            </WaitlistForm>
          )}

          <ul className="mt-8 space-y-2 border-t border-ink/20 pt-6 text-[17px] text-ink-soft">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Check className="mt-1 shrink-0 text-ink" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[15px] leading-snug text-ink-soft">
            {waitlist.safety}{" "}
            <a href={safetyHref} className="-my-2.5 inline-block py-2.5 text-ink underline underline-offset-2">
              {waitlist.safetyLink}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
