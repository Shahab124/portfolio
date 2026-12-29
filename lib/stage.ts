'use client';
// Shared state between the DOM scenes and the particle canvas. Plain mutable object read every
// frame by the canvas; no React re-renders involved.
//
// Stages: 0 noise · 1 portrait · 2 clusters · 3 field · 4 timeline line · 5 single point.
// Sections declare the stage they want with data-stage="n"; the scroll position blends between them.

export const stage = {
  scrollStage: 1,
  intro: 0, // 0 → 1 once the portrait data has loaded (the NOISE → portrait assembly)
  mouse: { x: 99999, y: 99999 },
  chaos: 0, // easter egg
  skipIntro: false, // phones: particles arrive late, so they start already assembled
  portraitEl: null as HTMLElement | null,
  pointEl: null as HTMLElement | null,
  lineY: 0.5,
  activeCluster: -1,
};

type Mark = { top: number; value: number };
let marks: Mark[] = [];

export function measureStages() {
  // Skip hidden markers: Next keeps the previous route mounted but hidden for instant back navigation.
  const els = [...document.querySelectorAll<HTMLElement>('[data-stage]')].filter((el) => el.getClientRects().length > 0);
  marks = els.map((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, value: Number(el.dataset.stage) }));
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Stage value for the current scroll position. */
export function computeStage(scrollY: number, vh: number) {
  if (marks.length === 0) return 3; // pages without scenes get the calm field
  const probe = scrollY + vh * 0.55;
  let i = 0;
  while (i < marks.length - 1 && marks[i + 1].top <= probe) i++;
  const cur = marks[i];
  const next = marks[i + 1];
  if (!next) return cur.value;
  const zone = vh * 0.7; // blend during the 0.7 viewport before the next section arrives
  const t = Math.min(1, Math.max(0, (probe - (next.top - zone)) / zone));
  return cur.value + (next.value - cur.value) * smooth(t);
}

export function updateStage(scrollY: number) {
  stage.scrollStage = computeStage(scrollY, window.innerHeight);
}
