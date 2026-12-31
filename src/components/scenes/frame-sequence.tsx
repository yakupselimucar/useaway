"use client";

import { useEffect, useEffectEvent, useImperativeHandle, useRef, type Ref } from "react";
import { cn } from "@/lib/cn";
import { Frames, pad, prefersStill } from "@/lib/frames";
import { follow, type Follower } from "@/lib/motion";

export type SequenceHandle = {
  /** Gösterilmek istenen kare; oynatıcı oraya yumuşakça gider. */
  seek: (frame: number) => void;
};

/** Kare kaydırmayı bu sürede (ms) yakalar. Süreye bağlıdır: 60 ve 120 Hz ekranda aynı hızda akar. */
const SMOOTH = 130;
/** Sekme arkadan dönünce hareket sıçramasın diye bir karenin sayılan en uzun süresi (ms). */
const LONGEST = 100;

type Props = {
  ref: Ref<SequenceHandle>;
  /** `public/seq/<name>/{b,k}/NNN.webp` */
  name: "tur";
  frames: number;
  /** Hareket azaltılmışsa yalnız bu kareler gösterilir. */
  poses: readonly number[];
  onFrame?: (frame: number) => void;
  className?: string;
};

/**
 * Blender'dan çıkan kareleri kaydırmaya bağlı oynatır.
 * Kareler sahneye yaklaşınca iner (önce ana pozlar); inene kadar en yakın hazır kare görünür.
 */
export function FrameSequence({ ref, name, frames, poses, onFrame, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(0);
  const kick = useRef<() => void>(() => {});
  const notify = useEffectEvent((i: number) => onFrame?.(i));
  const getPoses = useEffectEvent(() => poses);

  useImperativeHandle(
    ref,
    () => ({
      seek(frame) {
        target.current = frame;
        kick.current();
      },
    }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = prefersStill();
    const size = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1100 ? "b" : "k";
    const stops = getPoses();
    const at: Follower = { value: target.current, velocity: 0 };
    let drawn = -1;
    let raf = 0;
    let last = 0;

    const draw = () => {
      const found = images.nearest(Math.round(at.value));
      if (!found || found.index === drawn) return;
      const { index, image } = found;
      if (canvas.width !== image.naturalWidth) {
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0);
      drawn = index;
      notify(index);
    };

    const tick = (time: number) => {
      raf = 0;
      const goal = target.current;
      if (still) {
        at.value = stops.reduce((a, b) => (Math.abs(b - goal) < Math.abs(a - goal) ? b : a), stops[0] ?? 0);
        draw();
        return;
      }
      const dt = last ? Math.min(LONGEST, time - last) : 1000 / 60;
      const done = follow(at, goal, dt, SMOOTH);
      draw();
      last = done ? 0 : time;
      if (!done) raf = requestAnimationFrame(tick);
    };
    kick.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const images = new Frames((i) => `/seq/${name}/${size}/${pad(i)}.webp`, () => kick.current());

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void images.load(Array.from({ length: frames }, (_, i) => i), stops, still);
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(canvas);

    return () => {
      images.stop();
      observer.disconnect();
      cancelAnimationFrame(raf);
      kick.current = () => {};
    };
  }, [name, frames]);

  return <canvas ref={canvasRef} width={10} height={10} aria-hidden className={cn("size-full", className)} />;
}
