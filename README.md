# Mohammed Shahab — portfolio

“From noise to signal.” One particle system travels through the whole site: noise, then the
portrait, then four clusters of work, a calm field behind the projects, the timeline, and finally a
single point beside the invitation to get in touch.

**Live:** https://mohammed-shahab.vercel.app · **Code:** https://github.com/Shahab124/portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · three.js (React Three Fiber) · GSAP · Lenis · Motion

---

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (must pass before deploying)
npm run start        # serve the production build
npm run lint
```

Node 20 or newer.

## Edit your content (no component code needed)

| What | File |
|---|---|
| Facts: projects, experience, certificates, events, skills, links — each with its source | `content/profile.json` |
| Words: hero pitch, scene titles, About story, contact text, cluster blurbs | `content/site.ts` |
| Long case-study text (problem, data, approach, result, limits, learned) | `content/case-studies.ts` |
| Which images appear where | `content/media.ts` |
| What is missing or contradictory | `content/GAPS.md` |

Common edits:

- **Add a project:** add an object to `projects` in `profile.json`. It appears in the archive
  (`/archive`) and in the matching clusters automatically. Only add numbers that your code or
  files prove, and put the file in `metrics[].source`.
- **Make a project a case study:** set `"caseStudy": true`, add its copy to
  `content/case-studies.ts` (same `slug` as the project `id`), add a cover screenshot to
  `assets/shots/` and register it in `content/media.ts`.
- **Change the “Try a live project” button:** `site.primaryDemo` in `content/site.ts` (use a
  project whose demo works).
- **Add your resume:** put the PDF (without phone number or home address) in `public/`, then set
  `site.resume` in `content/site.ts`, e.g. `'/Mohammed-Shahab-Resume.pdf'`. A link appears in the
  contact scene.
- **Update the site address after deploying:** `site.url` in `content/site.ts` (used by the
  sitemap, social image and structured data).
- **Fix a demo status:** update `status` and `demoCheck` on the project in `profile.json` once the
  Groq key/model is fixed on the RAG and TripMate Spaces (see `content/GAPS.md`).

## Images

- The original portrait stays untouched in `../content/`. Derived copies live in
  `assets/portrait/`.
- `python scripts/cutout.py <original> assets/portrait/cutout.png` removes the background (needs
  `pip install "rembg[cpu]" pillow`).
- `node scripts/build-assets.mjs` regenerates the graded cut-out, studio version, About crop,
  halftone and particle targets (`public/particles/`).
- `node scripts/make-og.mjs` regenerates the social sharing image (`app/opengraph-image.png`).
- `node scripts/capture-demos.mjs` re-captures screenshots of the live demos.
- `next/image` serves every photo as responsive AVIF/WebP automatically.

## How the motion works

- `lib/stage.ts` holds shared state. Each scene declares the particle form it wants with
  `data-stage` (0 noise, 1 portrait, 2 clusters, 3 field, 4 timeline, 5 point) and the scroll
  position blends between them.
- `components/stage/ParticleField.tsx` is the shader. It loads after the page is interactive on
  desktops, on the first touch or scroll on phones, and never with `prefers-reduced-motion`, without
  WebGL, or with software-only WebGL. Those visitors get a complete static design.
- Work scenes (`components/work/*`) are GSAP ScrollTrigger timelines whose final state is the
  server-rendered markup, so the static version is simply the end of each animation.
- All text is real HTML. The canvas only decorates.

Extras: Ctrl/⌘+K command menu, magnetic buttons, image ripple on hover, animated logo, view
transitions between the work scenes and case studies, a designed 404, and one hidden easter egg
(try typing a certain word in the command menu, or the Konami code).

## Checks

```bash
node scripts/shoot.mjs http://localhost:3000 390,768,1440,1920   # screenshots of every scene
node scripts/shoot.mjs http://localhost:3000 390,1440 --reduced  # static version
node scripts/test-demos.mjs rag                        # end-to-end check of a live demo
```

Google PageSpeed Insights on the live site (30 Dec 2026,
https://pagespeed.web.dev/analysis/https-mohammed-shahab-vercel-app/xiabwj7haeyqmcjxm7hed3):

| Form factor | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 ms | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 |

Frame rate on an Intel UHD integrated GPU: 57–60 fps in every scene. Local Lighthouse runs on this
laptop vary more (the laptop's own load affects them); reports from those runs are in `design/lighthouse/`
(not committed).

## Deployment

The site is deployed on Vercel as the project `mohammed-shahab` (https://mohammed-shahab.vercel.app),
connected to `github.com/Shahab124/portfolio`. Every push to `main` redeploys automatically:

```bash
git add -A
git commit -m "Update content"
git push
```

- Custom domain (optional): Vercel → project → Settings → Domains → add the domain, follow the DNS
  steps, then change `site.url` in `content/site.ts` and push.
- After big changes, check https://pagespeed.web.dev with the live URL, and submit
  `https://mohammed-shahab.vercel.app/sitemap.xml` in Google Search Console.
