'use client';
// NOISE: particles assemble into the portrait, then the real photo fades in under the name.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { stage } from '@/lib/stage';
import { hero, site } from '@/content/site';
import { person, projectById } from '@/content';
import { portrait } from '@/content/media';
import { MagneticButton } from '../ui';

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const demo = projectById(site.primaryDemo);

  useEffect(() => {
    const el = photo.current;
    stage.portraitEl = el;
    const reveal = () => gsap.to(el, { opacity: 1, duration: 1.6, ease: 'power2.inOut' });
    const isStatic = () => document.documentElement.dataset.static === 'true';
    window.addEventListener('portrait:assembled', reveal);
    // Static mode (reduced motion / no WebGL): the photo is simply there.
    const t = window.setTimeout(() => { if (isStatic() || stage.skipIntro) gsap.set(el, { opacity: 1 }); }, 50);
    // Safety net: never leave the photo hidden if WebGL fails to start.
    const safety = window.setTimeout(reveal, 4500);
    return () => {
      window.removeEventListener('portrait:assembled', reveal);
      window.clearTimeout(t); window.clearTimeout(safety);
      if (stage.portraitEl === el) stage.portraitEl = null;
    };
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // photo drifts up and darkens as the visitor scrolls into PATTERN
      gsap.fromTo(photo.current, { yPercent: 0, filter: 'brightness(1)' }, {
        yPercent: -8, filter: 'brightness(0.35)', ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" data-stage="1" className="relative min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div
        ref={photo}
        className="pointer-events-none absolute left-[calc(50%-21svh)] top-[8svh] aspect-[1200/1599] h-[56svh] opacity-[0.14] lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-auto lg:h-[92svh]"
      >
        <Image
          src={portrait.cutout}
          alt="Portrait of Mohammed Shahab in a black leather jacket over a garnet jumper"
          fill
          preload
          fetchPriority="high"
          quality={60}
          sizes="(max-width: 1023px) 42vh, 69vh"
          className="object-contain object-bottom"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/70 to-transparent lg:h-1/3 lg:via-transparent" />
      </div>

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-end pb-[6svh] pt-32 lg:pb-[12svh]">
        {/* Entrance is pure CSS (starts at first paint, no JavaScript): letters widen from
            compressed noise to the calm, wide signal setting. */}
        <h1 id="hero-title" aria-label={`${hero.firstName} ${hero.lastName}`} className="hero-name display whitespace-nowrap text-[clamp(3.1rem,9.4vw,10rem)] text-bone">
          {[hero.firstName, hero.lastName].map((word, w) => (
            <span key={word} className="block" aria-hidden>
              {[...word].map((ch, i) => (
                <span key={i} className="hero-char inline-block" style={{ animationDelay: `${120 + (w * 8 + i) * 38}ms` }}>{ch}</span>
              ))}
            </span>
          ))}
        </h1>
        <p style={{ animationDelay: '700ms' }} className="hero-fade mt-7 max-w-[34ch] text-[clamp(1.15rem,1.9vw,1.5rem)] leading-snug text-bone/90">{hero.pitch}</p>
        <div style={{ animationDelay: '820ms' }} className="hero-fade mt-9 flex flex-wrap gap-3">
          {demo?.links.demo && <MagneticButton href={demo.links.demo} external>{hero.ctaDemo}: {demo.title}</MagneticButton>}
          <MagneticButton href={`mailto:${person.email}`} variant="ghost">{hero.ctaEmail}</MagneticButton>
        </div>
        <ul style={{ animationDelay: '940ms' }} className="hero-fade mono mt-12 flex flex-wrap gap-x-8 gap-y-2 text-fog">
          {hero.meta.map((m) => <li key={m}>{m}</li>)}
        </ul>
      </div>
    </section>
  );
}
