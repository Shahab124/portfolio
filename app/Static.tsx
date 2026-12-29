'use client';
// TV static behind the 404 heading; a single still frame with reduced motion.
import { useEffect, useRef } from 'react';

export default function Static() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const g = c.getContext('2d')!;
    const w = (c.width = 220), h = (c.height = 140);
    const img = g.createImageData(w, h);
    let raf = 0, frame = 0;
    const paint = () => {
      for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
      g.putImageData(img, 0, 0);
    };
    const loop = () => { if (frame++ % 3 === 0) paint(); raf = requestAnimationFrame(loop); };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) paint(); else loop();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] [image-rendering:pixelated]" />;
}
