import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { caseStudies, projectById } from '@/content';
import { caseStudyCopy } from '@/content/case-studies';
import { covers } from '@/content/media';

// The home page is large, so links back to it are not prefetched (see Header).
// Every slug is prerendered by generateStaticParams, so navigations are served from the static
// shell; opting out of instant validation avoids wrapping the page (and its view-transition
// image) in a Suspense fallback, which would break the shared-element morph.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = projectById(slug);
  const c = caseStudyCopy[slug];
  if (!p || !c) return {};
  return { title: p.title, description: `${c.kicker}. ${p.summary}`, alternates: { canonical: `/work/${slug}` } };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-12 md:grid-cols-12">
      <h2 className="display text-2xl md:col-span-3" style={{ fontVariationSettings: '"wdth" 110, "wght" 560' }}>{title}</h2>
      <div className="text-[1.075rem] leading-relaxed text-bone/85 md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const p = projectById(slug);
  const c = caseStudyCopy[slug];
  if (!p || !c) notFound();
  const idx = caseStudies.findIndex((x) => x.id === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <article className="wrap pb-24 pt-32">
      <Link href="/#work" prefetch={false} className="mono link-underline text-fog">Back to selected work</Link>
      <header className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="mono flex flex-wrap gap-x-6 text-fog"><span>{p.year}</span><span>{p.team}</span></p>
          <h1 className="display mt-5 text-[clamp(2.6rem,5.6vw,5.4rem)]" style={{ fontVariationSettings: '"wdth" 104, "wght" 640' }}>{p.title}</h1>
          <p className="mt-5 max-w-[40ch] text-xl text-bone/85">{c.kicker}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.demo && (
              <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bone px-5 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-signal">
                {p.status === 'live' ? 'Open live demo' : 'Open demo'}
              </a>
            )}
            {p.links.code && <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-3 text-[15px] hover:border-bone">Code{p.links.codeFrontend ? ' (API)' : ''}</a>}
            {p.links.codeFrontend && <a href={p.links.codeFrontend} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-3 text-[15px] hover:border-bone">Code (web)</a>}
            {p.links.model && <a href={p.links.model} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-3 text-[15px] hover:border-bone">Model on Hugging Face</a>}
          </div>
          {p.demoCheck && <p className="mono mt-5 max-w-[60ch] text-fog">Demo checked {p.demoCheck.date}: {p.demoCheck.result}</p>}
        </div>
        <div className="md:col-span-6">
          <ViewTransition name={`cover-${p.id}`} share="morph" default="none">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
              <Image src={covers[c.image]} alt={c.imageAlt} fill preload fetchPriority="high" sizes="(max-width: 768px) 92vw, 46vw" className="object-cover object-top" placeholder="blur" />
            </div>
          </ViewTransition>
          <p className="mono mt-3 text-fog">Screenshot of the live app, captured 29 Dec 2026.</p>
        </div>
      </header>

      <div className="mt-20">
        <Block title="Problem"><p className="measure">{c.problem}</p></Block>
        <Block title="Data"><p className="measure">{c.data}</p></Block>
        <Block title="Approach">
          <ol className="measure list-decimal space-y-3 pl-5 marker:text-fog">{c.approach.map((a) => <li key={a}>{a}</li>)}</ol>
        </Block>
        <Block title="Result">
          <p className="measure">{c.result}</p>
          {p.metrics.length > 0 && (
            <table className="mt-8 w-full max-w-[720px] text-left text-sm">
              <caption className="mono mb-3 text-left text-fog">{p.metricNote ?? 'Numbers as reported in the project files'}</caption>
              <thead className="mono text-fog"><tr><th className="py-2 pr-4 font-normal">Measure</th><th className="py-2 pr-4 font-normal">Value</th><th className="py-2 font-normal">Source</th></tr></thead>
              <tbody>
                {p.metrics.map((m) => (
                  <tr key={m.label} className="border-t border-line align-top">
                    <td className="py-3 pr-4">{m.label}{m.caveat && <span className="mt-1 block text-garnet">{m.caveat}</span>}</td>
                    <td className="mono py-3 pr-4 text-signal">{m.value}</td>
                    <td className="mono py-3 text-fog">{m.source.split('/').slice(-1)[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Block>
        <Block title="Limitations">
          <ul className="measure list-disc space-y-3 pl-5 marker:text-garnet">{c.limitations.map((l) => <li key={l}>{l}</li>)}</ul>
        </Block>
        <Block title="What I learned"><p className="measure">{c.learned}</p></Block>
        <Block title="Built with">
          <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="mono rounded-full border border-line px-3 py-1 text-bone/80">{s}</li>)}</ul>
        </Block>
      </div>

      <Link href={`/work/${next.id}`} className="group mt-12 block border-t border-line pt-10">
        <span className="mono text-fog">Next case study</span>
        <span className="display mt-3 block text-[clamp(2rem,5vw,4.5rem)] transition-colors group-hover:text-signal" style={{ fontVariationSettings: '"wdth" 112, "wght" 600' }}>{next.title}</span>
      </Link>
    </article>
  );
}
