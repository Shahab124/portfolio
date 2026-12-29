import Link from 'next/link';
import Static from './Static';

export default function NotFound() {
  return (
    <div className="wrap relative flex min-h-[100svh] flex-col justify-center pt-24">
      <Static />
      <p className="mono relative text-fog">404</p>
      <h1 className="display relative mt-4 max-w-[10ch] text-[clamp(3.2rem,11vw,10rem)]" style={{ fontVariationSettings: '"wdth" 60, "wght" 700' }}>
        Signal lost.
      </h1>
      <p className="relative mt-6 max-w-[42ch] text-lg text-bone/80">
        This address returned only noise. The page may have moved, or the link may have a typo.
      </p>
      <div className="relative mt-10 flex flex-wrap gap-3">
        <Link href="/" prefetch={false} className="rounded-full bg-bone px-6 py-3.5 text-[15px] font-medium text-ink hover:bg-signal">Back to the home page</Link>
        <Link href="/archive" className="rounded-full border border-line px-6 py-3.5 text-[15px] hover:border-bone">Browse all projects</Link>
      </div>
    </div>
  );
}
