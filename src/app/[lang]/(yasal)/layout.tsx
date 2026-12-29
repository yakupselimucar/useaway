import Link from "next/link";
import { getCurrentDictionary, getCurrentLocale } from "@/i18n/current";
import { Footer } from "@/components/layout/footer";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";

export default async function LegalLayout({ children }: { children: React.ReactNode }) {
  const lang = await getCurrentLocale();
  const dict = await getCurrentDictionary();

  return (
    <>
      <header className="border-b border-line">
        <Container className="flex h-16 items-center justify-between">
          <Link href={`/${lang}`} aria-label={dict.ui.homeLabel}>
            <Logo />
          </Link>
          <LanguageSwitcher lang={lang} label={dict.language.switchLabel} />
        </Container>
      </header>
      <main id="icerik">
        <Container className="max-w-[52rem] py-16 md:py-24">
          <p className="mb-10 border-l-2 border-signal-deep pl-4 text-[15px]">{dict.legal.draftNote}</p>
          {children}
        </Container>
      </main>
      <Footer lang={lang} dict={dict} />
    </>
  );
}
