import type { LegalDoc } from "@/i18n/types";

/** Yasal sayfaların ortak görünümü. Metinler sözlüklerdeki `legal.docs` altında. */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <article className="text-ink-soft">
      <h1 className="heading text-[clamp(2.5rem,5vw,3.5rem)] text-ink">{doc.title}</h1>
      <p className="mt-6 text-lg">{doc.intro}</p>
      {doc.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="heading text-2xl text-ink">{s.heading}</h2>
          <p className="mt-3">{s.body}</p>
        </section>
      ))}
    </article>
  );
}
