'use client';
// The real walk-forward test (104 weeks): the price five weeks after each decision week, the
// "no change" baseline and the gradient-boosting forecast, with low-price weeks shaded.
// Data: chicken-data/space/backtest_weeks.csv (copied to content/data/chicken.json).
import { useRef } from 'react';
import weeks from '@/content/data/chicken.json';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

const W = 640, H = 380, PAD = { l: 46, r: 12, t: 16, b: 34 };
const prices = weeks.flatMap((w) => [w.actual, w.gbm, w.nochange]);
const lo = Math.floor(Math.min(...prices) / 50) * 50, hi = Math.ceil(Math.max(...prices) / 50) * 50;
const x = (i: number) => PAD.l + (i / (weeks.length - 1)) * (W - PAD.l - PAD.r);
const y = (v: number) => H - PAD.b - ((v - lo) / (hi - lo)) * (H - PAD.t - PAD.b);
const path = (key: 'actual' | 'gbm' | 'nochange') => weeks.map((w, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(w[key]).toFixed(1)}`).join(' ');
const ticks = Array.from({ length: (hi - lo) / 50 + 1 }, (_, i) => lo + i * 50);
const step = x(1) - x(0);
const years = weeks.map((w, i) => ({ i, y: w.week.slice(0, 4) })).filter((v, i, a) => i === 0 || v.y !== a[i - 1].y);

export default function ChickenVisual() {
  const root = useRef<HTMLDivElement>(null);
  const near = useNear(root);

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
      tl.from('.ck-actual', { drawSVG: '0%', duration: 1 })
        .from('.ck-low', { opacity: 0, duration: 0.5, stagger: 0.004 })
        .from('.ck-nochange', { drawSVG: '0%', duration: 0.8 })
        .from('.ck-gbm', { drawSVG: '0%', duration: 0.8 })
        .from('.ck-mae', { opacity: 0, y: 8, duration: 0.3, stagger: 0.1 })
        .to({}, { duration: 0.4 });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <div ref={root} className="mx-auto w-full max-w-[680px] 2xl:max-w-[54rem]">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-labelledby="ck-title ck-desc">
        <title id="ck-title">Broiler price five weeks after each decision week, October 2024 to October 2026, against two forecasts</title>
        <desc id="ck-desc">Shaded columns are weeks that turned out to be low-price weeks. The gradient-boosting forecast follows the real price more closely than the no-change baseline: mean absolute error 40.0 versus 55.8 rupees per kilogram.</desc>
        {weeks.map((w, i) => w.low ? <rect key={w.week} className="ck-low" x={x(i) - step / 2} y={PAD.t} width={step + 0.5} height={H - PAD.t - PAD.b} fill="var(--color-garnet)" fillOpacity="0.14" /> : null)}
        <g stroke="var(--color-line)" fill="var(--color-fog)" fontSize="11" fontFamily="var(--font-mono)">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} strokeOpacity="0.6" />
              <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" stroke="none">{t}</text>
            </g>
          ))}
          {years.map((v) => <text key={v.y} x={x(v.i)} y={H - 10} stroke="none">{v.y}</text>)}
          <text x={PAD.l} y={PAD.t - 4} stroke="none">Rs/kg</text>
        </g>
        <path className="ck-nochange" d={path('nochange')} fill="none" stroke="var(--color-fog)" strokeWidth="1.3" strokeDasharray="3 4" />
        <path className="ck-actual" d={path('actual')} fill="none" stroke="var(--color-bone)" strokeWidth="1.8" />
        <path className="ck-gbm" d={path('gbm')} fill="none" stroke="var(--color-signal)" strokeWidth="1.8" />
      </svg>
      <div className="mono mt-3 flex flex-wrap gap-x-6 gap-y-1 text-fog">
        <span><span className="text-bone">━</span> actual price, 5 weeks later</span>
        <span><span className="text-signal">━</span> gradient boosting forecast</span>
        <span>┄ “no change” baseline</span>
        <span><span className="text-garnet">▮</span> low-price weeks</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4">
        <p className="ck-mae rounded-lg border border-line bg-graphite/50 p-4"><span className="display block text-3xl text-signal" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>40.0</span><span className="mono text-fog">MAE Rs/kg, gradient boosting</span></p>
        <p className="ck-mae rounded-lg border border-line bg-graphite/50 p-4"><span className="display block text-3xl text-bone/80" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>55.8</span><span className="mono text-fog">MAE Rs/kg, “no change”</span></p>
      </div>
      <p className="mono mt-3 text-fog">Walk-forward test, 104 weeks, the models only saw the past. Not financial advice.</p>
    </div>
  );
}
