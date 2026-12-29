import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "light" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-signal text-ink hover:bg-signal-deep",
  dark: "bg-ink text-white hover:bg-dusk-soft",
  light: "bg-paper text-ink hover:bg-white",
  outline: "border border-ink/50 text-ink hover:border-ink hover:bg-ink hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-4.5 text-[15px]",
  md: "h-11 px-6 text-[15px]",
  lg: "h-14 px-8 text-[17px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap",
    "transition-[background-color,border-color,color,transform] duration-300 ease-out-soft active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: Variant; size?: Size };

/** Bağlantılar için buton görünümlü `<a>`. */
export function ButtonLink({ variant, size, className, ...props }: ComponentProps<"a"> & Common) {
  return <a className={buttonClass(variant, size, className)} {...props} />;
}

export function Button({ variant, size, className, type = "button", ...props }: ComponentProps<"button"> & Common) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}
