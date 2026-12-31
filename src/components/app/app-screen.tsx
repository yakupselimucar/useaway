"use client";

import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";
import type { Dictionary } from "@/i18n/types";
import { deviceAngle, deviceGeometry, deviceRadius, type AppMotion, type AppPhase } from "@/lib/app-motion";
import { cn } from "@/lib/cn";
import { Frames, pad, prefersStill } from "@/lib/frames";
import { Briefcase, Flame, Lock, PhoneWaves, ReadCheck, Status, TabChart, TabClock, TabGear, TabHome, UpDown, Waves } from "./app-icons";

/**
 * away uygulamasının ana ekranı: ölçüler, renkler, yazılar ve geçişler uygulama koduyla aynı
 * (uygulama deposu: `src/app/(tabs)/index.tsx`, `components/stone-faces.tsx`, `theme/palette.ts`).
 * Uygulama değişirse burası da değişmeli. Yalnız ana ekran var; düğmeler çalışmaz.
 */

/** Ekranın nokta cinsinden boyu (iPhone 17) ve cihazın durduğu sahne. */
export const SCREEN = { w: 402, h: 874 } as const;
const SCENE = { top: 112, h: 577 } as const;
const R = deviceRadius(SCREEN.w, SCENE.h);

/** `public/seq/cihaz`: uygulamanın 3B cihazı, uzaktan (0) yakına (son). Karenin ortası üst yüzün merkezi. */
const SHOTS = 24;
const SHOT = { side: 560, px: 720 } as const;
/** Üst yüzdeki oluğun iç kenarı; sayaç bunun içine çizilir. */
const FACE = R * 2 * 0.73;

/** Açık tema (`palette.ts`), "Çalışma" modunun rengi ve tebeşir cihazın mürekkebi. */
const COLORS = {
  "--app-bg": "#f2efe9",
  "--app-tint": "#e0e1d8",
  "--app-card": "#fbfaf7",
  "--app-fill": "rgb(40 34 26 / 0.07)",
  "--app-text": "#1f1d1a",
  "--app-text-2": "#6f6a62",
  "--app-text-3": "#a8a298",
  "--app-on-ink": "#f7f5f0",
  "--app-amber": "#a97a34",
  "--app-mode": "#5b7a5a",
  "--face-ink": "#26231f",
  "--face-ink-2": "rgb(38 35 31 / 0.55)",
  "--face-ink-3": "rgb(38 35 31 / 0.16)",
  /* iOS'ta uygulamanın yazı tipleri; başka cihazlarda sistemin karşılığı. */
  "--app-sans": '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  "--app-serif": 'Charter, "Bitstream Charter", Cambria, "Noto Serif", serif',
} as CSSProperties;

/** Yüksek serif rakamlar ve saat. */
const SERIF = "[font-family:var(--app-serif)] tabular-nums lining-nums";

export type AppScreenHandle = {
  /** Hareketin o anki değerlerini ekrana yazar. `drift`: uzaktaki cihazın süzülmesi (px). */
  draw: (motion: AppMotion, drift: number) => void;
};

type Props = { ref: Ref<AppScreenHandle>; app: Dictionary["tap"]["app"]; phase: AppPhase };

