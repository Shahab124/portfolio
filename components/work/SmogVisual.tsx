'use client';
// Haze over a Lahore-inspired skyline thins as the visitor scrolls. Purely illustrative:
// SmogCast is in progress, so no forecast numbers are shown.
import { useRef } from 'react';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

export default function SmogVisual() {
  const root = useRef<HTMLDivElement>(null);
  const near = useNear(root);

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)' }, (ctx) => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: ctx.conditions?.desktop
          ? { trigger: root.current!.closest('section'), start: 'top top', end: 'bottom bottom', scrub: 0.8 }
          : { trigger: root.current, start: 'top 85%', end: 'bottom 25%', scrub: 0.8 },
      });
      tl.from('.smog-haze', { opacity: 0.95, duration: 1, stagger: 0.15 })
        .from('.smog-sky', { filter: 'blur(6px) saturate(0.2)', duration: 1 }, 0)
        .from('.smog-sun', { opacity: 0.1, scale: 0.8, transformOrigin: 'center', duration: 1 }, 0.3)
        .to({}, { duration: 0.4 });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <div ref={root} className="relative mx-auto aspect-[4/3] w-full max-w-[680px] 2xl:max-w-[54rem] overflow-hidden rounded-xl border border-line" role="img" aria-label="Illustration: haze over a skyline with a minaret and mosque domes clears to reveal the sun.">
      <div className="smog-sky absolute inset-0">
        <svg viewBox="0 0 680 510" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0b1820" /><stop offset="0.7" stopColor="#1a2a33" /><stop offset="1" stopColor="#2a2f35" />
            </linearGradient>
          </defs>
          <rect width="680" height="510" fill="url(#sky)" />
          <circle className="smog-sun" cx="520" cy="150" r="46" fill="#f2c9a0" opacity="0.85" />
          {/* skyline: a tall minaret with a flared crown, mosque domes and minarets, low city blocks */}
          <g fill="#06080a">
            <path d="M0 420 L60 420 L60 380 L95 380 L95 405 L140 405 L140 360 L175 360 L175 410 L215 410 L215 395 L250 395 V510 H0 Z" />
            <path d="M262 510 V250 L270 236 H286 L294 250 V510 Z" />
            <path d="M252 236 Q278 170 304 236 Z" />
            <rect x="274" y="150" width="8" height="40" />
            <path d="M270 150 L278 120 L286 150 Z" />
            <path d="M330 510 V420 H560 V510 Z" />
            <path d="M360 420 Q400 340 440 420 Z" />
            <path d="M440 420 Q470 365 500 420 Z" />
            <path d="M500 420 Q525 380 550 420 Z" />
            <rect x="336" y="330" width="10" height="90" /><path d="M334 330 L341 305 L348 330 Z" />
            <rect x="546" y="330" width="10" height="90" /><path d="M544 330 L551 305 L558 330 Z" />
            <path d="M570 510 V430 H600 V400 H640 V440 H680 V510 Z" />
          </g>
        </svg>
      </div>
      <div className="smog-haze absolute inset-0 opacity-0" style={{ background: 'linear-gradient(180deg, rgba(150,140,120,.55), rgba(120,112,100,.85))' }} />
      <div className="smog-haze absolute inset-0 opacity-0" style={{ background: 'radial-gradient(120% 60% at 50% 100%, rgba(170,160,140,.9), transparent 70%)' }} />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
        <span className="mono rounded-full bg-ink/70 px-3 py-1 text-garnet">In progress</span>
        <span className="mono rounded-full bg-ink/70 px-3 py-1 text-fog">Lahore AQI forecasting</span>
      </div>
    </div>
  );
}
