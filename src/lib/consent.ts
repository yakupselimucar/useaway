/**
 * Çerez onayının tek kaynağı. Tercih localStorage'da tutulur ve değiştiğinde
 * `consentchange` olayı yayınlanır; analitik yükleyici bu olayı dinler.
 */
export type Consent = "granted" | "denied";

const KEY = "cookie-consent";
export const CONSENT_EVENT = "consentchange";
export const OPEN_CONSENT_EVENT = "consentopen";

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Gizli sekme vb. durumlarda depolama kapalı olabilir; tercih sadece bu oturumda geçerli olur.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}
