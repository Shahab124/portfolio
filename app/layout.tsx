import type { Metadata, Viewport } from 'next';
import { Anybody, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import CommandMenu from '@/components/CommandMenu';
import SmoothScroll from '@/components/SmoothScroll';
import Stage from '@/components/stage/Stage';
import { person, education } from '@/content';
import { site } from '@/content/site';

const anybody = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anybody', display: 'swap' });
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${person.name}` },
  description: site.description,
  authors: [{ name: person.name, url: site.url }],
  keywords: ['Mohammed Shahab', 'data science', 'machine learning', 'RAG', 'FastAPI', 'PUCIT', 'Lahore', 'portfolio', 'internship'],
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', title: site.title, description: site.description, url: site.url, siteName: person.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#050608', colorScheme: 'dark' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  url: site.url,
  email: `mailto:${person.email}`,
  jobTitle: 'BS Data Science student',
  description: site.description,
  image: `${site.url}/opengraph-image.png`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: 'University of the Punjab', department: e.degree })),
  knowsAbout: ['Machine learning', 'Natural language processing', 'Retrieval-augmented generation', 'FastAPI', 'Data analysis'],
  sameAs: [person.links.github, person.links.linkedin, person.links.huggingface],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${anybody.variable} ${geist.variable} ${geistMono.variable} antialiased`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <Stage />
        <SmoothScroll />
        <Header />
        <main id="main" className="relative z-10">{children}</main>
        <CommandMenu />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
