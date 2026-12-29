"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { Purchase } from "@/lib/purchase";
import { ButtonLink } from "@/components/ui/button";
import { Close, Menu } from "@/components/ui/icons";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

/** Altındaki bölümün zemini: açılış fotoğrafı, gece ya da gündüz. */
type Tone = "photo" | "night" | "day";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  ui: Dictionary["ui"];
  price: string;
  purchase: Purchase;
  languageLabel: string;
};

/**
 * Sayfa boyunca üstte kalan ürün çubuğu: ad, bölümler, fiyat ve tek eylem.
 * Rengi, altından geçen bölümün `data-tone` değerine uyar.
 */
export function ProductBar({ lang, nav, ui, price, purchase, languageLabel }: Props) {
  const [tone, setTone] = useState<Tone>("photo");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      for (const el of document.querySelectorAll<HTMLElement>("[data-tone]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 32 && r.bottom > 32) {
          setTone(el.dataset.tone as Tone);
          return;
        }
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    // Dokunma sahnesi kaydırma durduktan sonra da geceden gündüze dönebilir.
    const observer = new MutationObserver(queue);
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-tone"] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const night = tone === "night" && !open;

  // Telefonun durum çubuğu ve sayfanın ucundan taşan alan da sahnenin rengini alır.
  useEffect(() => {
    document.documentElement.dataset.ton = night ? "night" : "day";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", night ? "#141b28" : "#e4e9ed");
  }, [night]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,color] duration-500 ease-out-soft",
        night ? "bg-dusk/70 text-paper backdrop-blur-xl" : "text-ink",
        !night && (tone === "photo" && !open ? "bg-transparent" : "bg-haze/80 backdrop-blur-xl"),
        open && "bg-haze",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-6 px-5 md:px-10">
        <a href={`/${lang}`} aria-label={ui.homeLabel} className="flex h-11 shrink-0 items-center">
          <Logo />
        </a>

        <nav aria-label={ui.mainMenu} className="mx-auto hidden gap-8 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-[15px] font-medium underline-offset-[6px] hover:underline">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 md:gap-4 lg:ml-0">
          <LanguageSwitcher lang={lang} label={languageLabel} className="hidden sm:flex" />
          <p className="hidden text-[15px] font-semibold tabular-nums min-[380px]:block">{price}</p>
          <ButtonLink href={purchase.href} size="sm">
            {purchase.short}
          </ButtonLink>
          <button
            type="button"
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            aria-expanded={open}
            aria-controls="mobil-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div
        id="mobil-menu"
        className={cn(
          "absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain bg-haze px-5 pt-6 pb-10 md:px-10 short:pt-2 short:pb-4 text-ink transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label={ui.mainMenu} className="flex flex-col gap-2">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="heading py-2 text-4xl short:py-1.5 short:text-3xl">
              {item.label}
            </a>
          ))}
        </nav>
        <LanguageSwitcher lang={lang} label={languageLabel} className="mt-auto self-start" />
      </div>
    </header>
  );
}
