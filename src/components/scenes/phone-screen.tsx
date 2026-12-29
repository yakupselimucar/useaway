import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";

/** Ekranın çizildiği taban boyut (px); sahne bunu render'daki telefona perspektifle oturtur. */
export const SCREEN = { w: 330, h: 702 } as const;

type Props = { screen: Dictionary["tap"]["screen"]; locked: boolean };

/** Telefonun ekranı. Dokunmadan önce bildirimlerle dolu kilit ekranı, dokununca away'in sakin ekranı. */
export function PhoneScreen({ screen, locked }: Props) {
  return (
    <div
      className="relative overflow-hidden rounded-[44px] bg-[#0b1019] text-haze"
      style={{ width: SCREEN.w, height: SCREEN.h }}
    >
      <div className={cn("absolute inset-0 px-5 pt-14 transition-opacity duration-300", locked ? "opacity-0" : "opacity-100")}>
        <p className="clock text-center text-[92px]">{screen.time}</p>
        <div className="mt-9 space-y-2.5">
          {screen.notifications.map((n) => (
            <div key={n.app} className="rounded-[20px] bg-[#263149] px-4 py-3.5">
              <p className="text-[14px] font-semibold text-signal">{n.app}</p>
              <p className="mt-0.5 text-[17px] leading-snug">{n.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "absolute inset-0 bg-paper px-8 pt-20 text-ink transition-[clip-path] duration-700 ease-out-soft",
          // Kilit ekranı, away'e değen üst kenardan aşağı doğru açılır.
          locked ? "[clip-path:circle(150%_at_50%_0%)]" : "[clip-path:circle(0%_at_50%_0%)]",
        )}
      >
        <p className="heading text-[46px]">{screen.locked}</p>
        <p className="mt-3 text-[21px] text-ink-soft">{screen.lockedNote}</p>
        <p className="mt-12 text-[17px] text-muted">{screen.openLabel}</p>
        <ul className="mt-2 text-[25px] font-semibold tracking-[-0.02em]">
          {screen.open.map((o) => (
            <li key={o} className="border-t border-line py-3 first:border-t-0">
              {o}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
