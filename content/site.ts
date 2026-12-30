// Editable copy for every scene. Facts live in profile.json; words live here.
import type { ClusterId } from './index';

export const site = {
  url: 'https://mohammed-shahab.vercel.app', // live address (used for sitemap, OG and JSON-LD); change if you add a custom domain
  title: 'Mohammed Shahab — data, ML and backend developer',
  description:
    'Mohammed Shahab is a BS Data Science student at PUCIT, Lahore, who builds ML models, AI apps and the FastAPI backends that ship them. Open to internships.',
  resume: null as string | null, // e.g. '/Mohammed-Shahab-Resume.pdf' once a resume exists
  /** The demo the hero sends people to first. Must be one that works today. */
  primaryDemo: 'qarzwatch',
};

export const hero = {
  firstName: 'Mohammed',
  lastName: 'Shahab',
  pitch: 'I turn messy data into working software: ML models, AI apps and the APIs behind them.',
  meta: ['BS Data Science, PUCIT Lahore, 2024–2028', 'Teaching assistant', 'Open to internships'],
  ctaDemo: 'Try a live project',
  ctaEmail: 'Email me',
};

export const nav = [
  { href: '/#work', label: 'Work' },
  { href: '/#journey', label: 'Journey' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

/** Cluster centres as viewport fractions; the particle system reads the same numbers. */
export const clusters: { id: ClusterId; blurb: string; desktop: [number, number]; mobile: [number, number] }[] = [
  { id: 'data', blurb: 'Collecting, cleaning and explaining data that was never meant to be analysed.', desktop: [0.15, 0.7], mobile: [0.28, 0.5] },
  { id: 'ml', blurb: 'Models with honest evaluation: baselines, splits that mimic reality, stated limits.', desktop: [0.41, 0.52], mobile: [0.72, 0.5] },
  { id: 'ai-apps', blurb: 'LLM and retrieval apps that answer from your documents, not from thin air.', desktop: [0.65, 0.3], mobile: [0.28, 0.76] },
  { id: 'backend', blurb: 'Typed, tested APIs with auth, roles and a deploy story.', desktop: [0.85, 0.64], mobile: [0.72, 0.76] },
];

export const pattern = {
  title: 'Four kinds of work. One habit.',
  body: 'Everything I build starts the same way: find the structure hiding in the noise, then make it usable. Pick a cluster to see the projects in it.',
};

export const work = {
  title: 'Selected work',
  intro: 'Six projects, each shown the way it actually works. Every number on this page comes from the project’s own code, notebook or README.',
};

export const journey = {
  title: 'Journey',
  body: 'Degree, teaching, internships and certificates, in order. Select a point for details.',
};

export const about = {
  title: 'About',
  paragraphs: [
    'I’m a third-year BS Data Science student at PUCIT, University of the Punjab, in Lahore. I like problems where the data is messy and the answer has to be honest: complaint reviews written in three scripts, cricket statistics that quietly leak the target, trucks that drive home empty.',
    'Teaching keeps me precise. As a teaching assistant I’ve helped run labs for Programming Fundamentals and Object-Oriented Programming, and now Data Structures & Algorithms. If I can’t explain something clearly to a lab full of students, I don’t really understand it yet.',
    'Next, I want to build ML systems that hold up outside the notebook: evaluated on splits that look like the real world, deployed behind clean APIs, and clear about what they can’t do.',
  ],
  facts: [
    { k: 'Based in', v: 'Lahore, Pakistan' },
    { k: 'Studying', v: 'BS Data Science, 2024–2028' },
    { k: 'Teaching', v: 'PF → OOP → DSA labs' },
    { k: 'Looking for', v: 'Internships in data, AI or backend' },
  ],
};

export const signal = {
  title: 'Let’s build something useful.',
  body: 'I’m looking for internships and junior roles in data, AI and backend development. The fastest way to reach me is email.',
};
