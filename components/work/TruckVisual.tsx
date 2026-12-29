'use client';
// Loads wait in cities; trucks already driving a route pick them up. City coordinates are the
// 20 cities in TruckMatch's own gazetteer (src/lib/cities.js). Routes are illustrative.
import { useRef } from 'react';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

const CITIES: Record<string, [number, number]> = {
  Karachi: [24.8607, 67.0011], Lahore: [31.5204, 74.3587], Islamabad: [33.6844, 73.0479], Rawalpindi: [33.5651, 73.0169],
  Faisalabad: [31.4187, 73.0791], Multan: [30.1575, 71.5249], Peshawar: [34.0151, 71.5249], Quetta: [30.1798, 66.975],
  Hyderabad: [25.396, 68.3578], Sialkot: [32.4945, 74.5229], Gujranwala: [32.1877, 74.1945], Sukkur: [27.7052, 68.8574],
  Bahawalpur: [29.3956, 71.6836], Sargodha: [32.0836, 72.6711], Abbottabad: [34.1688, 73.2215], Gwadar: [25.1264, 62.3225],
  Mardan: [34.1989, 72.0231], Sahiwal: [30.6682, 73.1114], Larkana: [27.559, 68.2123], 'Rahim Yar Khan': [28.4202, 70.2952],
};
const W = 560, H = 520;
const proj = ([lat, lon]: [number, number]) => [((lon - 61.5) / 14) * (W - 40) + 20, ((36 - lat) / 12.2) * (H - 40) + 20] as const;
const ROUTES: [string, string, string][] = [
  ['Karachi', 'Lahore', '18 t textiles'],
  ['Lahore', 'Peshawar', '9 t rice'],
  ['Multan', 'Karachi', '22 t cotton'],
  ['Quetta', 'Sukkur', '6 t fruit'],
  ['Sialkot', 'Islamabad', '4 t sports goods'],
];
const LABELLED = new Set(ROUTES.flatMap(([a, b]) => [a, b]));
const arc = (a: string, b: string) => {
  const [x1, y1] = proj(CITIES[a]); const [x2, y2] = proj(CITIES[b]);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
  return `M ${x1} ${y1} Q ${mx - dy * 0.22} ${my + dx * 0.22} ${x2} ${y2}`;
};

export default function TruckVisual() {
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
      tl.set('.tm-req', { opacity: 1 }, 0).from('.tm-city', { opacity: 0, scale: 0, transformOrigin: 'center', stagger: 0.02, duration: 0.3 })
        .from('.tm-load', { opacity: 0, y: -10, stagger: 0.08, duration: 0.3 })
        .from('.tm-route', { drawSVG: '0%', stagger: 0.18, duration: 0.8 })
        .from('.tm-status', { opacity: 0, stagger: 0.18, duration: 0.3 }, '<0.4')
        .fromTo('.tm-req', { opacity: 1 }, { opacity: 0, stagger: 0.12, duration: 0.2, immediateRender: false })
        .from('.tm-acc', { opacity: 0, stagger: 0.12, duration: 0.2 }, '<')
        .to({}, { duration: 0.5 });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <div ref={root} className="mx-auto w-full max-w-[640px] 2xl:max-w-[54rem]">
      <svg viewBox={`0 0 ${W} ${H}`} className="max-h-[50svh] w-full 2xl:max-h-[56svh]" role="img" aria-labelledby="tm-title">
        <title id="tm-title">Map of TruckMatch’s 20 Pakistani cities with five example bookings connecting loads to trucks already driving those routes</title>
        {Object.entries(CITIES).map(([name, c]) => {
          const [x, y] = proj(c);
          const named = LABELLED.has(name);
          return (
            <g key={name} className="tm-city">
              <circle cx={x} cy={y} r={named ? 3.5 : 2.5} fill="var(--color-fog)" />
              {named && <text x={x - 10} y={y + 4} textAnchor="end" fontSize="14" fill="var(--color-fog)" fontFamily="var(--font-mono)">{name}</text>}
            </g>
          );
        })}
        {ROUTES.map(([a, b]) => {
          const [x, y] = proj(CITIES[a]);
          const [x2, y2] = proj(CITIES[b]);
          return (
            <g key={a + b}>
              <path className="tm-route" d={arc(a, b)} fill="none" stroke="var(--color-signal)" strokeWidth="2" strokeLinecap="round" />
              <rect className="tm-load" x={x - 6} y={y - 6} width="12" height="12" fill="var(--color-bone)" />
              <polygon className="tm-status" points={`${x2},${y2 - 8} ${x2 + 7},${y2 + 6} ${x2 - 7},${y2 + 6}`} fill="var(--color-signal)" />
            </g>
          );
        })}
      </svg>
      <ol className="mono mt-4 grid gap-1 text-[12.5px]" aria-label="Example bookings">
        {ROUTES.map(([a, b, cargo]) => (
          <li key={a + b} className="tm-status grid grid-cols-[1fr_auto] gap-4 border-b border-line pb-1">
            <span className="text-bone/85">{a} to {b}, {cargo}</span>
            <span className="relative text-right">
              <span className="tm-req absolute right-0 text-fog" style={{ opacity: 0 }}>requested</span>
              <span className="tm-acc text-signal">accepted</span>
            </span>
          </li>
        ))}
      </ol>
      <ul className="mono mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-fog" aria-label="API endpoints behind a booking">
        <li><span className="text-bone">POST</span> /loads</li>
        <li><span className="text-bone">POST</span> /trips</li>
        <li><span className="text-bone">GET</span> /trips/search</li>
        <li><span className="text-bone">POST</span> /bookings</li>
        <li><span className="text-bone">PUT</span> /bookings/{'{id}'}/accept</li>
        <li><span className="text-bone">PUT</span> /trips/{'{id}'}/location</li>
        <li className="w-full pt-2 text-[12px]">Squares are loads, triangles are trucks. Example bookings, not usage data.</li>
      </ul>
    </div>
  );
}
