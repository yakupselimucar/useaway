import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrentDictionary, getCurrentLocale } from "@/i18n/current";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LegalDocument } from "@/components/legal/legal-document";

/** Her dil kendi okunaklı adreslerini üretir (bkz. sözlüklerdeki `legal.docs.*.path`). */
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!hasLocale(params.lang)) return [];
  const dict = await getDictionary(params.lang);
  return Object.values(dict.legal.docs).map(({ path }) => ({ doc: path }));
}

export const dynamicParams = false;

async function findDoc(path: string) {
  const dict = await getCurrentDictionary();
  const doc = Object.values(dict.legal.docs).find((d) => d.path === path);
  if (!doc) notFound();
  return doc;
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const [doc, lang] = await Promise.all([params.then((p) => findDoc(p.doc)), getCurrentLocale()]);
  return { title: doc.title, alternates: { canonical: `/${lang}/${doc.path}` } };
}

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  return <LegalDocument doc={await findDoc((await params).doc)} />;
}
