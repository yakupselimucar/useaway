import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrentDictionary, getCurrentLocale } from "@/i18n/current";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { APP_PAGES, pageHref } from "@/i18n/paths";
import { LegalDocument } from "@/components/legal/legal-document";
import { MarkdownPage } from "@/components/legal/markdown-page";

/** Her dil kendi okunaklı adreslerini üretir: site yasal metinleri ve mağaza sayfaları. */
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const { lang } = params;
  if (!hasLocale(lang)) return [];
  const dict = await getDictionary(lang);
  return [...Object.values(dict.legal.docs).map((d) => d.path), ...Object.values(APP_PAGES).map((p) => p[lang])].map(
    (doc) => ({ doc }),
  );
}

export const dynamicParams = false;

async function findPage(slug: string) {
  const lang = await getCurrentLocale();
  const appPage = Object.values(APP_PAGES).find((p) => p[lang] === slug);
  if (appPage) {
    const source = await readFile(join(process.cwd(), "src/content/pages", `${slug}.md`), "utf8");
    const title = source.match(/^# (.+)$/m)?.[1] ?? slug;
    const languages = Object.fromEntries(locales.map((l) => [l, pageHref(l, appPage.id)]));
    return { kind: "app" as const, source, title, alternates: { canonical: pageHref(lang, appPage.id), languages } };
  }

  const dict = await getCurrentDictionary();
  const doc = Object.values(dict.legal.docs).find((d) => d.path === slug);
  if (!doc) notFound();
  return { kind: "legal" as const, doc, draftNote: dict.legal.draftNote, title: doc.title, alternates: { canonical: `/${lang}/${doc.path}` } };
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const { title, alternates } = await findPage((await params).doc);
  return { title, alternates };
}

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const page = await findPage((await params).doc);
  return page.kind === "app" ? <MarkdownPage source={page.source} /> : <LegalDocument doc={page.doc} draftNote={page.draftNote} />;
}
