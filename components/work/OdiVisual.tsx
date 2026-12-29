'use client';
// A delivery's arc lands, and the landing point becomes a chart of the real 79 bowlers:
// runs ÷ average against wickets. Every point sits on y = x, which is the leakage.
import { useRef } from 'react';
import odi from '@/content/data/odi.json';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

const W = 620, H = 440, PAD = { l: 52, r: 18, t: 18, b: 44 };
const MAX = 560;
const sx = (v: number) => PAD.l + (v / MAX) * (W - PAD.l - PAD.r);
const sy = (v: number) => H - PAD.b - (v / MAX) * (H - PAD.t - PAD.b);
const ticks = [0, 100, 200, 300, 400, 500];

export default function OdiVisual() {
  const root = useRef<HTMLDivElement>(null);
  const near = useNear(root);
  const bounce = { x: sx(250), y: sy(0) };

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)' }, (ctx) => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: ctx.conditions?.desktop
          ? { trigger: root.current!.closest('section'), start: 'top top', end: 'bottom bottom', scrub: 0.6 }
          : { trigger: root.current, start: 'top 85%', end: 'bottom 25%', scrub: 0.6 },
      });
      tl.from('.odi-path', { drawSVG: '0%', duration: 1, ease: 'power1.in' })
        .from('.odi-ball', { scale: 0, transformOrigin: 'center', duration: 0.2 }, 0.55)
        .from('.odi-axis', { opacity: 0, duration: 0.4 })
        .to('.odi-path', { opacity: 0.12, duration: 0.4 }, '<')
        .from('.odi-dot', { attr: { cx: bounce.x, cy: bounce.y }, opacity: 0, duration: 1, stagger: { each: 0.008, from: 'start' }, ease: 'power3.out' })
        .from('.odi-diag', { drawSVG: '0%', duration: 0.6 })
        .from('.odi-note', { opacity: 0, y: 10, duration: 0.4 })
        .to({}, { duration: 0.5 });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <div ref={root} className="mx-auto w-full max-w-[680px] 2xl:max-w-[54rem]">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-labelledby="odi-title odi-desc">
        <title id="odi-title">Runs conceded divided by bowling average, against career wickets, for 79 ODI bowlers</title>
        <desc id="odi-desc">All 79 points fall on the diagonal line where both values are equal, because average is defined as runs divided by wickets.</desc>
        {/* the delivery */}
        <path className="odi-path" d={`M ${sx(20)} ${sy(470)} Q ${sx(150)} ${sy(560)} ${bounce.x} ${bounce.y} T ${sx(420)} ${sy(110)}`} fill="none" stroke="var(--color-bone)" strokeWidth="1.5" strokeDasharray="0" />
        <g className="odi-axis" stroke="var(--color-line)" fill="var(--color-fog)" fontSize="11" fontFamily="var(--font-mono)">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={sx(0)} x2={sx(MAX)} y1={sy(t)} y2={sy(t)} strokeOpacity={t === 0 ? 1 : 0.5} />
              <text x={PAD.l - 10} y={sy(t) + 4} textAnchor="end" stroke="none">{t}</text>
              <text x={sx(t)} y={H - PAD.b + 18} textAnchor="middle" stroke="none">{t}</text>
            </g>
          ))}
          <text x={sx(MAX)} y={H - 6} textAnchor="end" stroke="none">runs conceded ÷ bowling average</text>
          <text x={12} y={PAD.t + 4} stroke="none" transform={`rotate(-90 12 ${PAD.t + 4})`} textAnchor="end">career wickets</text>
        </g>
        <line className="odi-diag" x1={sx(0)} y1={sy(0)} x2={sx(MAX)} y2={sy(MAX)} stroke="var(--color-signal)" strokeWidth="1" strokeDasharray="4 4" />
        <g>
          {odi.map((b) => (
            <circle key={b.player} className="odi-dot" cx={sx(b.runs / b.average)} cy={sy(b.wickets)} r="4" fill="var(--color-signal)" fillOpacity="0.75">
              <title>{`${b.player} (${b.country}): ${b.wickets} wickets, ${b.runs} runs at ${b.average}`}</title>
            </circle>
          ))}
        </g>
        <circle className="odi-ball" cx={bounce.x} cy={bounce.y} r="5" fill="var(--color-garnet)" />
      </svg>
      <p className="odi-note mt-4 max-w-[60ch] text-bone/80">
        Average is runs ÷ wickets, so runs ÷ average gives the wickets back: within 0.21 for all 79 bowlers.
        With both as features, the notebook’s R² of 0.944 mostly measures that arithmetic.
      </p>
    </div>
  );
}
