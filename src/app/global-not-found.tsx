import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Logo } from "@/components/layout/logo";
import { buttonClass } from "@/components/ui/button";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin", "latin-ext"], display: "swap" });

export const metadata: Metadata = { title: "404 | away" };

/** Tek dosyalık 404 (`out/404.html`): ziyaretçinin dili bilinmediği için iki dil birlikte yazılır. */
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={figtree.variable}>
      <body>
        <main className="grid min-h-svh place-items-center bg-haze px-5 py-16 text-center">
          <div className="flex max-w-lg flex-col items-center">
            <Logo />
            <h1 className="display mt-12 text-[clamp(2.5rem,6vw,4rem)]">Bu sayfa uzakta.</h1>
            <p lang="en" className="mt-4 text-lg text-ink-soft">
              This page is away.
            </p>
            {/* Düz bağlantı: kök adres statik yönlendirme dosyası, Next rotası değil. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className={buttonClass("dark", "lg", "mt-10")}>
              Ana sayfa · Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
