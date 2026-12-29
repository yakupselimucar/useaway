import { getImageProps } from "next/image";
import type { Photo } from "@/lib/images";
import { cn } from "@/lib/cn";

type Props = {
  photo: Photo;
  eager?: boolean;
  /** Geniş kadrajın ne zaman kullanılacağı (medya sorgusu). */
  wideWhen?: string;
  className?: string;
};

/** Yatay ekranda geniş, dik ekranda dikey kadraj. İkisi ayrı çekim olduğu için kırpma ürünü kesmez. */
export function ArtPhoto({ photo, eager = false, wideWhen = "(min-aspect-ratio: 1/1)", className }: Props) {
  const common = { alt: photo.alt, sizes: "100vw", quality: 80 };
  const wide = getImageProps({ ...common, src: photo.src, width: 2400, height: 1350 }).props;
  const { srcSet: tallSet, ...rest } = getImageProps({ ...common, src: photo.mobileSrc, width: 1300, height: 2311 }).props;

  return (
    <picture>
      <source media={wideWhen} srcSet={wide.srcSet ?? wide.src} sizes="(max-aspect-ratio: 1/1) 185vw, 100vw" />
      <source srcSet={tallSet ?? rest.src} sizes="100vw" />
      <img
        {...rest}
        alt={photo.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className={cn("size-full object-cover", className)}
      />
    </picture>
  );
}
