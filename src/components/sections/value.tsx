"use client";

import { useId, useState } from "react";
import { fmt } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { Purchase } from "@/lib/purchase";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

type Props = { value: Dictionary["value"]; price: Dictionary["price"]; locale: string; purchase: Purchase };

const MIN = 10;
const MAX = 120;
const STEP = 5;

/**
 * Fiyatı geri kazanılan saate böler. Tutamak ürünün kendisi: away'i cetvelde
 * uzağa çektikçe geri aldığın süre uzar.
 */
export function Value({ value, price, locale, purchase }: Props) {
  const [minutes, setMinutes] = useState(30);
  const id = useId();

  const hours = (minutes * 365) / 60;
  const perHour = price.amount / hours;
  const number = (n: number, digits: number) =>
    new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
  const hoursText = number(Math.floor(hours), 0);
  const ratio = (minutes - MIN) / (MAX - MIN);

  return (
    <section data-tone="day" aria-labelledby="deger-baslik" className="overflow-hidden bg-haze">
      <Container className="py-24 md:py-36">
        <h2 id="deger-baslik" className="heading max-w-[13ch] text-[clamp(2.2rem,5vw,4.75rem)]">
          {value.title}
        </h2>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-2 lg:items-end lg:gap-24">
          <div>
            <div className="flex items-baseline justify-between gap-6">
              <label htmlFor={id} className="text-lg text-ink-soft md:text-xl">
                {value.body}
              </label>
              <output htmlFor={id} className="shrink-0 text-xl font-semibold tabular-nums md:text-2xl">
                {fmt(value.minutes, { n: minutes })}
              </output>
            </div>
            <div className="relative mt-6">
              <div aria-hidden className="absolute inset-x-[34px] top-1/2 flex -translate-y-1/2 items-center justify-between">
                {Array.from({ length: (MAX - MIN) / STEP + 1 }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "w-px transition-colors duration-200",
                      i % 2 === 0 ? "h-9" : "h-5",
                      i / ((MAX - MIN) / STEP) <= ratio ? "bg-signal-deep" : "bg-ink/35",
                    )}
                  />
                ))}
              </div>
              <input
                id={id}
                type="range"
                min={MIN}
                max={MAX}
                step={STEP}
                value={minutes}
                aria-label={value.slider}
                aria-valuetext={`${fmt(value.minutes, { n: minutes })}, ${fmt(value.yearly, { hours: hoursText })}`}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="disc-range relative"
              />
            </div>
          </div>

          <div>
            <p className="display text-[clamp(4.25rem,20vw,7rem)] whitespace-nowrap lg:text-[clamp(6rem,9.6vw,9.75rem)]">{fmt(value.yearly, { hours: hoursText })}</p>
            <p className="mt-3 text-lg text-ink-soft md:text-xl">{value.yearlyNote}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 border-t border-ink/25 pt-8 md:mt-20 md:pt-10">
          <div>
            <p className="heading text-[clamp(1.6rem,3vw,2.75rem)]">
              {fmt(value.perHour, { price: fmt(price.format, { n: number(perHour, perHour < 1 ? 2 : 1) }) })}
            </p>
            <p className="mt-2 text-lg text-ink-soft md:text-xl">{value.after}</p>
          </div>
          <ButtonLink href={purchase.href} size="lg">
            {purchase.label}
          </ButtonLink>
        </div>
        <p className="mt-8 max-w-[44rem] text-[15px] text-muted">{value.footnote}</p>
      </Container>
    </section>
  );
}
