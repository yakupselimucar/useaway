import { z } from "zod";
import { COLOR_IDS } from "@/lib/colors";
import type { Dictionary } from "@/i18n/types";

type Errors = Dictionary["waitlist"]["errors"];

/** Form alanları ve doğrulama kuralları; hata mesajları seçili dilde gelir. */
export function createWaitlistSchema(errors: Errors) {
  return z.object({
    name: z.string().trim().min(2, errors.name).max(80, errors.nameLong),
    email: z.string().trim().toLowerCase().pipe(z.email(errors.email)),
    /** KVKK aydınlatma metninin okunduğu onayı: zorunlu. */
    kvkk: z.literal("on", { message: errors.kvkk }),
    /** Ticari elektronik ileti izni (İYS): isteğe bağlı, varsayılan olarak işaretsiz. */
    marketing: z.literal("on").optional(),
    /** Renk tercihi: ilk üretimde hangi renkten kaç adet basılacağını planlamak için. */
    color: z.enum(COLOR_IDS).optional().catch(undefined),
  });
}

/** Reklam kaynağını ölçmek için formla birlikte gönderilen UTM alanları. */
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export type WaitlistState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<"name" | "email" | "kvkk", string>>;
      values?: { name: string; email: string; kvkk: boolean; marketing: boolean };
    };
