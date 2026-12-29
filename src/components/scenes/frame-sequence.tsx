"use client";

import { useEffect, useEffectEvent, useImperativeHandle, useRef, type Ref } from "react";
import { cn } from "@/lib/cn";

export type SequenceHandle = {
  /** Gösterilmek istenen kare; oynatıcı oraya yumuşakça gider. */
  seek: (frame: number) => void;
};

type Props = {
  ref: Ref<SequenceHandle>;
  /** `public/seq/<name>/{b,k}/NNN.webp` */
  name: "dokun" | "tur";
  frames: number;
  /** Hareket azaltılmışsa yalnız bu kareler gösterilir. */
  poses: readonly number[];
  onFrame?: (frame: number) => void;
  className?: string;
};

const file = (name: string, size: "b" | "k", i: number) => `/seq/${name}/${size}/${String(i).padStart(3, "0")}.webp`;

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

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const still = reduced || saver;
    const size = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1100 ? "b" : "k";
    const stops = getPoses();
    const images = new Map<number, HTMLImageElement>();
    let current = target.current;
    let drawn = -1;
    let raf = 0;
    let stopped = false;

    const nearest = (want: number) => {
      let best = -1;
      for (const i of images.keys()) if (best < 0 || Math.abs(i - want) < Math.abs(best - want)) best = i;
      return best;
    };

    const draw = () => {
      const want = Math.round(current);
      const i = nearest(want);
      const img = images.get(i);
      if (!img || i === drawn) return;
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      drawn = i;
      notify(i);
    };

    const tick = () => {
      raf = 0;
      if (still) {
        const goal = target.current;
        current = stops.reduce((a, b) => (Math.abs(b - goal) < Math.abs(a - goal) ? b : a), stops[0] ?? 0);
        draw();
        return;
      }
      const gap = target.current - current;
      current = Math.abs(gap) < 0.05 ? target.current : current + gap * 0.16;
      draw();
      if (current !== target.current) raf = requestAnimationFrame(tick);
    };
    kick.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const load = async (i: number) => {
      const img = new Image();
      img.src = file(name, size, i);
      try {
        await img.decode();
      } catch {
        return; // Tek kare inmezse komşusu gösterilir.
      }
      if (stopped) return;
      images.set(i, img);
      kick.current();
    };

    const start = async () => {
      await Promise.all(stops.map(load));
      if (still) return;
      const rest = Array.from({ length: frames }, (_, i) => i).filter((i) => !stops.includes(i));
      // Önce seyrek, sonra araları: hızlı kaydıran biri de akıcı bir hareket görür.
      const order = [...rest.filter((i) => i % 4 === 0), ...rest.filter((i) => i % 4 === 2), ...rest.filter((i) => i % 2 === 1)];
      const worker = async () => {
        for (let i = order.shift(); i !== undefined && !stopped; i = order.shift()) await load(i);
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void start();
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(canvas);

    return () => {
      stopped = true;
      observer.disconnect();
      cancelAnimationFrame(raf);
      kick.current = () => {};
    };
  }, [name, frames]);

  return <canvas ref={canvasRef} width={10} height={10} aria-hidden className={cn("size-full", className)} />;
}
