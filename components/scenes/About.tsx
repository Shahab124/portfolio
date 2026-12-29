'use client';
// ABOUT: a tight portrait crop that resolves from halftone dots into the photo, plus the story.
import Image from 'next/image';
import { useRef } from 'react';
import { about } from '@/content/site';
import { portrait } from '@/content/media';
import { gsap, useGSAP, useNear } from '@/lib/gsap';

export default function About() {
  const root = useRef<HTMLElement>(null);
  const near = useNear(root);

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: '.ab-photo', start: 'top 75%', end: 'center 45%', scrub: 0.5 } })
        .from('.ab-real', { clipPath: 'inset(100% 0 0 0)', ease: 'none' })
        .to('.ab-dots', { opacity: 0.18, ease: 'none' }, 0);
      gsap.from('.ab-p', { opacity: 0, y: 20, stagger: 0.12, scrollTrigger: { trigger: '.ab-copy', start: 'top 75%' } });
    });
  }, { scope: root, dependencies: [near] });

  return (
    <section ref={root} id="about" data-stage="3" className="wrap relative py-[16svh]" aria-labelledby="ab-title">
      <div className="grid items-start gap-12 md:grid-cols-12">
        <div className="ab-photo relative mx-auto aspect-[760/950] w-full max-w-[460px] overflow-hidden rounded-2xl md:col-span-5 md:mx-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/portrait-halftone.svg" alt="" aria-hidden className="ab-dots absolute inset-0 h-full w-full object-cover" />
          <div className="ab-real absolute inset-0">
            <Image src={portrait.about} alt="Mohammed Shahab, head and shoulders, studio light" fill sizes="(max-width: 768px) 92vw, 460px" className="object-cover" placeholder="blur" />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-garnet/30" />
        </div>
        <div className="ab-copy md:col-span-6 md:col-start-7">
          <h2 id="ab-title" className="display text-[clamp(2.4rem,6vw,5.4rem)]" style={{ fontVariationSettings: '"wdth" 120, "wght" 600' }}>{about.title}</h2>
          <div className="mt-8 space-y-5 text-[1.075rem] leading-relaxed text-bone/85">
            {about.paragraphs.map((p, i) => <p key={i} className="ab-p measure">{p}</p>)}
          </div>
          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-line pt-8 sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.k}>
                <dt className="mono text-fog">{f.k}</dt>
                <dd className={`mt-1 ${f.k === 'Teaching' ? 'text-garnet' : 'text-bone'}`}>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
