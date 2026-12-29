"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode, type SubmitEvent } from "react";
import { joinWaitlist } from "@/lib/waitlist/submit";
import type { Locale } from "@/i18n/config";
import { fmt } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { WaitlistState } from "@/lib/waitlist/schema";
import { captureFirstTouchUtm, readFirstTouchUtm } from "@/lib/utm";
import { trackLead } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const initial: WaitlistState = { status: "idle" };
const subscribeNever = () => () => {};

type Props = {
  lang: Locale;
  form: Dictionary["waitlist"]["form"];
  errors: Dictionary["waitlist"]["errors"];
  kvkkHref: string;
  /** Formla birlikte gönderilen ek alanlar (renk seçimi). */
  children?: ReactNode;
};

export function WaitlistForm({ lang, form, errors: messages, kvkkHref, children }: Props) {
  const [state, action, pending] = useActionState(
    (_prev: WaitlistState, formData: FormData) => joinWaitlist(formData, lang, messages),
    initial,
  );
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  /**
   * Sayfa statik HTML olarak gelir. JavaScript bağlanmadan gönderilen form düz GET yapar ve
   * ad ile e-posta adres çubuğuna düşer; o ana kadar düğme kapalı durur.
   */
  const ready = useSyncExternalStore(subscribeNever, () => true, () => false);

  useEffect(captureFirstTouchUtm, []);

  useEffect(() => {
    if (state.status === "success") trackLead({ content_name: "waitlist", ...readFirstTouchUtm() });
    // Telefonda hatalı alan ekranın üstünde kalmış olabilir; oraya götür.
    if (state.status === "error") formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  /**
   * UTM bilgisini ekleyip gönderir. `<form action>` yerine `onSubmit`: React, action bitince formu sıfırlar
   * ve hatalı gönderimden sonra seçilen renk sessizce ilk renge dönerdi.
   */
  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    for (const [k, v] of Object.entries(readFirstTouchUtm())) if (v) formData.set(k, v);
    startTransition(() => action(formData));
  };

  if (state.status === "success") {
    return <Success form={form} name={state.name} />;
  }

  const errors = state.status === "error" ? state.fieldErrors : undefined;
  const values = state.status === "error" ? state.values : undefined;

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="mt-8 space-y-6" aria-describedby={`${id}-status`}>
      {/* Botlar için bal küpü */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {form.honeypot}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {children}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${id}-name`} name="name" type="text" autoComplete="name" label={form.name} defaultValue={values?.name} error={errors?.name} />
        <Field
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          label={form.email}
          defaultValue={values?.email}
          error={errors?.email}
        />
      </div>

      <div className="space-y-1 text-[15px] leading-snug text-ink-soft">
        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5">
          <input
            type="checkbox"
            name="kvkk"
            required
            defaultChecked={values?.kvkk}
            aria-invalid={Boolean(errors?.kvkk)}
            aria-describedby={errors?.kvkk ? `${id}-kvkk-err` : undefined}
            className="mt-px size-5 shrink-0 accent-ink"
          />
          <span>
            <a href={kvkkHref} target="_blank" className="text-ink underline underline-offset-2">
              {form.kvkkLink}
            </a>{" "}
            {form.kvkkText}
          </span>
        </label>
        {errors?.kvkk && (
          <p id={`${id}-kvkk-err`} className="font-medium text-[#a3260f]">
            {errors.kvkk}
          </p>
        )}
        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5">
          <input type="checkbox" name="marketing" defaultChecked={values?.marketing} className="mt-px size-5 shrink-0 accent-ink" />
          <span>{form.marketing}</span>
        </label>
      </div>

      <div>
        <Button type="submit" size="lg" disabled={pending || !ready} className="w-full">
          {pending && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-ink/25 border-t-ink" />}
          {pending ? form.submitting : form.submit}
        </Button>
        <p id={`${id}-status`} aria-live="polite" className="mt-3 text-[15px] font-medium text-[#a3260f] empty:hidden">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: string;
  type: string;
  label: string;
  autoComplete: string;
  inputMode?: "email";
  defaultValue?: string;
  error?: string;
};

function Field({ id, label, error, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold">
        {label}
      </label>
      <input
        id={id}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(
          "h-13 w-full rounded-xl border bg-paper px-4 text-[17px] transition-colors outline-none",
          "focus:border-ink focus:ring-1 focus:ring-ink",
          error ? "border-[#a3260f]" : "border-ink/35",
        )}
        {...input}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[15px] font-medium text-[#a3260f]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Kayıt sonrası ekran: teşekkür ve arkadaşını davet et. */
function Success({ form, name }: { form: Props["form"]; name: string }) {
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  // Form kalkınca sayfa kısalır; onay mesajı ekranın dışında kalmasın.
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "center" });
  }, []);

  // Bu ekran sadece gönderimden sonra tarayıcıda çizilir, window her zaman mevcut.
  const url = `${window.location.origin}${window.location.pathname}?utm_source=referral&utm_medium=share`;

  const text = `${form.shareText} ${url}`;
  const shares = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(text)}` },
    { label: "X", href: `https://x.com/intent/post?text=${encodeURIComponent(text)}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const pill = "inline-flex h-11 items-center rounded-full border border-ink/50 px-5 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-white";

  return (
    <div ref={panel} tabIndex={-1} role="status" className="mt-8 outline-none border-t-2 border-ink pt-7">
      <p className="heading text-[2rem]">{fmt(form.successTitle, { name: name ? `, ${name}` : "" })}</p>
      <p className="mt-3 text-lg text-ink-soft">{form.successBody}</p>
      <p className="mt-8 font-semibold">{form.shareTitle}</p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {shares.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={pill}>
            {s.label}
          </a>
        ))}
        <button type="button" onClick={copy} className={pill}>
          <span aria-live="polite">{copied ? form.copied : form.copyLink}</span>
        </button>
      </div>
    </div>
  );
}
