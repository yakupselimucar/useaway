import { easeInOutCubic, easeOutQuad, springToZero } from "./motion";

/**
 * away uygulamasının ana ekranındaki hareket (uygulama deposu: `src/app/(tabs)/index.tsx`,
 * `components/device/use-face-reveal.ts`). Süreler, eğriler ve yaylar oradakilerin aynısı;
 * uygulama değişirse burası da değişmeli. React ve DOM bilmez, yalnız değer üretir.
 */

/** Basılı tutulan cihazın yaklaşma süresi. */
const HOLD = 1150;
/** Cihaz yerine oturduktan sonra NFC penceresinin açılmasına kadar geçen süre. */
const SHEET_AFTER = 280;
/** Onay işaretinin ekranda kaldığı süre, pencerenin inişi ve cihazın tepki vermesi. */
const READ = 900;
const SHEET_OUT = 380;
const REACT = 250;
const FOLLOW = 1000;
const RECEDE = 1150;
const REVEAL = 900;

/** Sahnenin istediği durum: telefon uzakta, basılı tutuluyor, away'e değdi. */
export type AppStage = "idle" | "hold" | "session";
/** Ekranda görünen durum. `scan`: NFC penceresi açık, `read`: okundu, `closing`: pencere iniyor. */
export type AppPhase = "idle" | "hold" | "scan" | "read" | "closing" | "session";

type Tween = (now: number) => { value: number; done: boolean };

const timing = (from: number, to: number, start: number, duration: number, ease: (t: number) => number): Tween => (now) => {
  const t = duration > 0 ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
  return { value: from + (to - from) * ease(t), done: t === 1 };
};

const release = (from: number, start: number): Tween => (now) => {
  const ms = now - start;
  return { value: from * springToZero(ms, 18, 150), done: ms > 900 };
};

/** Oturma sıçraması: 110 ms'de 1'e çıkar, yayla 0'a döner. */
const bounce = (start: number): Tween => (now) => {
  const ms = now - start;
  if (ms < 110) return { value: easeOutQuad(Math.max(0, ms) / 110), done: false };
  return { value: springToZero(ms - 110, 7, 220), done: ms > 2000 };
};

export class AppMotion {
  /** 0: cihaz uzakta, yandan görünür. 1: yakında, üst yüzü ekrana dönük. */
  near = 0;
  /** Oturma sıçraması. */
  seat = 0;
  /** Cihazın üstündeki sayacın belirmesi. */
  reveal = 0;
  phase: AppPhase = "idle";

  private stage: AppStage = "idle";
  private tweens: Partial<Record<"near" | "seat" | "reveal", Tween>> = {};
  private queue: { at: number; run: (now: number) => void }[] = [];

  /** `still`: hareket azaltılmış; her durum son haliyle, geçişsiz gelir. */
  constructor(
    private readonly onPhase: (phase: AppPhase) => void,
    private readonly still = false,
  ) {}

  to(stage: AppStage, now: number) {
    if (stage === this.stage) return;
    this.stage = stage;
    this.queue = [];
    if (this.still) return this.jump(stage);
    if (stage === "session") return this.read(now);
    if (stage === "hold") return this.hold(now);
    this.leave(now);
  }

  /** Bir ekran karesi ilerletir. */
  tick(now: number) {
    for (const key of ["near", "seat", "reveal"] as const) {
      const step = this.tweens[key]?.(now);
      if (!step) continue;
      this[key] = step.value;
      if (step.done) delete this.tweens[key];
    }
    const due = this.queue.filter((e) => e.at <= now);
    if (due.length) {
      this.queue = this.queue.filter((e) => e.at > now);
      for (const e of due) e.run(now);
    }
  }

  private hold(now: number) {
    // Geri kaydırılınca oturum hiç başlamamış sayılır: cihaz yakında kalır, pencere yeniden okutmayı bekler.
    const waiting = this.phase !== "idle" && this.phase !== "hold";
    this.show(waiting ? "closing" : "hold");
    this.tweens.reveal = timing(this.reveal, 0, now, 450, easeOutQuad);
    const travel = HOLD * (1 - this.near);
    this.tweens.near = timing(this.near, 1, now, travel, easeInOutCubic);
    this.after(now, travel, (t) => {
      if (!waiting) this.tweens.seat = bounce(t);
      this.after(t, SHEET_AFTER, () => this.show("scan"));
    });
  }

  private read(now: number) {
    if (this.phase === "scan") {
      this.show("read");
      this.after(now, READ, (t) => {
        this.show("closing");
        this.after(t, SHEET_OUT + REACT, (u) => this.begin(u));
      });
      return;
    }
    // Hızlı kaydırıldıysa pencere hiç açılmadan oturum başlar; cihaz arkasından yetişir.
    this.tweens.near = timing(this.near, 1, now, this.near < 1 ? FOLLOW : 0, easeInOutCubic);
    this.begin(now);
  }

  private begin(now: number) {
    this.show("session");
    this.tweens.reveal = timing(this.reveal, 1, now, REVEAL, easeInOutCubic);
  }

  private leave(now: number) {
    const held = this.phase === "hold";
    this.show("idle");
    this.tweens.reveal = timing(this.reveal, 0, now, 450, easeOutQuad);
    this.tweens.near = held ? release(this.near, now) : timing(this.near, 0, now, RECEDE, easeInOutCubic);
  }

  private jump(stage: AppStage) {
    this.tweens = {};
    this.near = stage === "idle" ? 0 : 1;
    this.reveal = stage === "session" ? 1 : 0;
    this.show(stage === "hold" ? "scan" : stage);
  }

  private after(now: number, ms: number, run: (now: number) => void) {
    this.queue.push({ at: now + ms, run });
  }

  private show(phase: AppPhase) {
    if (phase === this.phase) return;
    this.phase = phase;
    this.onPhase(phase);
  }
}

/* ── cihazın ekrandaki yeri: uygulamadaki `components/device/geometry.ts` ── */

/** Modelin yüksekliğinin yarıçapına oranı. */
const THICKNESS = 13 / 32;
const FAR = { y: 0.63, scale: 0.52, angle: 17 } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const deviceRadius = (width: number, height: number) => Math.min(width - 48, height * 0.86) / 2;

/** Cihazın bakış açısı (radyan); kareler `near` değerine eşit aralıklarla çizildi. */
export const deviceAngle = (near: number) => (lerp(FAR.angle, 90, near) * Math.PI) / 180;

export function deviceGeometry(near: number, seat: number, width: number, height: number) {
  const angle = deviceAngle(near);
  const scale = lerp(FAR.scale, 1, near) * (1 + seat * 0.022);
  const side = deviceRadius(width, height) * scale * THICKNESS * Math.cos(angle);
  return { scale, top: lerp(height * FAR.y, height * 0.5, near) - side / 2 };
}
