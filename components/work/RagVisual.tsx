'use client';
// A document breaks into overlapping chunks, the query scores them, the relevant ones light up,
// and an answer forms with its citation. Final state is the static fallback.
import { useRef } from 'react';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

const CHUNKS = [
  { text: 'Kestrel Bakery staff handbook. This guide covers opening hours, deliveries, starter care and safety.', score: 0.18 },
  { text: 'Opening hours: the bakery opens at 7 am on weekdays. On Sundays the doors open at 9 am.', score: 0.71, hit: true },
  { text: 'The sourdough starter is fed twice a day with rye flour, at 6 am and 6 pm.', score: 0.09 },
  { text: 'Deliveries to the north side leave every Thursday; the van is loaded the night before.', score: 0.12 },
  { text: 'Holiday hours are posted a week ahead. Sunday hours do not change during holidays.', score: 0.46, hit: true },
  { text: 'Ovens are cleaned after the last bake. Report any fault to the shift lead.', score: 0.05 },
];

export default function RagVisual() {
  const root = useRef<HTMLDivElement>(null);
  const near = useNear(root);

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)' }, (ctx) => {
      const desktop = ctx.conditions?.desktop;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: desktop
          ? { trigger: root.current!.closest('section'), start: 'top top', end: 'bottom bottom', scrub: 0.6 }
          : { trigger: root.current, start: 'top 80%', end: 'bottom 20%', scrub: 0.6 },
      });
      tl.from('.rag-chunk', { marginTop: -10, borderColor: 'transparent', backgroundColor: 'rgba(233,230,223,0)', duration: 1, stagger: 0.05 })
        .from('.rag-overlap', { opacity: 0, duration: 0.4 }, '<0.3')
        .from('.rag-query', { opacity: 0, y: 14, duration: 0.5 })
        .from('.rag-score', { opacity: 0, x: -8, duration: 0.4, stagger: 0.06 })
        .from('.rag-chunk.miss', { opacity: 1, duration: 0.6 }, '+=0.1')
        .from('.rag-chunk.hit', { borderColor: 'rgba(87,230,255,0)', boxShadow: '0 0 0 rgba(87,230,255,0)', duration: 0.6 }, '<')
        .from('.rag-word', { opacity: 0, y: 6, filter: 'blur(4px)', stagger: 0.05, duration: 0.3 })
        .from('.rag-cite', { opacity: 0, duration: 0.3 })
        .to({}, { duration: 0.6 });
    });
  }, { scope: root, dependencies: [near] });

  const answer = 'On Sundays the bakery opens at 9 am, and holidays don’t change that.'.split(' ');

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[640px] 2xl:max-w-[54rem]" role="img" aria-label="Diagram: a handbook split into six overlapping chunks; the two chunks about Sunday hours score highest and are used to answer the question, with a citation to page 1.">
      <div className="rounded-xl border border-line bg-graphite/70 p-4 md:p-5">
        <div className="mono mb-4 flex justify-between text-fog"><span>sample.pdf, page 1</span><span>1,200-char chunks, 200 overlap</span></div>
        <ol className="space-y-2">
          {CHUNKS.map((c, i) => (
            <li key={i} className={`rag-chunk relative flex items-start gap-4 rounded-md border px-3.5 py-2 text-[13.5px] leading-snug md:text-[14px] ${c.hit ? 'hit border-signal shadow-[0_0_24px_rgba(87,230,255,.18)]' : 'miss border-line opacity-40'} bg-bone/[0.03]`}>
              <span className="flex-1 text-bone/90">{c.text}</span>
              <span className={`rag-score mono shrink-0 ${c.hit ? 'text-signal' : 'text-fog'}`}>{c.score.toFixed(2)}</span>
              {i > 0 && <span className="rag-overlap absolute -top-2 left-3 h-1.5 w-16 rounded-full bg-[repeating-linear-gradient(90deg,var(--color-fog)_0_2px,transparent_2px_5px)] opacity-60" aria-hidden />}
            </li>
          ))}
        </ol>
      </div>
      <div className="rag-query mt-3 flex items-center gap-3 rounded-full border border-line bg-ink px-4 py-2.5 text-[15px]">
        <span className="mono text-fog">Q</span> When does the bakery open on Sundays?
      </div>
      <div className="mt-3 rounded-xl border border-line bg-ink px-4 py-3.5 text-[15px] leading-relaxed">
        <span className="mono mr-3 text-signal">A</span>
        {answer.map((w, i) => <span key={i} className="rag-word inline-block">{w}&nbsp;</span>)}
        <span className="rag-cite mono ml-1 whitespace-nowrap text-fog">[sample.pdf, p.1]</span>
      </div>
      <p className="mono mt-3 text-fog">Scores are illustrative; the pipeline is the real one.</p>
    </div>
  );
}
