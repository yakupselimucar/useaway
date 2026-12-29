import Link from "next/link";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/i18n/paths";
import type { Dictionary } from "@/i18n/types";
import { Container } from "@/components/ui/container";
import { CookieSettingsButton } from "./cookie-consent";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { TimeSpent } from "./time-spent";

type Props = { lang: Locale; dict: Dictionary; /** Ana sayfada kapanış cümlesi görünür, yasal sayfalarda görünmez. */ closing?: boolean };

const linkClass = "inline-flex items-center text-[17px] max-lg:min-h-11 text-haze/85 underline-offset-4 hover:text-white hover:underline";

export function Footer({ lang, dict, closing = false }: Props) {
  const f = dict.footer;
  const columns = [
    { title: f.supportTitle, links: [{ label: f.supportPage, href: pageHref(lang, "support") }, ...f.support] },
    {
      title: f.legalTitle,
      links: [
        ...Object.values(dict.legal.docs).map((d) => ({ label: d.title, href: `/${lang}/${d.path}/` })),
        { label: f.appPrivacy, href: pageHref(lang, "appPrivacy") },
      ],
    },
    { title: f.socialTitle, links: site.social },
  ];

  return (
    <footer data-tone="night" className="bg-dusk text-haze">
      <Container className="pt-24 pb-10 md:pt-36">
        {closing && <TimeSpent footer={f} />}

        <div className={closing ? "mt-24 grid gap-12 md:mt-40 lg:grid-cols-[1fr_1.6fr]" : "grid gap-12 lg:grid-cols-[1fr_1.6fr]"}>
          <Link href={`/${lang}`} aria-label={dict.ui.homeLabel} className="flex min-h-11 items-center self-start">
            <Logo className="h-9" />
          </Link>
          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((col, i) => (
              <div key={col.title}>
                <h2 className="text-[17px] font-semibold">{col.title}</h2>
                <ul className="mt-2 lg:mt-4 lg:space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className={linkClass} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                  {i === 1 && (
                    <li>
                      <CookieSettingsButton className={linkClass}>{dict.cookie.title}</CookieSettingsButton>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-dusk-line pt-6 text-[15px] text-haze/75">
          <p>
            © {site.foundedYear} {site.name}. {f.rights} {f.madeIn}
          </p>
          <LanguageSwitcher lang={lang} label={dict.language.switchLabel} />
        </div>
      </Container>
    </footer>
  );
}
