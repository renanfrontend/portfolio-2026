"use client";

import { useId, useState, type CSSProperties } from "react";

type BeforeAfterSliderProps = { before: string; after: string; label: string };

/** Ilustração em SVG da região dos olhos; `defined` desenha a sobrancelha depois do design com henna. */
function BrowIllustration({ defined }: { defined: boolean }) {
  return (
    <svg viewBox="0 0 400 240" className="block h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={defined ? "skin-after" : "skin-before"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={defined ? "#f3d6c6" : "#eccbb9"} />
          <stop offset="1" stopColor={defined ? "#e6bba5" : "#dfb29c"} />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${defined ? "skin-after" : "skin-before"})`} />
      {defined ? (
        <path d="M92 104 C126 70 200 50 252 58 C280 62 300 74 312 92 C292 82 262 74 232 74 C186 74 140 86 98 110 Z" fill="#4a2c22" />
      ) : (
        <g stroke="#8a6a5a" strokeLinecap="round" opacity="0.75">
          <path d="M104 100 C142 74 204 60 254 66 C278 69 296 80 304 90" fill="none" strokeWidth="5" strokeDasharray="2 6" />
          <path d="M128 92 l6 -9 M162 80 l7 -8 M214 70 l6 -6 M268 72 l8 4" strokeWidth="2.5" />
        </g>
      )}
      <path d="M118 158 Q200 104 282 158 Q200 196 118 158 Z" fill="#fff" stroke="#5a3b33" strokeWidth="3" />
      <circle cx="200" cy="155" r="25" fill="#6b4a3a" />
      <circle cx="200" cy="155" r="11" fill="#1f1410" />
      <circle cx="208" cy="147" r="5" fill="#fff" opacity="0.85" />
      <path d="M128 150 l-10 -10 M150 136 l-6 -13 M176 127 l-3 -14 M200 124 v-14 M224 127 l3 -14 M250 136 l6 -13 M272 150 l10 -10" stroke="#2b1d1a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Comparador antes/depois: o input range (acessível por teclado) controla o recorte da camada "depois". */
export function BeforeAfterSlider({ before, after, label }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const id = useId();
  const style = { "--pos": `${position}%` } as CSSProperties;

  return (
    <div
      style={style}
      className="relative aspect-[5/3] w-full overflow-hidden rounded-3xl border border-(--st-border) shadow-[0_20px_50px_-30px_rgb(43_29_26/0.5)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-(--st-accent)"
    >
      <BrowIllustration defined={false} />
      <div className="absolute inset-0 [clip-path:inset(0_0_0_var(--pos))]">
        <BrowIllustration defined />
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-(--st-ink)">{before}</span>
      <span className="absolute right-3 top-3 rounded-full bg-(--st-accent) px-3 py-1 text-xs font-semibold text-white">{after}</span>

      {/* Divisória e alça */}
      <span className="pointer-events-none absolute inset-y-0 left-(--pos) w-0.5 -translate-x-1/2 bg-white shadow" aria-hidden />
      <span
        className="pointer-events-none absolute left-(--pos) top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-(--st-accent) shadow-lg"
        aria-hidden
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </span>

      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-valuetext={`${after}: ${100 - position}%`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
