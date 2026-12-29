import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { createWaitlistSchema, UTM_KEYS, type WaitlistState } from "@/lib/waitlist/schema";

/** Kayıtların gittiği adres. Derleme anında gömülür ve tarayıcıda görünür: gizli anahtar koyma. */
const ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_WEBHOOK_URL;

/**
 * Bekleme listesi gönderimi. GitHub Pages'te sunucu olmadığı için kayıt tarayıcıdan gider.
 * Gövde form kodlamalı: ön kontrol (CORS preflight) istemez, Google Apps Script, Formspree ve Make kabul eder.
 */
export async function joinWaitlist(
  formData: FormData,
  lang: Locale,
  errors: Dictionary["waitlist"]["errors"],
): Promise<WaitlistState> {
  // Bal küpü: botlar bu gizli alanı doldurur, insanlar görmez.
  if (formData.get("company")) {
    return { status: "success", name: "" };
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
  };
  /** Hata dönünce form sıfırlanmasın diye girilenler geri gönderilir. */
  const values = { ...raw, kvkk: formData.has("kvkk"), marketing: formData.has("marketing") };

  const parsed = createWaitlistSchema(errors).safeParse({
    ...raw,
    kvkk: formData.get("kvkk") ?? undefined,
    marketing: formData.get("marketing") ?? undefined,
    color: formData.get("color") ?? undefined,
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<"name" | "email" | "kvkk", string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "name" || key === "email" || key === "kvkk") fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: errors.generic, fieldErrors, values };
  }

  const now = new Date().toISOString();
  const body = new URLSearchParams({
    name: parsed.data.name,
    email: parsed.data.email,
    color: parsed.data.color ?? "",
    marketingConsent: String(parsed.data.marketing === "on"),
    kvkkConsentAt: now,
    locale: lang,
    source: window.location.href,
    createdAt: now,
  });
  for (const key of UTM_KEYS) {
    const v = formData.get(key);
    if (typeof v === "string" && v) body.set(key, v.slice(0, 200));
  }

  try {
    // Adres yoksa hata verir: kayıtlar sessizce kaybolmasın diye.
    if (!ENDPOINT) throw new Error("NEXT_PUBLIC_WAITLIST_WEBHOOK_URL tanımlı değil");
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Kayıt adresi ${res.status} döndürdü`);
  } catch (error) {
    console.error("[waitlist] kayıt başarısız", error);
    return { status: "error", message: errors.server, values };
  }

  return { status: "success", name: parsed.data.name.split(" ")[0] ?? parsed.data.name };
}
