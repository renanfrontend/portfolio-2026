/** Mapa ilustrativo em SVG: sem iframe nem cookies de terceiros na página de demonstração. */
export function LocationMap({ label, pinLabel }: { label: string; pinLabel: string }) {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label={label} className="block h-full w-full">
      <rect width="480" height="300" fill="#f3ece6" />
      <path d="M300 0 h180 v120 Q400 140 330 90 Z" fill="#dfe8d5" />
      <circle cx="80" cy="250" r="60" fill="#dfe8d5" />
      <g stroke="#fff" strokeLinecap="round">
        <path d="M0 160 H480" strokeWidth="18" />
        <path d="M210 0 V300" strokeWidth="18" />
        <path d="M0 60 L480 230" strokeWidth="10" />
        <path d="M360 0 V300 M90 0 V300 M0 250 H480" strokeWidth="8" />
      </g>
      <path d="M0 160 H480 M210 0 V300" stroke="#e8dccf" strokeWidth="1.5" strokeDasharray="8 8" />
      <g transform="translate(232 128)">
        <ellipse cx="0" cy="30" rx="14" ry="4" fill="rgb(0 0 0 / 0.15)" />
        <path d="M0 30 C-18 8 -22 -2 -22 -10 a22 22 0 0 1 44 0 c0 8 -4 18 -22 40 Z" fill="#8f4258" />
        <circle cx="0" cy="-10" r="8" fill="#fff" />
      </g>
      <g transform="translate(260 88)">
        <rect width="160" height="32" rx="16" fill="#fff" stroke="#eadcd5" />
        <text x="80" y="21" textAnchor="middle" fontSize="14" fontWeight="600" fill="#2b1d1a" fontFamily="sans-serif">
          {pinLabel}
        </text>
      </g>
    </svg>
  );
}
