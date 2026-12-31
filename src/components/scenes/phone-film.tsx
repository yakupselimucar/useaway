"use client";

import { useEffect, useEffectEvent, useImperativeHandle, useRef, type ReactNode, type Ref } from "react";
import film from "@/content/telefon.json";
import { Frames, pad, prefersStill } from "@/lib/frames";
import { clamp, invert, multiply, placing, scaling, squareToQuad, toCss, type Matrix, type Point, type Quad } from "@/lib/scene";

/** Telefonun yolu: 0 kadrajın altında, 1 ekranı izleyene dönük, 2 away'in üstünde, 3 yeniden izleyende. */
const PATH = film.s;
const SCREENS = film.screen as unknown as readonly Quad[];
const BOXES = film.box as unknown as readonly (readonly [number, number, number, number])[];
const LAST = PATH.length - 1;
/** Telefon bu kareye kadar kadrajın altından taşar; girişte bu karenin tam görüntüsü kullanılır. */
const FIRST = PATH.findIndex((s) => s >= 1);
const POSES = [1, 2, 3].map((pose) => PATH.findIndex((s) => s >= pose));
const SHADOW = 240;

const quadFrom = (point: (corner: 0 | 1 | 2 | 3, axis: 0 | 1) => number): Quad => {
  const at = (corner: 0 | 1 | 2 | 3): Point => [point(corner, 0), point(corner, 1)];
  return [at(0), at(1), at(2), at(3)];
};

/** Yoldaki konum -> kare numarası (kesirli). */
function frameAt(s: number): number {
  const next = PATH.findIndex((v) => v > s);
  const i = next < 0 ? LAST - 1 : Math.max(0, next - 1);
  const from = PATH[i] ?? 0;
  return Math.min(LAST, i + (s - from) / ((PATH[i + 1] ?? 1) - from));
}

/** Ekranın dört köşesi. Kareler arasında eğri geçer; duraklar arası her bölüm kendi içinde yumuşar. */
function screenAt(frame: number): Quad | null {
  const i = Math.max(0, Math.min(LAST - 1, Math.floor(frame)));
  const t = frame - i;
  const b = SCREENS[i];
  const c = SCREENS[i + 1];
  if (!b || !c) return null;
  if (t < 0) return quadFrom((k, x) => b[k][x] + (c[k][x] - b[k][x]) * t);
  const a = Number.isInteger(PATH[i]) ? undefined : SCREENS[i - 1];
  const d = Number.isInteger(PATH[i + 1]) ? undefined : SCREENS[i + 2];
  return quadFrom((k, x) => {
    const p1 = b[k][x];
    const p2 = c[k][x];
    const m1 = a ? (p2 - a[k][x]) / 2 : p2 - p1;
    const m2 = d ? (d[k][x] - p1) / 2 : p2 - p1;
    return p1 + t * (m1 + t * (3 * (p2 - p1) - 2 * m1 - m2 + t * (m1 + m2 - 2 * (p2 - p1))));
  });
}

export type PhoneFilmHandle = {
  /** Telefonu yolun `s` noktasına koyar (0–3, kesirli). */
  draw: (s: number) => void;
};

type Props = {
  ref: Ref<PhoneFilmHandle>;
  /** Ekrana konan içeriğin taban boyutu (px). */
  screen: { w: number; h: number };
  children: ReactNode;
};

/**
 * Dokunma sahnesi: cihaz, telefonun gölgesi, telefon ve gerçek HTML ekran.
 *
 * Telefon düz bir levha olduğu için iki render karesi arasında kaymaz, eğilir: en yakın iki kare, ekran düzleminin
 * o andaki dört köşesine perspektifle oturtulup birbirine karıştırılır. Böylece hareket kare sayısına değil
 * ekranın tazeleme hızına bağlı kalır ve HTML ekran gövdeden hiç kaymaz.
 */
