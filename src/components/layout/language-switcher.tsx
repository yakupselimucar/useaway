"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, rememberLocale, type Locale } from "@/i18n/config";
import { translatePath } from "@/i18n/paths";
import { cn } from "@/lib/cn";

type Props = { lang: Locale; label: string; className?: string };

/**
 * TR / EN seçici. Aynı sayfanın diğer dildeki karşılığına gider ve
 * seçimi bir yıl boyunca hatırlar (bkz. `public/index.html`). Bulunduğu yerin rengini alır.
 */
export function LanguageSwitcher({ lang, label, className }: Props) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={cn("-mx-2 flex items-center text-[15px] font-medium", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={translatePath(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          aria-label={localeNames[l].name}
          onClick={() => rememberLocale(l)}
          className={cn("grid size-11 place-items-center underline-offset-[6px]", l === lang ? "underline" : "opacity-75 hover:opacity-100")}
        >
          {localeNames[l].short}
        </Link>
      ))}
    </nav>
  );
}
