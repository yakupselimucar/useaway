"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/** Meta Pixel'in resmi yükleme kodu; sadece onay verildikten sonra çalıştırılır. */
function loadMetaPixel(id: string) {
  if (window.fbq) return;
  type Queue = ((...args: unknown[]) => void) & { queue: unknown[][]; callMethod?: (...a: unknown[]) => void; loaded?: boolean; version?: string; push?: unknown };
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Queue;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;
  window.fbq = fbq as unknown as Window["fbq"];
  window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", id);
  fbq("track", "PageView");
}

/**
 * Pazarlama araçlarını çerez onayına göre yükler.
 * `NEXT_PUBLIC_META_PIXEL_ID` tanımlı değilse hiçbir şey yapmaz.
 */
export function Analytics() {
  useEffect(() => {
    if (!PIXEL_ID) return;
    const pixelId = PIXEL_ID;
    const apply = (consent: Consent | null) => {
      if (consent === "granted") loadMetaPixel(pixelId);
    };
    apply(readConsent());
    const onChange = (e: Event) => apply((e as CustomEvent<Consent>).detail);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return null;
}
