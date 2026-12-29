'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useQuality } from '@/lib/quality';
import { stage } from '@/lib/stage';

// three.js and the shader only download after the page is interactive.
const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false });

export default function Stage() {
  const q = useQuality();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!q.motion || !q.webgl) {
      document.documentElement.dataset.static = 'true';
      return;
    }
    document.documentElement.dataset.static = 'false';
    if (q.mobile) {
      // Phones: the real photo shows at once; particles join on the first touch, scroll or key.
      stage.skipIntro = true;
      const go = () => { setReady(true); off(); };
      const evs = ['pointerdown', 'scroll', 'keydown', 'touchstart'] as const;
      const off = () => evs.forEach((e) => window.removeEventListener(e, go));
      evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
      return off;
    }
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const id = ric(() => setReady(true), { timeout: 900 } as IdleRequestOptions);
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id as number);
  }, [q.motion, q.webgl, q.mobile]);

  if (!ready) return null;
  return <ParticleField count={q.particles} mobile={q.mobile} />;
}
