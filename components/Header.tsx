'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Logo from './Logo';
import { nav } from '@/content/site';

/** Scroll progress drawn as a tick ruler that turns from noise grey to signal. */
function SignalMeter() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      ref.current?.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div ref={ref} className="hidden items-center gap-2 lg:flex" aria-hidden title="Scroll progress: noise to signal">
      <span className="mono text-fog">noise</span>
      <span className="meter relative block h-3 w-28" />
      <span className="mono text-fog">signal</span>
      <style>{`
        .meter {
          background: repeating-linear-gradient(90deg, var(--color-line) 0 1px, transparent 1px 7px);
        }
        .meter::after {
          content: ''; position: absolute; inset: 0;
          background: repeating-linear-gradient(90deg, var(--color-signal) 0 1px, transparent 1px 7px);
          clip-path: inset(0 calc((1 - var(--p, 0)) * 100%) 0 0);
        }
      `}</style>
    </div>
  );
}

export default function Header() {
  const openMenu = () => window.dispatchEvent(new Event('cmdk:open'));
  return (
    <header className="wrap fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 bg-gradient-to-b from-ink via-ink/80 to-transparent pb-8 pt-5">
      <Link href="/" prefetch={false} className="rounded-sm" aria-label="Mohammed Shahab, home">
        <Logo />
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} prefetch={false} className="link-underline text-sm text-bone/80 hover:text-bone">
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-5">
        <SignalMeter />
        <button
          type="button"
          onClick={openMenu}
          className="mono flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-bone/80 transition-colors hover:border-fog hover:text-bone"
          aria-keyshortcuts="Control+K Meta+K"
        >
          <span className="lg:hidden">Menu</span>
          <span className="hidden lg:inline">Search</span>
          <kbd className="hidden rounded bg-graphite px-1.5 py-0.5 text-[11px] text-fog lg:inline">Ctrl K</kbd>
        </button>
      </div>
    </header>
  );
}
