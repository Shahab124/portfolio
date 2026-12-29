// Monogram: a noisy trace that settles into a clean signal with one peak. Draws itself on load;
// hovering the link replays the "noise → signal" resolve.
export default function Logo() {
  return (
    <span className="logo group inline-flex items-center gap-3">
      <svg viewBox="0 0 44 24" width="44" height="24" aria-hidden className="overflow-visible">
        <path
          className="logo-noise"
          d="M1 12 L4 9 L6 15 L8 7 L10 16 L12 10 L14 14 L16 6 L18 17 L20 11 L22 3 L24 20 L26 9 L28 15 L30 8 L32 14 L34 10 L36 15 L38 9 L40 13 L43 12"
          fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"
        />
        <path
          className="logo-signal"
          d="M1 12 L16 12 L19 12 L22 2 L25 22 L28 12 L43 12"
          fill="none" stroke="var(--color-signal)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"
        />
      </svg>
      <span className="hidden whitespace-nowrap font-display text-[15px] leading-none tracking-tight sm:inline" style={{ fontVariationSettings: '"wdth" 125' }}>
        Mohammed Shahab
      </span>
      <style>{`
        .logo-noise, .logo-signal { stroke-dasharray: 120; }
        .logo-noise { stroke-dashoffset: 120; animation: logo-draw 0.9s 0.2s var(--ease-out-expo) forwards, logo-fade 0.6s 1.4s ease forwards; }
        .logo-signal { stroke-dashoffset: 120; animation: logo-draw 0.9s 1.3s var(--ease-out-expo) forwards; }
        .group:hover .logo-noise, .group:focus-visible .logo-noise { animation: logo-replay-noise 1.1s var(--ease-out-expo); }
        .group:hover .logo-signal, .group:focus-visible .logo-signal { animation: logo-replay-signal 1.1s var(--ease-out-expo); stroke-dashoffset: 0; }
        @keyframes logo-draw { to { stroke-dashoffset: 0; } }
        @keyframes logo-fade { to { opacity: 0; } }
        @keyframes logo-replay-noise { 0% { opacity: 1; stroke-dashoffset: 0; } 60% { opacity: 1; } 100% { opacity: 0; stroke-dashoffset: 0; } }
        @keyframes logo-replay-signal { 0%, 35% { stroke-dashoffset: 120; } 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .logo-noise { opacity: 0; } .logo-signal { stroke-dashoffset: 0; } }
      `}</style>
    </span>
  );
}
