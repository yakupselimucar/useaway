"use client";

import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/types";
import { formatClock, interpolate, parseClock, type Stops } from "@/lib/scene";
import { cn } from "@/lib/cn";
import { Steps } from "./steps";
import { useSceneProgress } from "./use-scene-progress";

type Props = {
  moments: { time: string; title: string; body: string }[];
  /** Her saatin fotoğrafı; sunucuda hazırlanır. */
  photos: ReactNode[];
  separator: Dictionary["clockSeparator"];
  label: string;
};

/**
 * Kimler için: gece sahnesindeki saatin aynısı, bu kez günü anlatıyor.
 * Saat iki an arasında hızla döner, her anda durup bekler.
 */
export function DayScene({ moments, photos, separator, label }: Props) {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const count = moments.length;

  const stops = useMemo<Stops>(
    () =>
      moments.flatMap((m, i) => {
        const t = parseClock(m.time);
        const from = i / count;
        const pad = 0.2 / count;
        return [[from + (i ? pad : 0), t] as const, [from + 1 / count - pad, t] as const];
      }),
    [moments, count],
  );

  useSceneProgress(root, (p) => {
    if (clock.current) clock.current.textContent = formatClock(interpolate(p, stops), separator);
    setStep(Math.min(count - 1, Math.floor(p * count)));
  });

  return (
    <section ref={root} data-scene data-tone="night" aria-label={label} className="scene bg-dusk text-white" style={{ "--adim": count + 0.4 } as CSSProperties}>
      <div className="scene-stage">
        <div className="relative h-svh">
          {photos.map((photo, i) => (
            <div
              key={moments[i]?.time}
              className={cn("absolute inset-0 transition-opacity duration-700 ease-out-soft", i === step ? "opacity-100" : "opacity-0")}
            >
              {photo}
            </div>
          ))}
          <div aria-hidden className={cn(
              "absolute inset-0 bg-[linear-gradient(to_top,rgb(13_18_28/0.9),rgb(13_18_28/0.6)_28%,transparent_52%)]",
              // Geniş ekranda karartma yalnız yazının köşesinde; sağdaki ürün kendi ışığında kalır.
              "wide:bg-[radial-gradient(82%_78%_at_0%_100%,rgb(13_18_28/0.94),rgb(13_18_28/0.76)_48%,transparent)]",
            )} />

          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-7 wide:flex wide:items-end wide:gap-[3vw] md:px-10 wide:pb-14 short:pb-6">
            <span ref={clock} aria-hidden className="clock block text-[14.5vw] wide:w-[2.62em] wide:shrink-0 wide:text-[min(9vw,17svh)]">
              {moments[0]?.time}
            </span>
            <Steps
              active={step}
              className="mt-4 wide:mt-0 wide:w-[24vw] wide:items-end short:w-[33vw]"
              items={moments.map((m) => ({
                key: m.time,
                content: (
                  <>
                    <h3 className="heading max-w-[20ch] text-[1.7rem] wide:text-[clamp(1.6rem,2.3vw,2.4rem)] short:text-[1.35rem]">
                      <span className="sr-only">{m.time}: </span>
                      {m.title}
                    </h3>
                    <p className="mt-2.5 max-w-[34rem] text-[17px] leading-snug text-white/90 wide:text-lg short:mt-1.5 short:text-[15px]">{m.body}</p>
                  </>
                ),
              }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
