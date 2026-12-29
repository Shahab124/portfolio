'use client';
// Full-screen project scene: copy on the left, a scroll-scrubbed visual on the right.
import Link from 'next/link';
import { ViewTransition, type ReactNode } from 'react';
import type { StaticImageData } from 'next/image';
import { projectById, statusLabel } from '@/content';
import { DistortImage } from '../ui';


type Props = {
  id: string;
  kicker: string;
  cover?: StaticImageData;
  coverAlt?: string;
  highlights?: ReactNode;
  children: ReactNode;
  tone?: string; // background tint for the scene's own colour world
};

export default function WorkScene({ id, kicker, cover, coverAlt, highlights, children, tone = 'transparent' }: Props) {
  const p = projectById(id)!;
  return (
    <>
      <section id={`work-${id}`} className="work-scene relative overflow-x-clip md:h-[230svh]" aria-labelledby={`t-${id}`}>
        <div className="md:sticky md:top-0 md:h-[100svh]" style={{ background: `radial-gradient(80% 70% at 75% 50%, ${tone}, transparent 70%)` }}>
          <div className="wrap grid h-full grid-cols-1 items-center gap-10 py-24 md:grid-cols-12 md:gap-8 md:pb-6 md:pt-24">
            <div className="md:col-span-5 lg:col-span-4">
              <p className="mono flex gap-5 text-fog"><span>{p.year}</span><span>{p.team}</span></p>
              <h3 id={`t-${id}`} className="display mt-3 text-[clamp(2.3rem,4.4vw,4.2rem)]" style={{ fontVariationSettings: '"wdth" 104, "wght" 600' }}>
                {p.title}
              </h3>
              <p className="mt-3 text-lg leading-snug text-bone/90">{kicker}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-bone/65">{p.summary}</p>
              {highlights && <div className="mt-6">{highlights}</div>}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                {cover && (
                  <Link href={`/work/${p.id}`} className="hidden w-28 shrink-0 rounded-md md:block" aria-label={`${p.title}: screenshot, opens the case study`}>
                    <ViewTransition name={`cover-${p.id}`} share="morph" default="none">
                      <DistortImage src={cover} alt={coverAlt ?? ''} sizes="112px" className="aspect-[16/10] rounded-md border border-line" />
                    </ViewTransition>
                  </Link>
                )}
                {p.caseStudy && (
                  <Link href={`/work/${p.id}`} className="rounded-full bg-bone px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-signal">
                    Read the case study
                  </Link>
                )}
                {p.links.demo && (
                  <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="link-underline text-[15px]">
                    {p.status === 'live' ? 'Open live demo' : 'Open demo'}
                  </a>
                )}
                {p.links.code && (
                  <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="link-underline text-[15px]">Code</a>
                )}
                {!p.caseStudy && !p.links.demo && <span className="mono text-garnet">{statusLabel[p.status]}</span>}
              </div>
              {p.status === 'live-with-issue' && p.demoCheck && (
                <p className="mono mt-4 max-w-[46ch] text-fog">Demo check {p.demoCheck.date}: retrieval works; the answer step needs a Groq model update.</p>
              )}
            </div>
            <div className="md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">{children}</div>
          </div>
        </div>
      </section>
    </>
  );
}
