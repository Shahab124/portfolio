'use client';
// Words from reviews drift as noise, then sort into the six complaint lanes. The words are the
// baseline SVM's most indicative features per class; the bars are the model card's macro-F1 scores.
import { useRef } from 'react';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

const LANES = [
  { label: 'Harassment', words: ['calls', 'blackmail', 'tang', 'call'] },
  { label: 'Data misuse', words: ['data', 'personal', 'chor', 'your'] },
  { label: 'Hidden charges', words: ['sood', 'interest', 'markup', 'charges'] },
  { label: 'Fraud', words: ['scam', 'deducted', 'fee', 'balance'] },
  { label: 'Other', words: ['nahi mila', 'otp', 'fake', 'rejected'] },
  { label: 'No complaint', words: ['good', 'fast', 'easy', 'excellent'] },
];
const SPLITS = [
  { name: 'Random split', xlmr: 0.794, svm: 0.761 },
  { name: 'Unseen apps', xlmr: 0.807, svm: 0.737 },
  { name: 'Latest 6 months', xlmr: 0.743, svm: 0.723 },
  { name: 'Other platforms', xlmr: 0.516, svm: 0.497 },
];

export default function QarzVisual() {
  const root = useRef<HTMLDivElement>(null);
  const near = useNear(root);

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)' }, (ctx) => {
      const words = gsap.utils.toArray<HTMLElement>('.qw-word');
      let s = 3;
      const r = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: ctx.conditions?.desktop
          ? { trigger: root.current!.closest('section'), start: 'top top', end: 'bottom bottom', scrub: 0.6 }
          : { trigger: root.current, start: 'top 85%', end: 'bottom 30%', scrub: 0.6 },
      });
      tl.from(words, { x: () => r() * 260, y: () => r() * 140, rotate: () => r() * 30, opacity: 0.5, duration: 1.4, stagger: { each: 0.01, from: 'random' }, ease: 'power2.inOut' })
        .from('.qw-lane-label', { opacity: 0, duration: 0.4, stagger: 0.05 }, '-=0.5')
        .from('.qw-bar', { scaleX: 0, transformOrigin: 'left center', duration: 0.8, stagger: 0.06 })
        .from('.qw-val', { opacity: 0, duration: 0.3, stagger: 0.04 }, '<0.3')
        .to({}, { duration: 0.5 });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <div ref={root} className="mx-auto w-full max-w-[680px] 2xl:max-w-[54rem]">
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6" role="list" aria-label="Most indicative words for each complaint type">
        {LANES.map((l) => (
          <div key={l.label} role="listitem" className="rounded-lg border border-line bg-graphite/50 p-2.5">
            <p className="qw-lane-label mono mb-2 text-[11px] leading-tight text-fog">{l.label}</p>
            <ul className="space-y-1.5">
              {l.words.map((w) => (
                <li key={w} className="qw-word rounded bg-bone/[0.06] px-2 py-1 text-center text-[13px] text-bone/90">{w}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-line bg-graphite/50 p-5">
        <div className="mono mb-4 flex flex-wrap justify-between gap-2 text-fog">
          <span>Macro-F1 by split</span>
          <span className="flex gap-4"><span className="text-signal">XLM-RoBERTa</span><span>TF-IDF + SVM</span></span>
        </div>
        <ul className="space-y-3.5">
          {SPLITS.map((s) => (
            <li key={s.name} className="grid grid-cols-[110px_1fr] items-center gap-3 text-sm md:grid-cols-[140px_1fr]">
              <span className="text-bone/80">{s.name}</span>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="qw-bar block h-2 rounded-full bg-signal" style={{ width: `${s.xlmr * 82}%` }} />
                  <span className="qw-val mono text-signal">{s.xlmr.toFixed(3)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="qw-bar block h-2 rounded-full bg-fog/60" style={{ width: `${s.svm * 82}%` }} />
                  <span className="qw-val mono text-fog">{s.svm.toFixed(3)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mono mt-4 text-fog">AI-labelled test sets (κ = 0.91); human verification pending. XLM-R: mean of 3 seeds.</p>
      </div>
    </div>
  );
}
