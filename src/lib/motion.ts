/** Hareketin ortak matematiği: kaydırma yumuşatması ve uygulamanın kullandığı eğriler. */

/** Uygulamadaki `Easing.inOut(Easing.cubic)`. */
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
/** Uygulamadaki `Easing.out(Easing.quad)`. */
export const easeOutQuad = (t: number) => 1 - (1 - t) ** 2;
/** Uygulamadaki `Easing.inOut(Easing.sin)`. */
export const easeInOutSine = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

/**
 * 1'den 0'a dönen yay: uygulamadaki `withSpring(0, { damping, stiffness })`, kütle 1.
 * Kapalı formülle hesaplanır; ekran 60 ya da 120 Hz olsun, hareket aynı kalır.
 */
export function springToZero(ms: number, damping: number, stiffness: number): number {
  const t = ms / 1000;
  const decay = damping / 2;
  const freq = Math.sqrt(Math.max(1e-6, stiffness - decay * decay));
  return Math.exp(-decay * t) * (Math.cos(freq * t) + (decay / freq) * Math.sin(freq * t));
}

export type Follower = {
  value: number;
  velocity: number;
};

/**
 * Hedefi kritik sönümlü yayla izler: tekerleğin tık tık gelen hareketi tek bir akışa dönüşür, hedefi aşmaz.
 * `smooth`, hedefe varma süresi (ms). Hedefe oturunca `true` döner.
 */
export function follow(state: Follower, target: number, dt: number, smooth: number): boolean {
  const omega = 2 / smooth;
  const decay = Math.exp(-omega * dt);
  const gap = state.value - target;
  const pull = (state.velocity + omega * gap) * dt;
  state.value = target + (gap + pull) * decay;
  state.velocity = (state.velocity - omega * pull) * decay;
  if (Math.abs(state.value - target) > 0.0004 || Math.abs(state.velocity) > 0.00002) return false;
  state.value = target;
  state.velocity = 0;
  return true;
}
