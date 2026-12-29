import Link from "next/link";
import { getCurrentDictionary, getCurrentLocale } from "@/i18n/current";
import Image from "next/image";
import { buttonClass } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

export default async function NotFound() {
  const [dict, lang] = await Promise.all([getCurrentDictionary(), getCurrentLocale()]);

  return (
    <main id="icerik" className="grid min-h-svh place-items-center bg-haze px-5 py-16 text-center">
      <div className="flex max-w-lg flex-col items-center">
        <Link href={`/${lang}`} aria-label={dict.ui.homeLabel}>
          <Logo />
        </Link>
        <Image src="/images/disk.webp" alt="" width={160} height={160} className="mt-16" />
        <h1 className="display mt-12 text-[clamp(2.5rem,6vw,4rem)]">{dict.notFound.title}</h1>
        <p className="mt-4 text-lg text-ink-soft">{dict.notFound.body}</p>
        <Link href={`/${lang}`} className={buttonClass("dark", "lg", "mt-10")}>
          {dict.notFound.cta}
        </Link>
      </div>
    </main>
  );
}
