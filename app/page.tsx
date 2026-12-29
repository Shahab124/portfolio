import { Suspense } from 'react';
import Hero from '@/components/scenes/Hero';
import Pattern from '@/components/scenes/Pattern';
import Work from '@/components/scenes/Work';
import Journey from '@/components/scenes/Journey';
import About from '@/components/scenes/About';
import Signal from '@/components/scenes/Signal';

// Each scene is its own Suspense boundary, so React hydrates them as separate, interruptible
// chunks instead of one long task. Everything is still prerendered into the HTML.
export default function Home() {
  return (
    <>
      <Hero />
      <Suspense><Pattern /></Suspense>
      <Suspense><Work /></Suspense>
      <Suspense><Journey /></Suspense>
      <Suspense><About /></Suspense>
      <Suspense><Signal /></Suspense>
    </>
  );
}
