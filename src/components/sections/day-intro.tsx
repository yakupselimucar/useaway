import type { Dictionary } from "@/i18n/types";
import { Container } from "@/components/ui/container";

/** Dört anlık gün sahnesinin başlığı. */
export function DayIntro({ day }: { day: Dictionary["day"] }) {
  return (
    <section id="kimler-icin" data-tone="day" className="bg-haze">
      <Container className="py-28 md:py-44">
        <h2 className="display max-w-[12ch] text-[clamp(2.8rem,8vw,8.5rem)]">{day.title}</h2>
        <p className="mt-6 max-w-[34rem] text-xl leading-snug text-ink-soft md:mt-10 md:text-2xl">{day.body}</p>
      </Container>
    </section>
  );
}
