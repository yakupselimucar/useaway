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

export type Quad = readonly (readonly [number, number])[];

/**
 * `w`×`h` boyutundaki bir öğeyi dört köşesinden ekrandaki dörtgene oturtan CSS matrisi.
 * Telefonun ekranı bu sayede gerçek HTML olarak kalıyor: metni çevrilebiliyor ve keskin.
 */
export function quadToMatrix(w: number, h: number, q: Quad): string {
  const [a, b, c, d] = q;
  if (!a || !b || !c || !d) return "none";
  const [x0, y0] = a;
  const [x1, y1] = b;
  const [x2, y2] = c;
  const [x3, y3] = d;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const k = (dx1 * dy3 - dx3 * dy1) / det;
  const m = [
    (x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w,
    (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h,
    0, 0, 1, 0,
    x0, y0, 0, 1,
  ];
  return `matrix3d(${m.map((v) => v.toFixed(7)).join(",")})`;
}
