"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/i18n/types";
import { formatClock, interpolate, parseClock, type Stops } from "@/lib/scene";
import { cn } from "@/lib/cn";
import { Steps } from "./steps";
import { Ticks } from "./ticks";
import { useSceneProgress } from "./use-scene-progress";

type Props = { night: Dictionary["night"]; separator: string };

/** Akıştaki gönderi iskeletleri: [görsel yüksekliği, tonu, video mu]. */
const POSTS = [
  [420, "#2a3650", true],
  [230, "#33405c", false],
  [360, "#263149", true],
  [180, "#3a4663", false],
  [440, "#2c3850", true],
  [260, "#222d43", false],
] as const;

/**
 * Ziyaretçi kaydırdıkça saat ilerler, yanda akış akar. Akış döngüde döndüğü için hiç bitmez:
 * anlattığımız şeyi, anlattığımız anda parmağının altında yaşatır.
 */
export function ClockScene({ night, separator }: Props) {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  const all = useMemo(() => [...night.steps, { time: night.end.time, text: night.end.title }], [night]);
  const count = all.length;
  const stops = useMemo<Stops>(() => {
    const start = parseClock(all[0]?.time ?? "0.0");
    // Gece yarısını geçen saatler ertesi güne sayılır; duraklar eşit aralıklı.
    return all.map((s, i) => {
      const m = parseClock(s.time);
      return [(i / count) * 1.04, m < start ? m + 1440 : m] as const;
    });
  }, [all, count]);

  useSceneProgress(root, (p) => {
    if (clock.current) clock.current.textContent = formatClock(interpolate(p, stops), separator);
    if (feed.current) {
      const loop = feed.current.scrollHeight / 2;
      feed.current.style.transform = `translate3d(0,${-((p * loop * 2.6) % loop)}px,0)`;
    }
    setStep(Math.min(count - 1, Math.floor(p * count)));
  });

  return (
    <section
      ref={root}
      data-scene
      data-tone="night"
      aria-label={night.end.title}
      className="scene bg-dusk text-haze"
      style={{ "--adim": count } as CSSProperties}
    >
      <div className="scene-stage">
        <div aria-hidden className="fade-y absolute inset-y-0 right-0 w-full opacity-30 wide:right-[9%] wide:w-[min(26vw,400px)] wide:opacity-100">
          <div ref={feed} className="will-change-transform mx-auto w-[78%] wide:mx-0 wide:w-auto">
            {[0, 1].map((copy) => (
              <div key={copy}>
                {POSTS.map(([h, color, video], i) => (
                  <div key={i} className="pb-9">
                    <div className="flex items-center gap-3 pb-3">
                      <span className="size-9 rounded-full bg-dusk-line" />
                      <span className="h-2.5 rounded-full bg-dusk-line" style={{ width: `${34 + ((i * 17) % 30)}%` }} />
                    </div>
                    <div className="grid place-items-center rounded-2xl" style={{ height: h, background: color }}>
                      {video && (
                        <svg viewBox="0 0 24 24" className="size-12 fill-haze/45">
                          <path d="M8 5.5v13l11-6.5z" />
                        </svg>
                      )}
                    </div>
                    <div className="mt-3.5 h-2.5 w-3/4 rounded-full bg-dusk-line/70" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto flex h-svh max-w-[1600px] flex-col justify-center px-5 md:px-10 short:pt-12">
          <span ref={clock} aria-hidden className="clock block text-[35vw] wide:text-[min(21vw,42svh)] short:text-[30svh]">
            {night.steps[0]?.time}
          </span>
          <Steps
            active={step}
            className="mt-8 wide:mt-12 short:mt-5"
            items={[
              ...night.steps.map((s) => ({
                key: s.time,
                content: (
                  <p className="heading max-w-[18ch] text-[clamp(1.9rem,3.6vw,3.5rem)]">
                    <span className="sr-only">{s.time}: </span>
                    {s.text}
                  </p>
                ),
              })),
              {
                key: night.end.time,
                content: (
                  <>
                    <p className="heading max-w-[18ch] text-[clamp(1.9rem,3.6vw,3.5rem)]">
                      <span className="sr-only">{night.end.time}: </span>
                      {night.end.title}
                    </p>
                    <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-haze/85 md:text-xl short:mt-2 short:max-w-[60%] short:text-base short:leading-snug">{night.end.body}</p>
                  </>
                ),
              },
            ]}
          />
          {/* Son adımın açıklaması için yer; saat, metin değişince zıplamasın. */}
          <div className={cn("h-0 wide:h-4")} />
        </div>
        <Ticks steps={count} active={step} />
      </div>
    </section>
  );
}