export function AppScreen({ ref, app, phase }: Props) {
  const tint = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLCanvasElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const stat = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const shots = useRef<Frames | null>(null);
  const drawn = useRef(-1);

  const session = phase === "session";
  const sheet = phase === "scan" || phase === "read";

  useImperativeHandle(ref, () => ({
    draw({ near, seat, reveal }, drift) {
      const { scale, top } = deviceGeometry(near, seat, SCREEN.w, SCENE.h);
      if (tint.current) tint.current.style.opacity = near.toFixed(3);
      if (hint.current) hint.current.style.opacity = Math.max(0, 1 - near * 3).toFixed(3);
      if (stat.current) {
        stat.current.style.opacity = Math.max(0, 1 - near * 2.6).toFixed(3);
        stat.current.style.transform = `translate3d(0,${(-near * 46).toFixed(2)}px,0) scale(${(1 - near * 0.18).toFixed(4)})`;
      }
      if (face.current) {
        const shown = Math.min(1, Math.max(0, (near - 0.8) / 0.2)) * reveal;
        face.current.style.opacity = shown.toFixed(3);
        face.current.style.transform = `translate3d(0,${(top - SCENE.h / 2).toFixed(2)}px,0) scale(${(scale * (0.96 + 0.04 * shown)).toFixed(4)})`;
      }

      const canvas = device.current;
      const found = shots.current?.nearest(Math.round(near * (SHOTS - 1)));
      if (!canvas || !found) return;
      if (drawn.current !== found.index) {
        const ctx = canvas.getContext("2d");
        ctx?.clearRect(0, 0, SHOT.px, SHOT.px);
        ctx?.drawImage(found.image, 0, 0, SHOT.px, SHOT.px);
        drawn.current = found.index;
      }
      // Kareler arasındaki açı farkı üst yüzün basıklığıyla kapatılır; dönüş basamaklı görünmez.
      const squash = Math.sin(deviceAngle(near)) / Math.sin(deviceAngle(found.index / (SHOTS - 1)));
      const y = top + drift * (1 - near) - SHOT.side / 2;
      canvas.style.transform = `translate3d(0,${y.toFixed(2)}px,0) scale(${scale.toFixed(4)},${(scale * squash).toFixed(4)})`;
    },
  }));

  useEffect(() => {
    const frames = new Frames((i) => `/seq/cihaz/${pad(i)}.webp`, () => {});
    shots.current = frames;
    const canvas = device.current;
    if (!canvas) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        void frames.load(Array.from({ length: SHOTS }, (_, i) => i), [0, SHOTS - 1], prefersStill());
      },
      { rootMargin: "150% 0px" },
    );
    // Ekran, telefon kadraja girene kadar kırpılıdır; bu yüzden kendisi değil sahnesi gözlenir.
    near.observe(canvas.closest("[data-scene]") ?? canvas);
    return () => {
      near.disconnect();
      frames.stop();
    };
  }, []);

  return (
    <div
      className="relative size-full overflow-hidden rounded-[60px] bg-(--app-bg) leading-[1.2] text-(--app-text) [font-family:var(--app-sans)] [text-rendering:auto]"
      style={COLORS}
    >
      <div ref={tint} className="absolute inset-0 bg-(--app-tint) opacity-0 will-change-[opacity]" />

      {/* durum çubuğu */}
      <p className="absolute top-[22px] left-[44px] w-[60px] text-center text-[17px] font-semibold text-black tabular-nums">{app.time}</p>
      <span className="absolute top-[14px] left-1/2 h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black" />
      <span className="absolute top-[25px] right-[32px] text-black">
        <Status />
      </span>

      {/* üst satır */}
      <Swap shown={!session} className="top-[68px] flex h-11 items-center justify-between px-[22px]">
        <span className={cn(SERIF, "text-[26px] font-bold tracking-[-0.8px]")}>{app.wordmark}</span>
        <span className="flex h-8 items-center gap-1.5 rounded-2xl bg-(--app-card) px-3 text-[13.5px]">
          <Flame size={13} className="text-(--app-amber)" />
          <span className="font-bold tabular-nums">
            {app.streak} <span className="font-medium text-(--app-text-2)">{app.streakLabel}</span>
          </span>
        </span>
      </Swap>
      <Swap shown={session} className="top-[68px] flex h-11 items-center justify-between px-[22px]">
        <span className="flex items-center gap-2.5">
          <ModeBadge size={30} />
          <span>
            <span className="block text-base leading-[19px] font-semibold">{app.mode}</span>
            <span className="block text-[12.5px] leading-[15px] text-(--app-text-2)">{app.focusing}</span>
          </span>
        </span>
        <span className="flex h-8 items-center gap-1.5 rounded-2xl bg-(--app-card) px-3 text-[13.5px] font-semibold">
          <Lock size={11} />
          {app.locked}
        </span>
      </Swap>

      {/* sahne: uzakta duran cihaz basılı tutunca yaklaşır */}
      <div className="absolute inset-x-0" style={{ top: SCENE.top, height: SCENE.h }}>
        <canvas
          ref={device}
          width={SHOT.px}
          height={SHOT.px}
          className="absolute top-0 will-change-transform"
          style={{ width: SHOT.side, height: SHOT.side, left: (SCREEN.w - SHOT.side) / 2 }}
        />
        <div
          ref={face}
          className="absolute grid place-items-center rounded-full opacity-0 will-change-[transform,opacity]"
          style={{
            width: FACE,
            height: FACE,
            left: (SCREEN.w - FACE) / 2,
            top: (SCENE.h - FACE) / 2,
            background: "linear-gradient(158deg, #d9d5ce 8.6%, #c9c4bc 91.4%)",
          }}
        >
          <Timer size={FACE} running={session} app={app} />
        </div>

        <div ref={stat} className="absolute inset-x-0 text-center will-change-[transform,opacity]" style={{ top: SCENE.h * 0.1 }}>
          <p className="mb-1.5 text-[11.5px] leading-[14px] font-bold tracking-[2px] text-(--app-text-3)">{app.today}</p>
          <p className={cn(SERIF, "mt-5 text-[58px] leading-[42px] tracking-[-1.6px]")}>
            {app.duration.map(([n, unit], i) => (
              <span key={unit}>
                {i > 0 && <span className="text-sm"> </span>}
                {n}
                <span className="[font-family:var(--app-sans)] text-[18px] font-medium tracking-normal text-(--app-text-2)"> {unit}</span>
              </span>
            ))}
          </p>
          <p className="mt-0.5 text-[15px] leading-[18px] text-(--app-text-2)">{app.awayToday}</p>
        </div>
        <p
          ref={hint}
          className="absolute inset-x-0 text-center text-[13.5px] leading-4 font-bold tracking-[2.8px] text-(--app-text-3) will-change-[opacity]"
          style={{ top: SCENE.h * 0.63 + R * 0.47 }}
        >
          {app.hold}
        </p>
      </div>

      {/* alt: seçili mod ya da bitirme düğmesi */}
      <Swap shown={!session} delay={200} className="top-[689px] h-[92px] px-7">
        <div className="flex h-16 items-center gap-3 rounded-[22px] bg-(--app-card) pr-3.5 pl-[13px] shadow-[0_6px_16px_rgb(90_78_62/0.08)]">
          <ModeBadge size={38} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[16.5px] leading-5 font-semibold tracking-[-0.2px]">{app.mode}</span>
            <span className="block truncate text-[13px] leading-4 text-(--app-text-2)">{app.modeSummary}</span>
          </span>
          <span className="grid size-[30px] place-items-center rounded-full bg-(--app-fill) text-(--app-text-2)">
            <UpDown size={12} />
          </span>
        </div>
      </Swap>
      <Swap shown={session} delay={300} className="top-[689px] flex h-[92px] flex-col items-center gap-4 px-7">
        <span className="flex h-[54px] max-w-full shrink-0 items-center gap-2.5 rounded-[27px] bg-(--app-text) px-6 text-(--app-on-ink)">
          <Waves size={14} className="shrink-0" />
          <span className="text-[15px] font-semibold whitespace-nowrap">{app.end}</span>
        </span>
        <span className="text-sm leading-[17px] text-(--app-text-2) tabular-nums">{app.emergency}</span>
      </Swap>

      <TabBar labels={app.tabs} session={session} />

      <NfcSheet app={app} open={sheet} read={phase === "read" || phase === "closing" || session} />
    </div>
  );
}

