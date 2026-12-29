'use client';
// JOURNEY: real events on a line that draws itself as you scroll. Each point opens its details.
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { certificates, education, events, experience, formatMonth, formatRange } from '@/content';
import { journey } from '@/content/site';
import { gsap, ScrollTrigger, useGSAP, useNear } from '@/lib/gsap';
import { stage } from '@/lib/stage';

type Item = { id: string; sort: string; when: string; kind: string; title: string; org: string; body: string; warm?: boolean };

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const near = useNear(root);
  const line = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [
      ...education.map((e) => ({ id: 'degree', sort: e.start, when: `${e.start} – ${e.end}`, kind: 'Degree', title: e.degree, org: e.school, body: `Started the four-year BS Data Science programme in ${e.city}.` })),
      ...experience.map((x) => ({
        id: x.id, sort: x.start, when: formatRange(x.start, x.end), kind: x.title.startsWith('Teaching') ? 'Teaching' : 'Internship',
        title: x.title, org: x.org, body: x.description, warm: x.title.startsWith('Teaching'),
      })),
      ...certificates.map((c) => ({ id: c.id, sort: c.date ?? '2026-12', when: c.date ? formatMonth(c.date) : 'Undated', kind: 'Certificate', title: c.title, org: c.issuer, body: `Certificate of completion from ${c.issuer}.` })),
      ...events.map((ev) => ({ id: ev.id, sort: ev.date, when: formatMonth(ev.date.slice(0, 7)), kind: 'Event', title: ev.title, org: ev.org, body: `${ev.role}, ${formatMonth(ev.date.slice(0, 7))}.` })),
    ];
    return list.sort((a, b) => a.sort.localeCompare(b.sort));
  }, []);

  useEffect(() => {
    const measure = () => {
      if (!line.current) return;
      const r = line.current.getBoundingClientRect();
      stage.lineY = (r.left + r.width / 2) / window.innerWidth;
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.jr-line', { scaleY: 0, transformOrigin: 'top center', ease: 'none', scrollTrigger: { trigger: '.jr-list', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } });
      gsap.utils.toArray<HTMLElement>('.jr-item').forEach((el) => {
        gsap.from(el, { x: 18, duration: 0.7, scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' } });
      });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <section ref={root} id="journey" data-stage="4" className="wrap relative py-[16svh]" aria-labelledby="jr-title">
      <h2 id="jr-title" className="display text-[clamp(2.4rem,6vw,5.4rem)]" style={{ fontVariationSettings: '"wdth" 120, "wght" 600' }}>{journey.title}</h2>
      <p className="mt-5 max-w-[46ch] text-bone/75">{journey.body}</p>
      <div className="jr-list relative mt-16 md:ml-[33%]">
        <div ref={line} className="absolute bottom-0 left-[7px] top-0 w-px bg-line" aria-hidden>
          <div className="jr-line absolute inset-0 bg-signal" />
        </div>
        <ol className="space-y-2">
          {items.map((it) => {
            const isOpen = open === it.id;
            return (
              <li key={it.id} className="jr-item relative pl-10">
                <span className={`absolute left-0 top-[22px] h-[15px] w-[15px] rounded-full border-2 bg-ink ${it.warm ? 'border-garnet' : 'border-signal'} ${isOpen ? (it.warm ? 'bg-garnet' : 'bg-signal') : ''}`} aria-hidden />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : it.id)}
                  aria-expanded={isOpen}
                  aria-controls={`jr-${it.id}`}
                  className="group grid w-full grid-cols-1 gap-1 rounded-lg py-3.5 text-left md:grid-cols-[150px_1fr] md:gap-6"
                >
                  <span className="mono pt-1 text-fog">{it.when}</span>
                  <span>
                    <span className="block text-lg leading-snug transition-colors group-hover:text-signal">{it.title}</span>
                    <span className="block text-sm text-bone/60">{it.org}<span className={`ml-3 ${it.warm ? 'text-garnet' : 'text-fog'}`}>{it.kind}</span></span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`jr-${it.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      onAnimationComplete={() => ScrollTrigger.refresh()}
                      className="overflow-hidden md:pl-[174px]"
                    >
                      <p className="max-w-[56ch] pb-4 text-bone/80">{it.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
