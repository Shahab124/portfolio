'use client';
// SIGNAL: every particle converges into one point beside the invitation.
import { useEffect, useRef, useState } from 'react';
import { person } from '@/content';
import { signal, site } from '@/content/site';
import { stage } from '@/lib/stage';
import { MagneticButton } from '../ui';

export default function Signal() {
  const point = useRef<HTMLSpanElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const el = point.current;
    stage.pointEl = el;
    return () => { if (stage.pointEl === el) stage.pointEl = null; };
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: the mailto link still works */ }
  };

  return (
    <section id="contact" data-stage="5" className="wrap relative flex min-h-[100svh] flex-col justify-center pb-8 pt-[12svh]" aria-labelledby="sig-title">
      <div className="flex flex-col items-start gap-8 md:flex-row md:gap-10">
        <span ref={point} className="signal-point ml-4 block h-3 w-3 shrink-0 rounded-full bg-signal md:ml-0 md:mt-[0.6em]" aria-hidden />
        <div>
          <h2 id="sig-title" className="display max-w-[11ch] text-[clamp(2.8rem,7.4vw,7rem)]" style={{ fontVariationSettings: '"wdth" 112, "wght" 640' }}>{signal.title}</h2>
          <p className="mt-6 max-w-[44ch] text-lg text-bone/80">{signal.body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <MagneticButton href={`mailto:${person.email}`}>Email {person.email}</MagneticButton>
            <button type="button" onClick={copy} className="mono rounded-full border border-line px-4 py-3 text-bone/80 hover:border-bone" aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-10 gap-y-4 text-lg">
            <li><a className="link-underline" href={person.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="link-underline" href={person.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="link-underline" href={person.links.huggingface} target="_blank" rel="noopener noreferrer">Hugging Face</a></li>
            {site.resume && <li><a className="link-underline" href={site.resume} download>Resume (PDF)</a></li>}
          </ul>
        </div>
      </div>
      <footer className="mono mt-[9svh] flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-fog">
        <span>© 2026 {person.name}. Built with Next.js, three.js and GSAP.</span>
        <span>Lahore, Pakistan</span>
      </footer>
      <style>{`
        html[data-static='true'] .signal-point, .signal-point { box-shadow: 0 0 24px 6px rgba(87,230,255,.45); }
        html[data-static='false'] .signal-point { opacity: 0.0; }
      `}</style>
    </section>
  );
}
