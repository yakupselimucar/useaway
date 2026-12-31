"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AppScreen, SCREEN, type AppScreenHandle } from "@/components/app/app-screen";
import type { Dictionary } from "@/i18n/types";
import { AppMotion, type AppPhase, type AppStage } from "@/lib/app-motion";
import { cn } from "@/lib/cn";
import { prefersStill } from "@/lib/frames";
import { easeInOutSine, follow, type Follower } from "@/lib/motion";
import { glide, type Stops } from "@/lib/scene";
import { PhoneFilm, type PhoneFilmHandle } from "./phone-film";
import { Steps } from "./steps";
import { Ticks } from "./ticks";
import { useFrameLoop } from "./use-frame-loop";
import { useSceneProgress } from "./use-scene-progress";

/** Kaydırma -> telefonun yolu (bkz. `phone-film.tsx`). Aynı değerli iki durak, okumak için beklenen yer. */
const TIMELINE: Stops = [
  [0.02, 0],
  [0.2, 1],
  [0.4, 1],
  [0.55, 2],
  [0.71, 2],
  [0.88, 3],
];

/** Telefon kaydırmayı bu sürede (ms) yakalar: tekerleğin tıkları tek bir harekete dönüşür, gecikme hissedilmez. */
const SMOOTH = 130;
/** Bu noktadan sonra telefon away'e değmiş sayılır; sayfa o anda geceden gündüze döner. */
const TOUCH = 1.97;
/** Telefon izleyene dönünce ekrandaki cihaza basılı tutulur. */
const FACING = 0.97;
/** Uygulamadaki süzülme: 2,6 saniyede bir yön değiştiren 6 px'lik salınım. */
const FLOAT = { half: 2600, px: 6 } as const;

type Props = { tap: Dictionary["tap"] };

export function TapScene({ tap }: Props) {
  const root = useRef<HTMLElement>(null);
  const film = useRef<PhoneFilmHandle>(null);
  const screen = useRef<AppScreenHandle>(null);
  const goal = useRef(0);
  const path = useRef<Follower>({ value: 0, velocity: 0 });
  const motion = useRef<AppMotion>(null);
  const still = useRef(false);
  const [step, setStep] = useState(0);
  const [locked, setLocked] = useState(false);
  const [phase, setPhase] = useState<AppPhase>("idle");

  useEffect(() => {
    still.current = prefersStill();
    motion.current = new AppMotion(setPhase, still.current);
  }, []);

  useSceneProgress(root, (p) => {
    goal.current = glide(p, TIMELINE);
    setStep(p < 0.47 ? 0 : p < 0.77 ? 1 : 2);
  });

  useFrameLoop(root, (now, dt) => {
    const app = motion.current;
    if (!app) return;
    const at = path.current;
    if (still.current) at.value = Math.round(goal.current);
    else follow(at, goal.current, dt, SMOOTH);

    const stage: AppStage = at.value >= TOUCH ? "session" : at.value >= FACING ? "hold" : "idle";
    app.to(stage, now);
    app.tick(now);
    setLocked(stage === "session");

    const turn = (now / FLOAT.half) % 2;
    const drift = still.current ? 0 : (easeInOutSine(turn < 1 ? turn : 2 - turn) - 0.5) * FLOAT.px;
    screen.current?.draw(app, drift);
    film.current?.draw(at.value);
  });

  return (
    <section
      ref={root}
      id="nasil-calisir"
      data-scene
      data-tone={locked ? "day" : "night"}
      aria-label={tap.label}
      className={cn("scene transition-colors duration-700 ease-out-soft", locked ? "bg-haze text-ink" : "bg-dusk text-haze")}
      style={{ "--adim": 5 } as CSSProperties}
    >
      <div className="scene-stage">
        <div className="absolute bottom-0 left-1/2 aspect-square h-[min(80svh,calc(100svh-155px))] -translate-x-1/2 side:left-[66%] side:h-svh">
          <PhoneFilm ref={film} screen={{ w: SCREEN.w, h: SCREEN.h }}>
            <AppScreen ref={screen} app={tap.app} phase={phase} />
          </PhoneFilm>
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
