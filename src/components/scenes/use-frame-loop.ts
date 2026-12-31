"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

/** Sekme arkadayken ya da kare atlandığında hareket sıçramasın diye bir karenin sayılan en uzun süresi (ms). */
const LONGEST = 100;

/** Öğe ekrandayken her ekran karesinde çağırır: `now` durmadan akan sahne saati, `dt` son kareden beri geçen süre. */
export function useFrameLoop(ref: RefObject<HTMLElement | null>, onFrame: (now: number, dt: number) => void) {
  const run = useEffectEvent(onFrame);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let last = 0;
    let clock = 0;
    const tick = (time: number) => {
      const dt = last ? Math.min(LONGEST, time - last) : 1000 / 60;
      last = time;
      clock += dt;
      run(clock, dt);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
