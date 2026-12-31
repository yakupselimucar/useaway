import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";

/** `**kalın**`, `[bağlantı](adres)` ve e-posta adresleri. */
const INLINE = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|([\w.+-]+@[\w-]+\.[a-z]{2,})/g;
/** Yalnız bağlantılardan oluşan satır: buton olarak basılır. */
const BUTTONS = /^(\[[^\]]+\]\([^)]+\)\s*)+$/;
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const linkClass = "text-ink underline underline-offset-2 break-words";

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const [all, bold, label, href, email] = m;
    out.push(text.slice(last, m.index));
    if (bold) out.push(<strong key={m.index} className="font-semibold text-ink">{inline(bold)}</strong>);
    else if (label) out.push(<a key={m.index} href={href} className={linkClass}>{label}</a>);
    else out.push(<a key={m.index} href={`mailto:${email}`} className={linkClass}>{email}</a>);
    last = m.index + all.length;
  }
  out.push(text.slice(last));
  return out;
}

/**
 * Mağaza sayfalarının metni. Metin dosyadan aynen basılır; yalnız kullanılan biçimler desteklenir:
 * `#`, `##`, `###`, `-` listesi, paragraf ve yalnız bağlantılardan oluşan buton satırı.
 */
export function MarkdownPage({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);

  return (
    <article className="text-ink-soft">
      {blocks.map((block, i) => {
        if (block.startsWith("### ")) return <h3 key={i} className="mt-8 text-lg font-semibold text-ink">{inline(block.slice(4))}</h3>;
        if (block.startsWith("## ")) return <h2 key={i} className="heading mt-12 text-2xl text-ink">{inline(block.slice(3))}</h2>;
        if (block.startsWith("# ")) return <h1 key={i} className="heading text-[clamp(2.25rem,5vw,3.5rem)] text-ink">{inline(block.slice(2))}</h1>;
        if (block.startsWith("- "))
          return (
            <ul key={i} className="mt-4 list-disc space-y-2 pl-5">
              {block.split("\n").map((line) => <li key={line}>{inline(line.slice(2))}</li>)}
            </ul>
          );
        if (BUTTONS.test(block))
          return (
            <p key={i} className="mt-6 flex flex-wrap gap-3">
              {[...block.matchAll(LINK)].map(([, label, href]) => (
                <ButtonLink key={href} href={href} variant="dark" size="lg">{label}</ButtonLink>
              ))}
            </p>
          );
        return <p key={i} className="mt-4 leading-relaxed">{inline(block)}</p>;
      })}
    </article>
  );
}
