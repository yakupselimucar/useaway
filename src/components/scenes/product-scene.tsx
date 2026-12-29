"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/i18n/types";
import { interpolate, type Stops } from "@/lib/scene";
import { cn } from "@/lib/cn";
import { FrameSequence, type SequenceHandle } from "./frame-sequence";
import { Steps } from "./steps";
import { Ticks } from "./ticks";
import { useSceneProgress } from "./use-scene-progress";

/** Render'daki dört poz; her biri bir adım. */
const POSES = [0, 18, 36, 54] as const;
const TIMELINE: Stops = [
  [0.14, 0],
  [0.28, 18],
  [0.42, 18],
  [0.56, 36],
  [0.7, 36],
  [0.84, 54],
];

type Props = { product: Dictionary["product"] };

export function ProductScene({ product }: Props) {
  const root = useRef<HTMLElement>(null);
  const player = useRef<SequenceHandle>(null);
  const [step, setStep] = useState(0);
  const [frame, setFrame] = useState(0);

  useSceneProgress(root, (p) => {
    player.current?.seek(interpolate(p, TIMELINE));
    setStep(p < 0.21 ? 0 : p < 0.49 ? 1 : p < 0.77 ? 2 : 3);
  });

  // Ölçüler ve kapı, cihaz tam o poza oturunca görünür; dönerken havada kalmazlar.
  const measuring = step === 2 && frame === POSES[2];
  const attached = step === 3 && frame >= POSES[3] - 1;

  return (
    <section
      ref={root}
      id="urun"
      data-scene
      data-tone="day"
      aria-label={product.label}
      className="scene bg-haze"
      style={{ "--adim": product.steps.length + 0.6 } as CSSProperties}
    >
      <div className="scene-stage">
        <div className="absolute bottom-[calc(4svh+100lvh-100svh)] left-1/2 aspect-square w-[min(104vw,62svh)] -translate-x-1/2 side:top-1/2 side:bottom-auto side:left-[66%] side:w-[min(56vw,92svh)] side:-translate-y-1/2">
          {/* Buzdolabı kapısının yandan kesiti: soldan gelir, mıknatısa yapışır. */}
          <div
            aria-hidden
            className={cn(
              "absolute -top-[8%] right-[60.9%] -bottom-[60%] w-[7%] max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_16%)] side:-top-[60%] border-r border-line bg-paper shadow-[inset_-14px_0_18px_-12px_rgb(16_21_31/0.18)]",
              "transition-[translate,opacity] ease-[cubic-bezier(0.5,0,0.2,1.35)]",
              attached ? "translate-x-0 opacity-100 duration-500" : "-translate-x-[180%] opacity-0 duration-300",
            )}
          />
          <FrameSequence ref={player} name="tur" frames={POSES[3] + 1} poses={POSES} onFrame={setFrame} className="relative" />
          <div aria-hidden className={cn("absolute inset-0 text-[17px] font-semibold tabular-nums transition-opacity duration-300 lg:text-xl", measuring ? "opacity-100" : "opacity-0")}>
            <div className="absolute top-[70%] left-[16%] flex w-[68%] items-center gap-4">
              <span className={cn("h-px origin-right bg-ink transition-[scale] duration-700 ease-out-soft", measuring ? "scale-x-100" : "scale-x-0")} style={{ flex: 1 }} />
              {product.diameter}
              <span className={cn("h-px origin-left bg-ink transition-[scale] duration-700 ease-out-soft", measuring ? "scale-x-100" : "scale-x-0")} style={{ flex: 1 }} />
            </div>
            <div className="absolute top-[39%] left-[88%] flex h-[23.4%] items-center gap-3 whitespace-nowrap">
              <span className={cn("h-full w-px bg-ink transition-[scale] duration-700 ease-out-soft", measuring ? "scale-y-100" : "scale-y-0")} />
              <span className="absolute bottom-full left-0 mb-1.5 -translate-x-1/2 side:static side:mb-0 side:translate-x-0">{product.height}</span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-svh max-w-[1600px] px-5 pt-20 min-[380px]:pt-24 side:flex side:items-center md:px-10 side:pt-0">
          <Steps
            active={step}
            className="side:w-[36%]"
            items={product.steps.map((s) => ({
              key: s.title,
              content: (
                <>
                  <h2 className="heading max-w-[12ch] text-[clamp(1.85rem,9vw,2.1rem)] md:text-[clamp(2.1rem,4.6vw,4.5rem)] short:text-[2rem]">{s.title}</h2>
                  <p className="mt-3 max-w-[26rem] text-[17px] leading-snug text-ink-soft side:mt-6 lg:text-xl lg:leading-relaxed">{s.body}</p>
                </>
              ),
            }))}
          />
        </div>
        <Ticks steps={product.steps.length} active={step} />
      </div>
    </section>
  );
}
