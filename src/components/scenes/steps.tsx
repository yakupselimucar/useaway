import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { items: readonly { key: string; content: ReactNode }[]; active: number; className?: string };

/**
 * Sahnenin üst üste duran adımları; yalnız etkin olan görünür.
 * Görünmeyenler DOM'da kalır ki ekran okuyucu ve arama motoru hepsini okuyabilsin.
 */
export function Steps({ items, active, className }: Props) {
  return (
    <ol className={cn("grid", className)}>
      {items.map((s, i) => (
        <li
          key={s.key}
          className={cn(
            "col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out-soft",
            i === active ? "opacity-100 delay-100" : "pointer-events-none opacity-0 duration-200",
            i < active && "-translate-y-4",
            i > active && "translate-y-4",
          )}
        >
          {s.content}
        </li>
      ))}
    </ol>
  );
}
