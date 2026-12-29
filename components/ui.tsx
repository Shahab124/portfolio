'use client';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { useId, useRef, type ReactNode } from 'react';
import Magnet from './vendor/Magnet';
import { gsap } from '@/lib/gsap';

type BtnProps = { href: string; children: ReactNode; variant?: 'solid' | 'ghost'; external?: boolean; className?: string };

/** Primary call to action with a magnetic pull on fine pointers. */
export function MagneticButton({ href, children, variant = 'solid', external, className = '' }: BtnProps) {
  const cls =
    variant === 'solid'
      ? 'bg-bone text-ink hover:bg-signal'
      : 'border border-line text-bone hover:border-bone';
  const inner = (
    <span className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 ${cls} ${className}`}>
      {children}
    </span>
  );
  const link = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="rounded-full">{inner}</a>
  ) : href.startsWith('mailto:') ? (
    <a href={href} className="rounded-full">{inner}</a>
  ) : (
    <Link href={href} className="rounded-full">{inner}</Link>
  );
  return (
    <Magnet padding={60} magnetStrength={4} maxOffset={14} spring={{ stiffness: 180, damping: 14 }}>
      {link}
    </Magnet>
  );
}

/** Image that ripples through an SVG displacement filter on hover. */
export function DistortImage({ src, alt, sizes, className = '', priority }: { src: StaticImageData; alt: string; sizes: string; className?: string; priority?: boolean }) {
  const id = useId().replace(/:/g, '');
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const turb = useRef<SVGFETurbulenceElement>(null);
  const state = useRef({ scale: 0, freq: 0.012 });
  const play = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(state.current);
    gsap.fromTo(
      state.current,
      { scale: 0, freq: 0.02 },
      {
        keyframes: [{ scale: 26, freq: 0.008, duration: 0.35, ease: 'power2.out' }, { scale: 0, freq: 0.012, duration: 0.8, ease: 'power3.out' }],
        onUpdate: () => {
          disp.current?.setAttribute('scale', state.current.scale.toFixed(2));
          turb.current?.setAttribute('baseFrequency', `${state.current.freq.toFixed(4)} ${(state.current.freq * 1.6).toFixed(4)}`);
        },
      },
    );
  };
  return (
    <div className={`distort relative overflow-hidden ${className}`} onPointerEnter={play} onFocus={play}>
      <style>{`.distort img { filter: grayscale(1) brightness(.55) contrast(1.15); transition: filter .6s var(--ease-out-expo); } .distort:hover img, a:focus-visible .distort img { filter: none; }`}</style>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id={`d-${id}`}>
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.012 0.019" numOctaves="2" seed="3" />
          <feDisplacementMap ref={disp} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="h-full w-full" style={{ filter: `url(#d-${id})` }}>
        <Image src={src} alt={alt} sizes={sizes} priority={priority} placeholder="blur" className="h-full w-full object-cover object-top" />
      </div>
    </div>
  );
}
