import Image from "next/image";
import { img } from "@/i18n/media";
import type { Dictionary } from "@/i18n/types";
import { Container } from "@/components/ui/container";

/** Satın almadan önceki itirazların kısa cevapları; ürün künyesi gibi okunur. */
export function Facts({ facts }: { facts: Dictionary["facts"] }) {
  return (
    <section data-tone="day" aria-labelledby="kunye-baslik" className="bg-paper">
      <div className="grid side:grid-cols-[1fr_1.15fr]">
        <div className="relative aspect-[5/4] side:aspect-auto side:min-h-full short:sticky short:top-0 short:h-svh short:min-h-0">
          <div className="absolute inset-0">
            <Image src={img.palm} alt={facts.palmAlt} fill sizes="(min-width: 1024px) 130vw, 145vw" className="object-cover object-[78%_50%]" />
          </div>
        </div>
        <Container className="py-16 md:py-28 lg:px-20">
          <h2 id="kunye-baslik" className="heading max-w-[15ch] text-[clamp(2.1rem,3.6vw,3.5rem)]">
            {facts.title}
          </h2>
          <dl className="mt-10 md:mt-14">
            {facts.rows.map((r) => (
              <div key={r.label} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr]">
                <dt className="text-lg font-semibold">{r.label}</dt>
                <dd className="max-w-[30rem] text-lg leading-snug text-ink-soft">{r.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
