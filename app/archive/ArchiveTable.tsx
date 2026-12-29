'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { clusterNames, projects, statusLabel, type ClusterId } from '@/content';

const FILTERS: (ClusterId | 'all')[] = ['all', 'data', 'ml', 'ai-apps', 'backend'];

function Inner({ initial }: { initial: string }) {
  const [q, setQ] = useState(initial);
  const [f, setF] = useState<ClusterId | 'all'>('all');
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return [...projects]
      .sort((a, b) => (b.date ?? b.year).localeCompare(a.date ?? a.year))
      .filter((p) => (f === 'all' || p.clusters.includes(f)) && (!n || `${p.title} ${p.summary} ${p.stack.join(' ')} ${p.team}`.toLowerCase().includes(n)));
  }, [q, f]);

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="flex w-full max-w-md items-center gap-3 rounded-full border border-line px-5 py-3 focus-within:border-signal">
          <span className="sr-only">Search projects</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: FastAPI, NLP, team…" className="w-full bg-transparent outline-none placeholder:text-fog" type="search" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by kind of work">
          {FILTERS.map((x) => (
            <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${f === x ? 'border-signal text-signal' : 'border-line text-bone/80 hover:border-bone'}`}>
              {x === 'all' ? 'All' : clusterNames[x]}
            </button>
          ))}
        </div>
      </div>
      <p className="mono mt-6 text-fog" aria-live="polite">{list.length} of {projects.length} projects</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {list.map((p) => (
          <li key={p.id} className="grid gap-3 py-6 md:grid-cols-12 md:gap-6">
            <span className="mono text-fog md:col-span-1">{p.year}</span>
            <div className="md:col-span-6">
              <h2 className="text-xl">{p.caseStudy ? <Link href={`/work/${p.id}`} className="link-underline">{p.title}</Link> : p.title}</h2>
              <p className="mt-1.5 text-bone/70">{p.summary}</p>
              <p className="mono mt-2 text-fog">{p.team}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-1.5 md:col-span-3">
              {p.stack.slice(0, 6).map((s) => <li key={s} className="mono rounded-full border border-line px-2.5 py-0.5 text-[12px] text-bone/70">{s}</li>)}
            </ul>
            <div className="flex flex-wrap content-start gap-x-5 gap-y-1 md:col-span-2 md:justify-end">
              {p.caseStudy && <Link href={`/work/${p.id}`} className="link-underline text-sm">Case study</Link>}
              {p.links.demo && <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">Demo</a>}
              {p.links.code && <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">Code</a>}
              {!p.links.demo && !p.links.code && <span className={`mono text-sm ${p.status === 'in-progress' ? 'text-garnet' : 'text-fog'}`}>{statusLabel[p.status]}</span>}
            </div>
          </li>
        ))}
        {list.length === 0 && <li className="py-10 text-fog">No project matches “{q}”. Try a tool name like “Python” or clear the filter.</li>}
      </ul>
    </div>
  );
}

function WithParams() {
  const sp = useSearchParams();
  return <Inner initial={sp.get('q') ?? ''} />;
}

export default function ArchiveTable({ initialQuery }: { initialQuery?: string }) {
  return initialQuery !== undefined ? <Inner initial={initialQuery} /> : <WithParams />;
}
