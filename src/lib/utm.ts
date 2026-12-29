import { UTM_KEYS, type Utm } from "@/lib/waitlist/schema";

const STORAGE_KEY = "first-touch-utm";

/**
 * Ziyaretçinin siteye ilk geldiği reklamın UTM bilgisini oturum boyunca saklar.
 * Böylece sayfada gezinip sonra kayıt olsa da hangi reklamdan geldiği kaybolmaz.
 */
export function captureFirstTouchUtm() {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const utm: Utm = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) utm[k] = v;
    }
    if (Object.keys(utm).length > 0) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
  } catch {
    // Depolama kapalıysa UTM sadece eksik kalır.
  }
}

export function readFirstTouchUtm(): Utm {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Utm) : {};
  } catch {
    return {};
  }
}
