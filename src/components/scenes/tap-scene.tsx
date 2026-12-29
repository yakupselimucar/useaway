"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import corners from "@/content/ekran.json";
import type { Dictionary } from "@/i18n/types";
import { interpolate, quadToMatrix, type Quad, type Stops } from "@/lib/scene";
import { cn } from "@/lib/cn";
import { FrameSequence, type SequenceHandle } from "./frame-sequence";
import { PhoneScreen, SCREEN } from "./phone-screen";
import { Steps } from "./steps";
import { Ticks } from "./ticks";
import { useSceneProgress } from "./use-scene-progress";

/** Telefonun cihaza değdiği kare; kilit tam bu karede devreye girer. */
const TOUCH = corners.temas;
const LAST = corners.kareler.length - 1;
const POSES = [0, TOUCH, LAST] as const;

/** Kaydırma -> kare. Aynı kareyi gösteren aralıklar, okumak için beklenen yerler. */
const TIMELINE: Stops = [
  [0, 0],
  [0.1, 15],
  [0.28, 15],
  [0.4, TOUCH],
  [0.68, TOUCH],
  [0.92, LAST],
];

type Props = { tap: Dictionary["tap"] };

export function TapScene({ tap }: Props) {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const player = useRef<SequenceHandle>(null);
  const drawn = useRef<number | null>(null);
  const [step, setStep] = useState(0);
  const [locked, setLocked] = useState(false);

  useSceneProgress(root, (p) => {
    player.current?.seek(interpolate(p, TIMELINE));
    setStep(p < 0.36 ? 0 : p < 0.72 ? 1 : 2);
  });

  /** Ekranı, çizilen karedeki telefonun dört köşesine oturtur. */
  const place = (i: number) => {
    drawn.current = i;
    const size = box.current?.clientWidth ?? 0;
    const quad = corners.kareler[i] as unknown as Quad | undefined;
    if (phone.current && quad && size) {
      phone.current.style.transform = quadToMatrix(SCREEN.w, SCREEN.h, quad.map(([x, y]) => [x * size, y * size] as const));
      phone.current.style.visibility = "visible";
    }
  };

  /** Kareyle ekranın köşeleri aynı anda güncellenir; ekran telefondan kaymaz. */
  const onFrame = (i: number) => {
    place(i);
    setLocked(i >= TOUCH);
  };

  // Telefon döndürülünce kare değişmez ama kutunun boyu değişir; ekran yeniden oturtulur.
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(() => {
      if (drawn.current !== null) place(drawn.current);
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id="nasil-calisir"
      data-scene
      data-tone={locked ? "day" : "night"}
      aria-label={tap.label}
      className={cn("scene transition-colors duration-700 ease-out-soft", locked ? "bg-haze text-ink" : "bg-dusk text-haze")}
      style={{ "--adim": 4 } as CSSProperties}
    >
      <div className="scene-stage">
        <div
          ref={box}
          className="absolute bottom-0 left-1/2 aspect-square h-[min(80svh,calc(100svh-155px))] -translate-x-1/2 overflow-hidden side:left-[66%] side:h-svh"
        >
          <FrameSequence ref={player} name="dokun" frames={LAST + 1} poses={POSES} onFrame={onFrame} />
          <div ref={phone} aria-hidden className="invisible absolute top-0 left-0 origin-top-left">
            <PhoneScreen screen={tap.screen} locked={locked} />
          </div>
        </div>

        <div className="relative mx-auto h-svh max-w-[1600px] px-5 pt-20 min-[380px]:pt-24 side:flex side:items-center md:px-10 side:pt-0">
          <Steps
            active={step}
            className="side:w-[40%]"
            items={tap.steps.map((s) => ({
              key: s.title,
              content: (
                <>
                  <h2 className="heading max-w-[13ch] text-[clamp(1.85rem,9vw,2.1rem)] md:text-[clamp(2.1rem,4.6vw,4.5rem)] short:text-[2rem]">{s.title}</h2>
                  <p className={cn("mt-3 max-w-[27rem] text-[17px] leading-snug side:mt-6 lg:text-xl lg:leading-relaxed", locked ? "text-ink-soft" : "text-haze/85")}>
                    {s.body}
                  </p>
                </>
              ),
            }))}
          />
        </div>
        <Ticks steps={tap.steps.length} active={step} />
      </div>
    </section>
  );
}
