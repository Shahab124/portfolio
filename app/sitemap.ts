import type { MetadataRoute } from 'next';
import { caseStudies } from '@/content';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/archive`, changeFrequency: 'monthly', priority: 0.7 },
    ...caseStudies.map((p) => ({ url: `${site.url}/work/${p.id}`, changeFrequency: 'yearly' as const, priority: 0.8 })),
  ];
}
