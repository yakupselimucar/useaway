import type { Dictionary } from "@/i18n/types";
import { site } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Plus } from "@/components/ui/icons";

type Props = { faq: Dictionary["faq"]; items: Dictionary["faq"]["items"] };

/**
 * SSS. Yerel `<details>` kullanıldığı için JavaScript olmadan da çalışır,
 * klavye ve ekran okuyucu desteği tarayıcıdan gelir.
 */
export function Faq({ faq, items }: Props) {
  return (
    <section id="sss" data-tone="day" aria-labelledby="sss-baslik" className="scroll-mt-0 bg-paper">
      <Container className="grid gap-10 py-24 md:py-36 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 id="sss-baslik" className="heading text-[clamp(2.2rem,5vw,4.75rem)]">
            {faq.title}
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            {faq.notFound}{" "}
            <a href={`mailto:${site.email}`} className="-my-2.5 inline-block py-2.5 font-semibold text-ink underline underline-offset-4">
              {faq.contact}
            </a>
          </p>
        </div>

        <div className="border-t border-line">
          {items.map((f) => (
            <details key={f.q} name="sss" className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold tracking-[-0.015em] md:text-[1.375rem] [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus width={22} height={22} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-[42rem] pb-7 text-lg leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
