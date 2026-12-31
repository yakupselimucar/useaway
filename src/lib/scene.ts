/** Kaydırma sahnelerinin ortak matematiği. */

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** `[ilerleme, değer]` durakları arasında düz geçiş. Aynı değerli iki durak = o aralıkta bekle. */
export type Stops = readonly (readonly [number, number])[];

export function interpolate(p: number, stops: Stops): number {
  const first = stops[0];
  const last = stops[stops.length - 1];
  if (!first || !last) return 0;
  if (p <= first[0]) return first[1];
  if (p >= last[0]) return last[1];
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1];
    const b = stops[i];
    if (a && b && p <= b[0]) {
      const t = (p - a[0]) / (b[0] - a[0] || 1);
      return a[1] + (b[1] - a[1]) * t;
    }
  }
  return last[1];
}

/** `interpolate` gibi, ama her durağa yavaşlayarak varır ve yavaşça kalkar; duraklarda hareket birden kesilmez. */
export function glide(p: number, stops: Stops): number {
  const i = stops.findIndex(([at]) => p < at);
  const a = stops[i - 1];
  const b = stops[i];
  if (!a || !b) return interpolate(p, stops);
  const t = (p - a[0]) / (b[0] - a[0] || 1);
  return a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t);
}

/** 1334 -> "22.14" (Türkçe) ya da "22:14" (İngilizce). Gece yarısını aşan değerler başa döner. */
export function formatClock(minutes: number, separator: string): string {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}${separator}${String(m % 60).padStart(2, "0")}`;
}

/** "22.14" ya da "22:14" -> 1334. */
export function parseClock(text: string): number {
  const [h = "0", m = "0"] = text.split(/[.:]/);
  return Number(h) * 60 + Number(m);
}

export type Point = readonly [number, number];
export type Quad = readonly [Point, Point, Point, Point];

/** 3×3 perspektif matrisi, satır satır. */
export type Matrix = readonly [number, number, number, number, number, number, number, number, number];

/** Birim kareyi (sol üst, sağ üst, sağ alt, sol alt) verilen dörtgene oturtan matris. */
export function squareToQuad([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Quad): Matrix {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const h = (dx1 * dy3 - dx3 * dy1) / det;
  return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1];
}

export function multiply(a: Matrix, b: Matrix): Matrix {
  const at = (r: number, c: number) => (a[r * 3] ?? 0) * (b[c] ?? 0) + (a[r * 3 + 1] ?? 0) * (b[c + 3] ?? 0) + (a[r * 3 + 2] ?? 0) * (b[c + 6] ?? 0);
  return [at(0, 0), at(0, 1), at(0, 2), at(1, 0), at(1, 1), at(1, 2), at(2, 0), at(2, 1), at(2, 2)];
}

/** Ters matris (ölçeği önemsizdir, perspektifte sadeleşir). */
export function invert([a, b, c, d, e, f, g, h, i]: Matrix): Matrix {
  return [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d];
}

export const scaling = (x: number, y: number): Matrix => [x, 0, 0, 0, y, 0, 0, 0, 1];
export const placing = (x: number, y: number, w: number, h: number): Matrix => [w, 0, x, 0, h, y, 0, 0, 1];

/** CSS `matrix3d`; öğenin `transform-origin` değeri sol üst olmalı. */
export function toCss([a, b, c, d, e, f, g, h, i]: Matrix): string {
  const m = [a, d, 0, g, b, e, 0, h, 0, 0, 1, 0, c, f, 0, i];
  return `matrix3d(${m.map((v) => (v / i).toFixed(8)).join(",")})`;
}
