/**
 * Reklam/analitik olaylarını tek yerden tetikler.
 * Meta Pixel (`fbq`) veya Google (`gtag`) yüklenmişse (yani kullanıcı onay verdiyse)
 * çalışır; yüklenmemişse sessizce hiçbir şey yapmaz.
 */
type Fbq = (cmd: "init" | "track", event: string, params?: Record<string, unknown>) => void;
type Gtag = (cmd: "event", event: string, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: unknown;
    gtag?: Gtag;
  }
}

/** Ziyaretçi ödeme için Shopier'e geçerken. Satışın kendisi Shopier'de olduğu için burada görünmez. */
export function trackCheckout(params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "InitiateCheckout", params);
  window.gtag?.("event", "begin_checkout", params);
}

export function trackLead(params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Lead", params);
  window.gtag?.("event", "generate_lead", params);
}
