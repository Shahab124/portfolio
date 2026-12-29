// SELECTED WORK: six projects, six different visual ideas, then a door to the archive.
import Link from 'next/link';
import { Suspense } from 'react';
import WorkScene from '../work/WorkScene';
import RagVisual from '../work/RagVisual';
import QarzVisual from '../work/QarzVisual';
import OdiVisual from '../work/OdiVisual';
import TruckVisual from '../work/TruckVisual';
import SmogVisual from '../work/SmogVisual';
import ChickenVisual from '../work/ChickenVisual';
import { work } from '@/content/site';
import { projects } from '@/content';
import { covers } from '@/content/media';
import { caseStudyCopy } from '@/content/case-studies';
import { NumberTicker } from '../vendor/NumberTicker';

function Stat({ value, decimals = 3, label }: { value: number; decimals?: number; label: string }) {
  return (
    <div>
      <p className="display text-4xl text-signal" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>
        <NumberTicker value={value} decimalPlaces={decimals} />
      </p>
      <p className="mono mt-1 text-fog">{label}</p>
    </div>
  );
}

export default function Work() {
  const rest = projects.length - 6;
  return (
    <section id="work" data-stage="3" aria-labelledby="work-title" className="relative">
      <div className="wrap pb-10 pt-[18svh]">
        <h2 id="work-title" className="display text-[clamp(2.6rem,7vw,6.5rem)]" style={{ fontVariationSettings: '"wdth" 120, "wght" 620' }}>{work.title}</h2>
        <p className="mt-6 max-w-[52ch] text-lg text-bone/75">{work.intro}</p>
      </div>

      <Suspense><WorkScene id="qarzwatch" kicker={caseStudyCopy.qarzwatch.kicker} cover={covers.qarzwatch} coverAlt={caseStudyCopy.qarzwatch.imageAlt} tone="rgba(217,83,106,0.07)"
        highlights={<div className="flex gap-10"><Stat value={0.807} label="macro-F1, unseen apps" /><Stat value={0.91} decimals={2} label="annotator κ" /></div>}>
        <QarzVisual />
      </WorkScene></Suspense>

      <Suspense><WorkScene id="chicken-market" kicker={caseStudyCopy['chicken-market'].kicker} cover={covers.chicken} coverAlt={caseStudyCopy['chicken-market'].imageAlt} tone="rgba(242,201,160,0.06)">
        <ChickenVisual />
      </WorkScene></Suspense>

      <Suspense><WorkScene id="rag-pdf-chatbot" kicker={caseStudyCopy['rag-pdf-chatbot'].kicker} cover={covers.rag} coverAlt={caseStudyCopy['rag-pdf-chatbot'].imageAlt} tone="rgba(87,230,255,0.06)">
        <RagVisual />
      </WorkScene></Suspense>

      <Suspense><WorkScene id="truckmatch" kicker={caseStudyCopy.truckmatch.kicker} cover={covers.truckmatch} coverAlt={caseStudyCopy.truckmatch.imageAlt} tone="rgba(120,140,160,0.08)">
        <TruckVisual />
      </WorkScene></Suspense>

      <Suspense><WorkScene id="odi-cricket" kicker={caseStudyCopy['odi-cricket'].kicker} cover={covers.odi} coverAlt={caseStudyCopy['odi-cricket'].imageAlt} tone="rgba(80,140,90,0.08)">
        <OdiVisual />
      </WorkScene></Suspense>

      <Suspense><WorkScene id="smogcast" kicker="Seeing through Lahore’s winter haze, with a forecast" tone="rgba(190,170,130,0.07)">
        <SmogVisual />
      </WorkScene></Suspense>

      <div className="wrap py-[16svh]">
        <Link href="/archive" className="group block border-y border-line py-10">
          <span className="display block text-[clamp(2rem,5vw,4rem)] transition-colors group-hover:text-signal" style={{ fontVariationSettings: '"wdth" 120, "wght" 560' }}>
            {rest} more projects in the archive
          </span>
          <span className="mt-3 block text-bone/70">FlyRank APIs, the five Oasis Infobyte tasks, a team Flutter game, OS assignments in C and more. Searchable.</span>
        </Link>
      </div>
    </section>
  );
}
