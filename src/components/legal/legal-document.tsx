import { site } from "@/config/site";
import type { Dictionary, LegalDoc } from "@/i18n/types";
import { fmt } from "@/i18n/config";

/** Yasal sayfaların ortak görünümü. Metinler sözlüklerdeki `legal.docs` altında. */
export function LegalDocument({ doc, legal }: { doc: LegalDoc; legal: Dictionary["legal"] }) {
  const { name, address } = site.seller;

  return (
    <article className="text-ink-soft">
      <h1 className="heading text-[clamp(2.5rem,5vw,3.5rem)] text-ink">{doc.title}</h1>
      <p className="mt-6 text-lg">{doc.intro}</p>
      {doc === legal.docs.kvkk && name && <p className="mt-4">{fmt(legal.seller, { seller: [name, address].filter(Boolean).join(", ") })}</p>}
      {doc.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="heading text-2xl text-ink">{s.heading}</h2>
          <p className="mt-3">{s.body}</p>
        </section>
      ))}
      <p className="mt-12 border-t border-line pt-6 text-[15px]">{legal.updated}</p>
    </article>
  );
}
