'use client';
// PATTERN: the portrait breaks into four clusters. Each cluster is a real button that opens its projects.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { clusters, pattern } from '@/content/site';
import { clusterNames, projects, statusLabel } from '@/content';
import { stage } from '@/lib/stage';

export default function Pattern() {
  const [open, setOpen] = useState<number>(-1);

  useEffect(() => { stage.activeCluster = open; }, [open]);
  useEffect(() => () => { stage.activeCluster = -1; }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(-1);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = open >= 0 ? clusters[open] : null;
  const list = current ? projects.filter((p) => p.clusters.includes(current.id)) : [];

  return (
    <section id="pattern" data-stage="2" className="relative h-[210svh]" aria-labelledby="pattern-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="wrap relative z-10 pt-28">
          <h2 id="pattern-title" className="display max-w-[14ch] text-[clamp(2.2rem,5vw,4.6rem)]" style={{ fontVariationSettings: '"wdth" 100, "wght" 560' }}>
            {pattern.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-bone/75">{pattern.body}</p>
        </div>

        <ul className="cluster-field absolute inset-0" aria-label="Kinds of work">
          {clusters.map((c, i) => {
            const n = projects.filter((p) => p.clusters.includes(c.id)).length;
            return (
              <li
                key={c.id}
                className="cluster absolute -translate-x-1/2 -translate-y-1/2"
                style={{ '--dx': c.desktop[0], '--dy': c.desktop[1], '--mx': c.mobile[0], '--my': c.mobile[1] } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  onPointerEnter={() => open < 0 && (stage.activeCluster = i)}
                  onPointerLeave={() => open < 0 && (stage.activeCluster = -1)}
                  aria-expanded={open === i}
                  aria-controls="cluster-panel"
                  className="group flex flex-col items-center gap-3 rounded-full p-4 text-center"
                >
                  <span className="cluster-ring relative grid h-24 w-24 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-signal md:h-36 md:w-36">
                    <span className="mono text-fog transition-colors group-hover:text-signal">{n}</span>
                  </span>
                  <span className="display text-xl md:text-2xl" style={{ fontVariationSettings: '"wdth" 110, "wght" 520' }}>{clusterNames[c.id]}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <AnimatePresence>
          {current && (
            <motion.div
              id="cluster-panel"
              role="region"
              aria-label={`${clusterNames[current.id]} projects`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-[var(--gutter)] bottom-6 z-20 max-h-[46svh] overflow-y-auto rounded-2xl border border-line bg-ink/90 p-6 backdrop-blur md:left-auto md:w-[480px]"
              data-lenis-prevent
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="display text-2xl" style={{ fontVariationSettings: '"wdth" 110, "wght" 560' }}>{clusterNames[current.id]}</h3>
                  <p className="mt-2 text-sm text-bone/70">{current.blurb}</p>
                </div>
                <button type="button" onClick={() => setOpen(-1)} className="mono shrink-0 rounded-full border border-line px-3 py-1 text-fog hover:text-bone">Close</button>
              </div>
              <ul className="mt-5 divide-y divide-line">
                {list.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={p.caseStudy ? `/work/${p.id}` : `/archive?q=${encodeURIComponent(p.title)}`}
                      className="flex items-baseline justify-between gap-4 py-3 hover:text-signal"
                    >
                      <span>{p.title}</span>
                      <span className="mono shrink-0 text-fog">{p.caseStudy ? 'Case study' : statusLabel[p.status]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <style>{`
        .cluster { left: calc(var(--mx) * 100%); top: calc(var(--my) * 100%); }
        @media (min-width: 768px) { .cluster { left: calc(var(--dx) * 100%); top: calc(var(--dy) * 100%); } }
        html[data-static='true'] .cluster-ring { background: radial-gradient(circle, rgba(87,230,255,.22) 0 2px, transparent 3px) 0 0 / 14px 14px; }
      `}</style>
    </section>
  );
}
