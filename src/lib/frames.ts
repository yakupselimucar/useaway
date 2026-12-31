/** Kare dizilerini indirir: önce ana pozlar, sonra seyrekten sıka. İnene kadar en yakın hazır kare kullanılır. */
export class Frames {
  private readonly images = new Map<number, HTMLImageElement>();
  private stopped = false;

  constructor(
    private readonly url: (i: number) => string,
    private readonly onLoad: () => void,
  ) {}

  nearest(want: number): { index: number; image: HTMLImageElement } | null {
    let best = -1;
    for (const i of this.images.keys()) if (best < 0 || Math.abs(i - want) < Math.abs(best - want)) best = i;
    const image = this.images.get(best);
    return image ? { index: best, image } : null;
  }

  /** `only` verilirse yalnız `first` iner (hareket azaltılmış ya da veri tasarrufu). */
  async load(all: readonly number[], first: readonly number[], only: boolean) {
    await Promise.all(first.map((i) => this.one(i)));
    if (only) return;
    const rest = all.filter((i) => !first.includes(i));
    const order = [...rest.filter((i) => i % 4 === 0), ...rest.filter((i) => i % 4 === 2), ...rest.filter((i) => i % 2 === 1)];
    const worker = async () => {
      for (let i = order.shift(); i !== undefined && !this.stopped; i = order.shift()) await this.one(i);
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  }

  stop() {
    this.stopped = true;
  }

  private async one(i: number) {
    const image = new Image();
    image.src = this.url(i);
    try {
      await image.decode();
    } catch {
      return; // Tek kare inmezse komşusu gösterilir.
    }
    if (this.stopped) return;
    this.images.set(i, image);
    this.onLoad();
  }
}

/** Hareketi azalt ayarı ya da veri tasarrufu: yalnız ana pozlar gösterilir. */
export function prefersStill(): boolean {
  const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const pad = (i: number) => String(i).padStart(3, "0");
