// Typed access to content/profile.json. Components import from here, never the JSON directly.
import profile from './profile.json';

export type ClusterId = 'data' | 'ml' | 'ai-apps' | 'backend';

export type Metric = { label: string; value: string; source: string; caveat?: string };
export type Project = {
  id: string;
  title: string;
  clusters: ClusterId[];
  year: string;
  date?: string;
  team: string;
  status: 'live' | 'live-with-issue' | 'in-progress' | 'code' | 'post-only';
  summary: string;
  stack: string[];
  facts: string[];
  metrics: Metric[];
  metricNote?: string;
  links: { code?: string; codeFrontend?: string; demo?: string; model?: string };
  extraLinks?: string[];
  demoCheck?: { date: string; result: string; fix?: string };
  caseStudy: boolean;
  sources: string[];
};
export type Experience = {
  id: string; title: string; org: string; start: string; end: string | null;
  dateNote?: string; description: string; skills: string[]; sources: string[];
};
export type Certificate = { id: string; title: string; issuer: string; date: string | null; dateNote?: string; sources: string[] };

export const person = profile.person;
export const education = profile.education;
export const experience = profile.experience as Experience[];
export const projects = profile.projects as Project[];
export const certificates = profile.certificates as Certificate[];
export const events = profile.events;
export const skills = profile.skills as Record<string, string[]>;

export const projectById = (id: string) => projects.find((p) => p.id === id);
export const caseStudies = projects.filter((p) => p.caseStudy);

export const clusterNames: Record<ClusterId, string> = {
  data: 'Data',
  ml: 'Machine Learning',
  'ai-apps': 'AI Apps',
  backend: 'Backend',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-03" -> "Mar 2026"; "2026" stays "2026"; null -> "" */
export function formatMonth(d: string | null | undefined) {
  if (!d) return '';
  const [y, m] = d.split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}
export function formatRange(start: string, end: string | null) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'present'}`;
}

export const statusLabel: Record<Project['status'], string> = {
  live: 'Live demo',
  'live-with-issue': 'Demo needs a fix',
  'in-progress': 'In progress',
  code: 'Code',
  'post-only': 'Write-up',
};
