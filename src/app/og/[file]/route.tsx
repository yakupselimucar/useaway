import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_PATH, LOGO_VIEWBOX } from "@/components/layout/logo";
import { hasLocale, defaultLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * Her dil için paylaşım görseli (WhatsApp, X, LinkedIn önizlemeleri): kullanım fotoğrafı + slogan.
 * Adres bilerek `.png` ile biter: GitHub Pages dosya türünü uzantıdan anlar.
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((l) => ({ file: `${l}.png` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const lang = (await params).file.replace(/\.png$/, "");
  const dict = await getDictionary(hasLocale(lang) ? lang : defaultLocale);
  const photo = await readFile(join(process.cwd(), "public/images/paylasim.jpg"), "base64");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "white" }}>
        { }
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={1200} height={630} style={{ position: "absolute" }} />
        <div
          style={{
            position: "absolute",
            width: 1200,
            height: 630,
            display: "flex",
            background: "linear-gradient(90deg, rgba(20,27,40,0.82) 0%, rgba(20,27,40,0.5) 48%, rgba(20,27,40,0) 74%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 640 }}>
          <svg viewBox={LOGO_VIEWBOX} width={184} height={57}>
            <path d={LOGO_PATH} fill="white" fillRule="evenodd" />
          </svg>
          <div style={{ display: "flex", fontSize: 54, lineHeight: 1.08, letterSpacing: -2 }}>{dict.meta.tagline}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