export function PhoneFilm({ ref, screen, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLCanvasElement>(null);
  const even = useRef<HTMLCanvasElement>(null);
  const odd = useRef<HTMLCanvasElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const state = useRef({ s: 0, size: 0, shade: "", bodies: null as Frames | null, shades: null as Frames | null, drawn: new Map<HTMLCanvasElement, number>() });

  /** Bir kareyi, ekran düzlemi `target` ile çakışacak biçimde yerleştirir. */
  const placeBody = (canvas: HTMLCanvasElement | null, want: number, target: Matrix, opacity: number) => {
    const { bodies, drawn, size } = state.current;
    const found = bodies?.nearest(want);
    if (!canvas || !found) return false;
    const { index, image } = found;
    if (drawn.get(canvas) !== index) {
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d")?.drawImage(image, 0, 0);
      drawn.set(canvas, index);
    }
    const own = SCREENS[index];
    const crop = BOXES[index];
    if (!own || !crop) return false;
    const [x, y, w, h] = crop;
    const warp = multiply(target, multiply(invert(squareToQuad(own)), placing(x, y, w / canvas.width, h / canvas.height)));
    canvas.style.transform = toCss(multiply(scaling(size, size), warp));
    canvas.style.opacity = opacity.toFixed(3);
    return true;
  };

  /** Gölge yumuşak olduğu için iki kare doğrudan karıştırılır. */
  const placeShadow = (frame: number) => {
    const ctx = shadow.current?.getContext("2d");
    const { shades } = state.current;
    const at = Math.max(0, frame);
    const low = shades?.nearest(Math.floor(at));
    const high = shades?.nearest(Math.min(LAST, Math.floor(at) + 1));
    if (!ctx || !low || !high) return;
    const mix = Math.round((at % 1) * 32) / 32;
    const strength = clamp(1 + frame);
    const key = `${low.index}-${high.index}-${mix}-${strength.toFixed(2)}`;
    if (key === state.current.shade) return;
    state.current.shade = key;
    ctx.globalCompositeOperation = "copy";
    ctx.globalAlpha = (1 - mix) * strength;
    ctx.drawImage(low.image, 0, 0, SHADOW, SHADOW);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = mix * strength;
    ctx.drawImage(high.image, 0, 0, SHADOW, SHADOW);
  };

  const draw = (s: number) => {
    state.current.s = s;
    const { size } = state.current;
    const frame = frameAt(s);
    const quad = screenAt(frame);
    if (!size || !quad || !glass.current) return;
    placeShadow(frame);

    const target = squareToQuad(quad);
    const body = Math.max(FIRST, frame);
    const low = Math.min(LAST, Math.floor(body));
    const mix = body - low;
    // Çift kareler altta, tek kareler üstte: sıradaki kare her zaman görünmeyen katmana çizilir.
    const [below, above, weight] = low % 2 === 0 ? [low, Math.min(LAST, low + 1), mix] : [Math.min(LAST, low + 1), low, 1 - mix];
    const ready = placeBody(even.current, below, target, 1);
    placeBody(odd.current, above, target, weight);
    glass.current.style.transform = toCss(multiply(scaling(size, size), multiply(target, scaling(1 / screen.w, 1 / screen.h))));
    glass.current.style.visibility = ready ? "visible" : "hidden";
  };

  useImperativeHandle(ref, () => ({ draw }));
  const redraw = useEffectEvent(() => draw(state.current.s));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const current = state.current;
    const size = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1100 ? "b" : "k";
    const bodies = new Frames((i) => `/seq/telefon/${size}/${pad(i)}.webp`, () => redraw());
    const shades = new Frames((i) => `/seq/telefon/golge/${pad(i)}.webp`, () => redraw());
    current.bodies = bodies;
    current.shades = shades;

    const resize = new ResizeObserver(() => {
      current.size = el.clientWidth;
      redraw();
    });
    resize.observe(el);

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        const still = prefersStill();
        const all = PATH.map((_, i) => i);
        void bodies.load(all.slice(FIRST), POSES, still).then(() => shades.load(all, POSES, still));
      },
      { rootMargin: "150% 0px" },
    );
    near.observe(el);

    return () => {
      resize.disconnect();
      near.disconnect();
      bodies.stop();
      shades.stop();
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="absolute inset-0">
      <picture>
        <img
          src="/seq/telefon/b/zemin.webp"
          srcSet="/seq/telefon/k/zemin.webp 1100w, /seq/telefon/b/zemin.webp 1600w"
          sizes="80svh"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full"
        />
      </picture>
      <canvas ref={shadow} width={SHADOW} height={SHADOW} className="absolute inset-0 size-full" />
      <canvas ref={even} width={1} height={1} className="absolute top-0 left-0 origin-top-left will-change-transform" />
      <canvas ref={odd} width={1} height={1} className="absolute top-0 left-0 origin-top-left will-change-transform" />
      <div ref={glass} className="invisible absolute top-0 left-0 origin-top-left will-change-transform" style={{ width: screen.w, height: screen.h }}>
        {children}
      </div>
    </div>
  );
}
