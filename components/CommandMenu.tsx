'use client';
// Ctrl/⌘+K command menu on a native <dialog> (focus trap, Esc and inert background for free).
// Hidden easter egg: type "noise" here, or enter the Konami code anywhere.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { caseStudies, person, projectById } from '@/content';
import { nav, site } from '@/content/site';

type Item = { id: string; label: string; hint: string; kind: 'go' | 'open' | 'mail' | 'copy' | 'egg'; href?: string };

const demo = projectById(site.primaryDemo);
const BASE: Item[] = [
  ...nav.map((n) => ({ id: n.href, label: n.label, hint: 'Section', kind: 'go' as const, href: n.href })),
  ...caseStudies.map((p) => ({ id: p.id, label: p.title, hint: 'Case study', kind: 'go' as const, href: `/work/${p.id}` })),
  { id: 'archive', label: 'All projects', hint: 'Archive', kind: 'go', href: '/archive' },
  ...(demo?.links.demo ? [{ id: 'demo', label: `Try ${demo.title} live`, hint: 'Opens Hugging Face', kind: 'open' as const, href: demo.links.demo }] : []),
  { id: 'copy', label: 'Copy email address', hint: person.email, kind: 'copy' },
  { id: 'mail', label: 'Write an email', hint: 'Opens your mail app', kind: 'mail' },
  { id: 'gh', label: 'GitHub', hint: 'github.com/Shahab124', kind: 'open', href: person.links.github },
  { id: 'li', label: 'LinkedIn', hint: 'linkedin.com', kind: 'open', href: person.links.linkedin },
  { id: 'hf', label: 'Hugging Face', hint: 'Models and Spaces', kind: 'open', href: person.links.huggingface },
];

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function CommandMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');

  const close = useCallback(() => ref.current?.close(), []);
  const say = useCallback((t: string) => { setToast(t); window.setTimeout(() => setToast(''), 2400); }, []);
  const chaos = useCallback(() => {
    window.dispatchEvent(new Event('signal:chaos'));
    say('Back to noise for a second. Signal restored.');
  }, [say]);

  const items = useMemo<Item[]>(() => {
    const needle = q.trim().toLowerCase();
    if (needle === 'noise') return [{ id: 'egg', label: 'Return to noise', hint: 'You found it', kind: 'egg' }, ...BASE];
    return needle ? BASE.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(needle)) : BASE;
  }, [q]);

  const run = (it: Item) => {
    close();
    if (it.kind === 'go') router.push(it.href!);
    else if (it.kind === 'open') window.open(it.href, '_blank', 'noopener');
    else if (it.kind === 'mail') window.location.assign(`mailto:${person.email}`);
    else if (it.kind === 'copy') navigator.clipboard?.writeText(person.email).then(() => say('Email copied.'));
    else if (it.kind === 'egg') chaos();
  };

  useEffect(() => {
    let seq: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const d = ref.current;
        if (d?.open) d.close(); else { setQ(''); setActive(0); d?.showModal(); }
      }
      seq = [...seq, e.key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => seq[i]?.toLowerCase() === k.toLowerCase())) { seq = []; chaos(); }
    };
    const onOpen = () => { setQ(''); setActive(0); ref.current?.showModal(); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('cmdk:open', onOpen);
    console.info('%cFrom noise to signal.', 'color:#57e6ff;font:600 14px monospace', '\nHi, curious one. Try Ctrl+K and type "noise". Source: github.com/Shahab124');
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('cmdk:open', onOpen); };
  }, [chaos]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    if (e.key === 'Enter') { e.preventDefault(); if (items[active]) run(items[active]); }
  };

  return (
    <>
      <dialog
        ref={ref}
        aria-label="Command menu"
        className="cmdk m-auto w-[min(560px,calc(100vw-32px))] rounded-xl border border-line bg-graphite/95 p-0 text-bone shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
        onClick={(e) => { if (e.target === ref.current) close(); }}
        data-lenis-prevent
      >
        <div className="border-b border-line p-4">
          <label htmlFor="cmdk-input" className="sr-only">Search pages and actions</label>
          <input
            id="cmdk-input"
            autoFocus
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={onListKey}
            placeholder="Search pages, projects and actions"
            className="w-full bg-transparent text-lg outline-none placeholder:text-fog"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={items[active] ? `cmdk-${items[active].id}` : undefined}
            autoComplete="off"
          />
        </div>
        <ul id="cmdk-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {items.map((it, i) => (
            <li
              key={it.id}
              id={`cmdk-${it.id}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => run(it)}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 ${i === active ? 'bg-ink text-bone' : 'text-bone/80'}`}
            >
              <span>{it.label}</span>
              <span className={`mono truncate ${it.id === 'egg' ? 'text-signal' : 'text-fog'}`}>{it.hint}</span>
            </li>
          ))}
          {items.length === 0 && <li className="px-3 py-6 text-fog">Nothing matches “{q}”. Try “work” or “email”.</li>}
        </ul>
        <style>{`
          .cmdk { opacity: 0; transform: translateY(8px) scale(0.98); transition: opacity .25s var(--ease-out-expo), transform .35s var(--ease-out-expo), overlay .3s allow-discrete, display .3s allow-discrete; }
          .cmdk[open] { opacity: 1; transform: none; }
          @starting-style { .cmdk[open] { opacity: 0; transform: translateY(8px) scale(0.98); } }
        `}</style>
      </dialog>
      <div role="status" aria-live="polite" className={`mono fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-line bg-graphite px-4 py-2 text-bone transition-opacity duration-300 ${toast ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        {toast}
      </div>
    </>
  );
}
