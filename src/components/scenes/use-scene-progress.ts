"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";
import { clamp } from "@/lib/scene";

/**
 * Sahnenin neresinde olduğumuzu (0–1) kaydırma sırasında bildirir.
 * Kaydırmaya karışmaz, yalnız okur; React'i de her karede yeniden çizdirmez.
 */
export function useSceneProgress(ref: RefObject<HTMLElement | null>, onProgress: (p: number) => void) {
  const report = useEffectEvent(onProgress);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      // Pencere değil yapışan kare ölçülür: telefon tarayıcısının çubuğu açılıp kapanınca ilerleme sıçramaz.
      const travel = r.height - (el.firstElementChild?.clientHeight ?? window.innerHeight);
      if (r.bottom < -window.innerHeight || r.top > window.innerHeight * 2 || travel <= 0) return;
      report(clamp(-r.top / travel));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ref]);
}
