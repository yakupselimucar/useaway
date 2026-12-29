import { cn } from "@/lib/cn";

type Props = { steps: number; active: number; className?: string };

/** Sahnenin dakika cetveli: her adım beş çizgi. Kaçıncı tıkta olduğunu gösterir. */
export function Ticks({ steps, active, className }: Props) {
  return (
    <div aria-hidden className={cn("absolute top-1/2 right-5 hidden -translate-y-1/2 flex-col items-end gap-[9px] lg:flex", className)}>
      {Array.from({ length: (steps - 1) * 5 + 1 }, (_, i) => {
        const major = i % 5 === 0;
        const on = i === active * 5;
        return (
          <span
            key={i}
            className={cn(
              "h-px bg-current transition-[width,opacity] duration-500 ease-out-soft",
              on ? "w-9 opacity-100" : major ? "w-4 opacity-45" : "w-2 opacity-25",
            )}
          />
        );
      })}
    </div>
  );
}
