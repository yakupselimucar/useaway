import type { SVGProps } from "react";

/** Projede kullanılan ikonlar. Hepsi `currentColor` ile boyanır. */
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const Plus = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={20} height={20} {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={18} height={18} {...base} strokeWidth={2.2} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...p}>
    <path d="M4 8.5h16M4 15.5h16" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
