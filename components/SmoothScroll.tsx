'use client';
// Lenis on desktop pointers only (native scrolling on touch and with reduced motion),
// synced to GSAP's ticker so ScrollTrigger and Lenis agree on every frame.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { getQuality } from '@/lib/quality';
import { measureStages, stage, updateStage } from '@/lib/stage';

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const q = getQuality();
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    if (q.motion && !q.mobile) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -20 } });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    }
    const onScroll = () => updateStage(window.scrollY);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      stage.mouse.x = e.clientX;
      stage.mouse.y = e.clientY;
    };
    const onLeave = () => { stage.mouse.x = stage.mouse.y = 99999; };
    // ScrollTrigger refreshes itself on load and resize; this only keeps the particle stage marks current.
    const remeasure = () => { measureStages(); onScroll(); };
    ScrollTrigger.addEventListener('refresh', remeasure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', remeasure);
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    remeasure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', remeasure);
      ro.disconnect();
      ScrollTrigger.removeEventListener('refresh', remeasure);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
