import type { Metadata } from 'next';
import { Suspense } from 'react';
import ArchiveTable from './ArchiveTable';

export const metadata: Metadata = {
  title: 'All projects',
  description: 'Every project by Mohammed Shahab: ML models, AI apps, backends, data pipelines and coursework, with links to code and demos.',
  alternates: { canonical: '/archive' },
};

export default function ArchivePage() {
  return (
    <div className="wrap pb-24 pt-32">
      <h1 className="display text-[clamp(3rem,8vw,7rem)]" style={{ fontVariationSettings: '"wdth" 120, "wght" 640' }}>All projects</h1>
      <p className="mt-5 max-w-[52ch] text-lg text-bone/75">Everything I could find evidence for, newest first. Search by name, tool or kind of work.</p>
      <Suspense fallback={<ArchiveTable initialQuery="" />}>
        <ArchiveTable />
      </Suspense>
    </div>
  );
}
