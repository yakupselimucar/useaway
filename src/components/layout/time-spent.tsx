"use client";

import { useEffect, useRef, useState } from "react";
import { fmt } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/** Sayfada geçen gerçek süre. Ziyaretçi sayfanın sonuna gelince bir kez okunur; hiçbir yere gönderilmez. */
export function TimeSpent({ footer }: { footer: Dictionary["footer"] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) setSeconds(Math.round(performance.now() / 1000));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const m = Math.floor((seconds ?? 0) / 60);
  const s = (seconds ?? 0) % 60;
  const time = [m > 0 && `${m} ${footer.minutes}`, `${s} ${footer.seconds}`].filter(Boolean).join(" ");

  return (
    <p ref={ref} className="heading max-w-[17ch] text-[clamp(2.4rem,6.4vw,6.5rem)] tabular-nums">
      {seconds !== null && <>{fmt(footer.spent, { time })} </>}
      {footer.rest}
    </p>
  );
}
