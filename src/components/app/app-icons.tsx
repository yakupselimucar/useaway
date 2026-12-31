/** Uygulama ekranındaki simgeler. iOS'takilere benzer, elle çizildi; hepsi `currentColor` kullanır. */
import type { ReactNode } from "react";

type Props = { size: number; className?: string };

const icon = (box: string, body: ReactNode) =>
  function Icon({ size, className }: Props) {
    return (
      <svg viewBox={box} height={size} fill="currentColor" className={className}>
        {body}
      </svg>
    );
  };

const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Briefcase = icon(
  "0 0 24 24",
  <>
    <path {...stroke} strokeWidth="1.8" d="M8.2 5.6V4.7c0-1 .7-1.7 1.7-1.7h4.2c1 0 1.7.7 1.7 1.7v.9" />
    <path d="M3.2 5.4h17.6c1.2 0 2.1.9 2.1 2.1v3.9c-.7.6-1.5.8-2.4.8h-6.7V12c0-.6-.4-1-1-1h-1.6c-.6 0-1 .4-1 1v.2H3.5c-.9 0-1.7-.2-2.4-.8V7.5c0-1.2.9-2.1 2.1-2.1Z" />
    <path d="M1.1 13c.7.4 1.5.5 2.4.5h6.7v1.1c0 .6.4 1 1 1h1.6c.6 0 1-.4 1-1v-1.1h6.7c.9 0 1.7-.1 2.4-.5v5.9c0 1.2-.9 2.1-2.1 2.1H3.2c-1.2 0-2.1-.9-2.1-2.1V13Z" />
  </>,
);

export const Flame = icon(
  "0 0 24 24",
  <path
    fillRule="evenodd"
    d="M6.3 1.7C6 1 6.5.4 7.3.5c7.9.8 14 6.3 14 13.3 0 5.6-3.9 9.5-9.5 9.5-5.2 0-9-3.3-9-8.2 0-2.6 1.1-4.3 1.3-6.7.1-.9 1-1.2 1.6-.6.8.7 1.5 1.3 2.2 1.7C8.4 6.7 7.6 4.2 6.3 1.7Zm5.3 8.9c.4 1.8-3.4 3.6-3.4 6.6 0 2 1.6 3.3 3.7 3.3 2.2 0 3.8-1.4 3.8-3.5 0-1.8-.8-3.3-2-4.3-.2.8-.5 1.3-1 1.7-.1-1.4-.4-2.8-1.1-3.8Z"
  />,
);

export const Lock = icon(
  "0 0 24 24",
  <>
    <path {...stroke} strokeWidth="2.3" d="M7.8 10.5V7a4.2 4.2 0 0 1 8.4 0v3.5" />
    <rect x="4.6" y="10" width="14.8" height="12" rx="2.6" />
  </>,
);

export const UpDown = icon("0 0 24 24", <path {...stroke} strokeWidth="2.6" d="m6.5 9.2 5.5-5.4 5.5 5.4m-11 5.6 5.5 5.4 5.5-5.4" />);

export const Waves = icon(
  "0 0 24 24",
  <path {...stroke} strokeWidth="2.2" d="M6.2 9.4a6 6 0 0 1 0 5.2m3.9-7.8a11.5 11.5 0 0 1 0 10.4M14 4.2a17 17 0 0 1 0 15.6" />,
);

export const TabHome = icon(
  "0 0 24 24",
  <path fillRule="evenodd" d="M12 .2a11.8 11.8 0 1 1 0 23.6A11.8 11.8 0 0 1 12 .2Zm0 5.4a6.4 6.4 0 1 0 0 12.8 6.4 6.4 0 0 0 0-12.8Zm0 1.9a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />,
);

export const TabClock = icon(
  "0 0 24 24",
  <path fillRule="evenodd" d="M12 .2a11.8 11.8 0 1 1 0 23.6A11.8 11.8 0 0 1 12 .2Zm0 3.8a.8.8 0 0 0-.8.8v7.3H6a.8.8 0 0 0 0 1.6h6a.8.8 0 0 0 .8-.8V4.8A.8.8 0 0 0 12 4Z" />,
);

export const TabChart = icon(
  "0 0 30 24",
  <>
    <rect x=".4" y="8.2" width="8.5" height="14.8" rx="2" />
    <rect x="10.8" y="4.7" width="8.5" height="18.3" rx="2" />
    <rect x="21.2" y="1.3" width="8.5" height="21.7" rx="2" />
  </>,
);

export const TabGear = icon(
  "-12 -12 24 24",
  <>
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d="M-3.3-8-2.4-11.5Q-2.2-12-1.6-12H1.6Q2.2-12 2.4-11.5L3.3-8Z" transform={`rotate(${i * 45})`} />
    ))}
    <path fillRule="evenodd" d="M0-9.2a9.2 9.2 0 1 1 0 18.4A9.2 9.2 0 0 1 0-9.2Zm0 5.2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
  </>,
);

export function Status() {
  return (
    <svg viewBox="0 0 86 15" width="86" height="15" fill="currentColor">
      {[6.8, 9, 11.6, 14].map((h, i) => (
        <rect key={h} x={i * 5.7} y={14.5 - h} width="3.7" height={h} rx="1.8" />
      ))}
      <g {...stroke} strokeWidth="2.7">
        <path d="M30.2 4.7a12.3 12.3 0 0 1 16.6 0" />
        <path d="M33.7 8.2a7 7 0 0 1 9.6 0" />
      </g>
      <path d="M38.5 14.3c-.3 0-.6-.1-.8-.4l-1.7-1.7c-.4-.4-.3-1 .1-1.3a4.5 4.5 0 0 1 4.8 0c.4.3.5.9.1 1.3l-1.7 1.7c-.2.3-.5.4-.8.4Z" />
      <path d="M61 .4h16.7v13.7H61c-2.7 0-4.5-1.8-4.5-4.5V4.9C56.5 2.2 58.3.4 61 .4Z" />
      <path d="M77.7.4h.9c2.7 0 4.5 1.8 4.5 4.5v4.7c0 2.7-1.8 4.5-4.5 4.5h-.9V.4Zm6.1 4.4c1.3.3 2 1.3 2 2.5s-.7 2.2-2 2.5v-5Z" fillOpacity=".33" />
    </svg>
  );
}

/** NFC penceresindeki telefon; okununca yerine onay işareti gelir. */
export function PhoneWaves() {
  return (
    <svg viewBox="0 0 84 60" width="84" height="60" {...stroke} strokeWidth="2.2">
      <rect x="28.5" y="4" width="27" height="52" rx="5.5" />
      <path d="M39 7.6h6M37.5 52h9" />
      <path d="M21.5 20.5a16 16 0 0 0 0 19M14 15.5a25 25 0 0 0 0 29M62.5 20.5a16 16 0 0 1 0 19M70 15.5a25 25 0 0 1 0 29" />
    </svg>
  );
}

export function ReadCheck({ shown }: { shown: boolean }) {
  return (
    <svg viewBox="0 0 60 60" width="60" height="60" {...stroke} strokeWidth="2.6">
      <circle cx="30" cy="30" r="27" />
      <path
        d="m18.5 31 8 8 15.5-17.5"
        pathLength={1}
        strokeDasharray="1"
        className="transition-[stroke-dashoffset] duration-300 ease-out"
        style={{ strokeDashoffset: shown ? 0 : 1, transitionDelay: shown ? "120ms" : "0ms" }}
      />
    </svg>
  );
}
