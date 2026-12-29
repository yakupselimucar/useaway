"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/types";
import { OPEN_CONSENT_EVENT, readConsent, writeConsent, type Consent } from "@/lib/consent";
import { Button } from "@/components/ui/button";
import { isAppPage } from "@/i18n/paths";
import { cn } from "@/lib/cn";

type Props = { dict: Dictionary["cookie"]; policyHref: string };

/**
 * KVKK'ya uygun çerez bandı: "Kabul et" ve "Sadece zorunlu" eşit ağırlıkta,
 * hiçbir şey önceden işaretli değil. Onay verilmeden pazarlama araçları yüklenmez.
 */
export function CookieConsent({ dict, policyHref }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Mağazaların açtığı sayfalarda bant metnin üstüne binmesin; alt menüdeki bağlantıdan yine açılır.
    if (readConsent() !== null || isAppPage(pathname)) return;
    // İlk ekrandaki butonu kapatmasın diye bant, ziyaretçi açılışı geçince sorar.
    // O ana kadar onay yok sayılır, pazarlama aracı yüklenmez.
    const ask = () => {
      if (window.scrollY < window.innerHeight * 0.7) return;
      window.removeEventListener("scroll", ask);
      setOpen(true);
    };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    return () => window.removeEventListener("scroll", ask);
  }, [pathname]);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const choose = (value: Consent) => {
    writeConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cerez-baslik"
      aria-hidden={!open}
      className={cn(
        "fixed bottom-3 left-3 z-[60] w-[calc(100%-1.5rem)] max-w-[400px] rounded-2xl bg-paper p-4 md:p-5 text-ink shadow-[0_24px_60px_-20px_rgb(16_21_31/0.45)]",
        "transition-all duration-500 ease-out-soft md:bottom-5 md:left-5",
        open ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0",
      )}
    >
      <p id="cerez-baslik" className="text-[17px] font-semibold">
        {dict.title}
      </p>
      <p className="mt-1.5 text-[15px] leading-snug text-ink-soft">
        {dict.body}{" "}
        <Link href={policyHref} className="text-ink underline underline-offset-2">
          {dict.policy}
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 md:mt-4 gap-2">
        <Button variant="outline" size="sm" onClick={() => choose("denied")} className="px-3" tabIndex={open ? 0 : -1}>
          {dict.reject}
        </Button>
        <Button variant="outline" size="sm" onClick={() => choose("granted")} className="px-3" tabIndex={open ? 0 : -1}>
          {dict.accept}
        </Button>
      </div>
    </div>
  );
}

/** Footer'daki "Çerez tercihin" bağlantısı: bandı yeniden açar. */
export function CookieSettingsButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      {children}
    </button>
  );
}
