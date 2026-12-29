import type { Dictionary } from "@/i18n/types";
import { Container } from "@/components/ui/container";

/** Ziyaretçinin zaten denediği yollar ve neden tutmadıkları; son satır away. */
export function Tried({ tried }: { tried: Dictionary["tried"] }) {
  return (
    <section data-tone="day" aria-labelledby="denedin-baslik" className="bg-paper">
      <Container className="py-24 md:py-36">
        <h2 id="denedin-baslik" className="heading max-w-[14ch] text-[clamp(2.2rem,5vw,4.75rem)]">
          {tried.title}
        </h2>
        <dl className="mt-12 md:mt-20">
          {tried.rows.map((r) => (
            <div key={r.method} className="grid gap-x-10 gap-y-1.5 border-t border-line py-6 md:grid-cols-2 md:py-8">
              <dt className="text-xl font-semibold tracking-[-0.02em] text-muted md:text-[1.75rem]">{r.method}</dt>
              <dd className="max-w-[34rem] text-lg leading-snug text-ink-soft md:text-[1.375rem]">{r.why}</dd>
            </div>
          ))}
          <div className="grid items-center gap-x-10 gap-y-3 border-t-2 border-ink pt-8 md:grid-cols-2 md:pt-12">
            <dt className="flex items-center gap-4 text-[2.75rem] leading-none font-bold tracking-[-0.045em] md:gap-6 md:text-[5rem]">
              {/* eslint-disable-next-line @next/next/no-img-element -- 7 KB'lık hazır WebP; yeniden boyutlandırmaya gerek yok */}
              <img src="/images/disk.webp" alt="" width={192} height={192} loading="lazy" className="size-14 md:size-24" />
              {tried.answer.method}
            </dt>
            <dd className="heading max-w-[24ch] text-2xl md:text-[2.25rem]">{tried.answer.why}</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