/** Uygulamadaki `FadeIn` / `FadeOut`: gelen 400–500 ms'de belirir, giden hemen çekilir. */
function Swap({ shown, delay = 0, className, children }: { shown: boolean; delay?: number; className: string; children: ReactNode }) {
  return (
    <div
      className={cn("absolute inset-x-0 transition-opacity ease-[cubic-bezier(0.455,0.03,0.515,0.955)]", shown ? "opacity-100" : "opacity-0", className)}
      style={{ transitionDuration: shown ? (delay ? "400ms" : "500ms") : delay ? "150ms" : "200ms", transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function ModeBadge({ size }: { size: number }) {
  return (
    <span className="grid shrink-0 place-items-center bg-(--app-mode) text-white" style={{ width: size, height: size, borderRadius: size * 0.3 }}>
      <Briefcase size={size * 0.4} />
    </span>
  );
}

/** Away'e yeniden dokunana kadar süren oturum: geçen süre ve dakikada bir tur atan nokta. Süre gerçekten sayar. */
function Timer({ size, running, app }: { size: number; running: boolean; app: Dictionary["tap"]["app"] }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return;
    const start = Date.now();
    const tick = () => setSeconds(Math.floor((Date.now() - start) / 1000));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [running]);

  const two = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <span className="absolute rounded-full border border-(--face-ink-3)" style={{ inset: "7%" }} />
      <span className={cn("absolute", running && "app-orbit")} style={{ inset: "7%" }}>
        <span className="absolute -top-[4.5px] left-1/2 size-[9px] -translate-x-1/2 rounded-full bg-(--app-mode)" />
      </span>
      <div className="relative text-center text-(--face-ink-2)">
        <p className="font-semibold tracking-[1.6px]" style={{ fontSize: size * 0.045 }}>
          {app.name}
        </p>
        <p className={cn(SERIF, "tracking-[-1px] text-(--face-ink)")} style={{ fontSize: size * 0.19 }}>
          {Math.floor(seconds / 3600)}:{two(Math.floor((seconds % 3600) / 60))}
          <span className="text-(--face-ink-2)" style={{ fontSize: size * 0.09 }}>
            :{two(seconds % 60)}
          </span>
        </p>
        <p style={{ fontSize: size * 0.046 }}>{app.started}</p>
        <p className="opacity-80" style={{ fontSize: size * 0.042, marginTop: size * 0.012 }}>
          {app.endHint}
        </p>
      </div>
    </>
  );
}

function TabBar({ labels, session }: { labels: readonly [string, string, string, string]; session: boolean }) {
  const icons = [TabHome, TabClock, TabChart, TabGear];
  return (
    <div className="absolute top-[790.5px] left-[20.5px] h-[63px] w-[361px] rounded-full bg-[rgb(255_252_248/0.55)] shadow-[0_8px_24px_rgb(0_0_0/0.05),inset_0_0_2px_1px_rgb(255_255_255/0.9),0_0_0_0.5px_rgb(0_0_0/0.2)]">
      {labels.map((label, i) => {
        const Icon = icons[i];
        return (
          <span
            key={label}
            className={cn(
              "absolute inset-y-1 flex w-[95px] flex-col items-center justify-center gap-[3.5px] rounded-full pt-px text-[10px] leading-3 transition-colors duration-500",
              i === 0 ? "bg-black/8 font-semibold" : "font-medium text-[#0e0d0b]",
              i === 0 && (session ? "text-[#4a6946]" : "text-[#445e3c]"),
            )}
            style={{ left: 4 + i * 85.8 }}
          >
            {Icon && <Icon size={23.5} />}
            {label}
          </span>
        );
      })}
    </div>
  );
}

/** iOS'un kendi NFC penceresi; okununca onay işareti gösterip iner. */
function NfcSheet({ app, open, read }: { app: Dictionary["tap"]["app"]; open: boolean; read: boolean }) {
  return (
    <>
      <div className={cn("absolute inset-0 bg-black/20 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
      <div
        className={cn(
          "absolute inset-x-2 bottom-2 h-[328px] rounded-[48px] bg-white px-[22px] pt-[30px] text-center text-black transition-transform",
          open ? "translate-y-0 duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" : "translate-y-[345px] duration-[380ms] ease-[cubic-bezier(0.4,0,0.8,0.4)]",
        )}
      >
        <p className="text-[28px] leading-[34px] text-[#8a8a8e]">{app.sheet.title}</p>
        <div className="relative mt-[26px] h-[60px] text-[#0a7aff]">
          <span className={cn("absolute inset-0 grid place-items-center transition-opacity duration-200", read ? "opacity-0" : "opacity-100")}>
            <PhoneWaves />
          </span>
          <span className={cn("absolute inset-0 grid place-items-center transition-opacity duration-200", read ? "opacity-100" : "opacity-0")}>
            <ReadCheck shown={read} />
          </span>
        </div>
        <p className="mt-7 text-[17px] leading-[22px]">{read ? app.sheet.done : app.sheet.prompt}</p>
        <p
          className={cn(
            "absolute inset-x-[22px] bottom-[22px] grid h-[54px] place-items-center rounded-full bg-[#e9e9eb] text-[17px] font-medium transition-opacity duration-200",
            read && "opacity-0",
          )}
        >
          {app.sheet.cancel}
        </p>
      </div>
    </>
  );
}
