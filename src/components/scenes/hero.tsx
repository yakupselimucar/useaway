import type { Dictionary } from "@/i18n/types";
import type { Purchase } from "@/lib/purchase";
import { ArtPhoto } from "@/components/ui/art-photo";
import { ButtonLink } from "@/components/ui/button";

type Props = { hero: Dictionary["hero"]; purchase: Purchase };

/**
 * Açılış. Başlığın iki cümlesi kasıtlı olarak birbirinden uzak: ilki insanların,
 * ikincisi cihazın hizasında. Ürünün fikri (mesafe) yerleşimin kendisinde.
 */
export function Hero({ hero, purchase }: Props) {
  return (
    <section data-tone="photo" aria-labelledby="acilis-baslik" className="relative overflow-hidden bg-haze-deep max-md:portrait:pb-24">
      {/* Telefonda bölüm ekrandan biraz uzun: Safari'nin alt çubuğunun arkasından sıradaki gece sahnesi görünmesin. */}
      <div className="mx-auto flex h-svh min-h-[640px] max-w-[1600px] flex-col px-5 pt-18 pb-7 md:px-10 md:pt-28 md:pb-12 short:min-h-[330px] short:pt-18 short:pb-5">
        <div className="flex flex-1 flex-col portrait:relative">
          {/*
            Dik ekranda fotoğrafın altı başlığın alt satırına bağlıdır: ekran ne kadar kısa olursa olsun
            ürün "uzakta" satırının hemen üstünde kalır, yazı ürüne binmez.
          */}
          <div className="absolute -top-18 -bottom-[calc(11.4vw-8px)] -inset-x-5 md:-inset-x-10 md:-top-28 md:bottom-0 portrait:[mask-image:linear-gradient(to_bottom,black_80%,transparent)] landscape:inset-0">
            <ArtPhoto photo={hero.media} eager wideWhen="(min-width: 768px), (orientation: landscape)" className="object-[72%_100%] md:object-[80%_100%] landscape:object-[60%_70%] short:object-[60%_45%]" />
            {/* Telefonda başlık koyu tavana denk geliyor; üstüne sis iner. */}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(228_233_237/0.8),transparent_34%)] landscape:hidden" />
          </div>
          <h1
            id="acilis-baslik"
            className="display relative flex flex-1 flex-col justify-between text-[clamp(2rem,10.4vw,3.6rem)] md:text-[clamp(3.25rem,6vw,6.75rem)] short:text-[2.6rem]"
          >
            <span>{hero.near} </span>
            <span>{hero.far}</span>
          </h1>
        </div>
        <p className="relative mt-3 max-w-[25rem] text-[17px] leading-snug font-medium max-[359px]:text-base md:mt-5 md:text-xl short:mt-2 short:max-w-[28rem] short:text-base">{hero.body}</p>
        <div className="relative mt-4 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-7 short:mt-4">
          <ButtonLink href={purchase.href} size="lg" className="w-full wide:w-auto short:h-12">
            {purchase.label}
          </ButtonLink>
          <a href="#nasil-calisir" className="hidden py-2.5 text-[17px] font-semibold underline underline-offset-[6px] wide:block">
            {hero.how}
          </a>
        </div>
        <p className="relative mt-3 text-center text-[15px] font-medium text-balance md:mt-5 md:text-left short:hidden">{hero.note}</p>
      </div>

      <div aria-hidden className="nightfall pointer-events-none absolute inset-0 bg-dusk" />
    </section>
  );
}
