# Credits and licences

Everything here was checked on 2026-12-29: official repository, recent activity, licence text,
and compatibility with React 19.3.

## Runtime libraries

| Package | Version | Licence | Used for |
|---|---|---|---|
| [next](https://github.com/vercel/next.js) | 16.5.3 | MIT | Framework, routing, images, metadata |
| [react / react-dom](https://github.com/facebook/react) | 19.3.1 | MIT | UI, `<ViewTransition>` page transitions |
| [three](https://github.com/mrdoob/three.js) | 0.187.0 | MIT | The particle system (pinned below 0.188 because `postprocessing` 6.39 requires `three < 0.188`) |
| [@react-three/fiber](https://github.com/pmndrs/react-three-fiber) | 9.8.2 | MIT | three.js in React (peer: React ≥19 <19.4) |
| [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) | 3.2.2 | MIT | Bloom and vignette on desktop |
| [postprocessing](https://github.com/pmndrs/postprocessing) | 6.39.6 | Zlib | Effect passes behind the above |
| [gsap](https://github.com/greensock/GSAP) + [@gsap/react](https://github.com/greensock/react) | 3.15.1 / 2.1.2 | GSAP Standard “no charge” licence (https://gsap.com/standard-license) | ScrollTrigger scroll scenes, DrawSVG line drawing |
| [lenis](https://github.com/darkroomengineering/lenis) | 1.3.32 | MIT | Smooth scrolling on desktop pointers only |
| [motion](https://github.com/motiondivision/motion) | 15.0.3 | MIT | Cluster panel and journey detail animations, NumberTicker spring |
| [tailwindcss](https://github.com/tailwindlabs/tailwindcss) | 4.3.3 | MIT | Styling |

Not installed, on purpose: `@react-three/drei` (nothing in the scene needed it), GSAP SplitText
(the hero entrance is pure CSS for performance), any second animation or smooth-scroll library.

## Component sources (2 effects, both restyled)

| Effect | Source | Licence | Where |
|---|---|---|---|
| Magnetic buttons | React Bits — `Magnet` (DavidHDev/react-bits, `src/ts-tailwind/Animations/Magnet/Magnet.tsx`) | MIT + Commons Clause: may be used as part of a website; the component itself may not be sold or redistributed on its own | `components/vendor/Magnet.tsx` (unmodified, notice kept), wrapped in `components/ui.tsx` |
| Number count-up | Magic UI — `NumberTicker` (magicuidesign/magicui, `apps/www/registry/magicui/number-ticker.tsx`) | MIT | `components/vendor/NumberTicker.tsx` (adapted: no `cn()`, no default colours, reduced-motion support, correct server-rendered value) |

motion-primitives was reviewed (MIT) but not used.

## Studied, not copied

- [brunosimon/folio-2019](https://github.com/brunosimon/folio-2019) (MIT): read for how an
  interactive 3D portfolio separates application, world, resources and passes. No code reused.
- [anthropics/skills — frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design):
  read before designing; its list of generic defaults shaped `design/DIRECTION.md`.
- Eight live portfolios, listed with what was learned in `design/RESEARCH.md`. No code, assets,
  text or layouts were taken from them.
- Codrops was not studied in depth for this build.

## Fonts (self-hosted at build time by `next/font`)

| Font | Licence |
|---|---|
| Anybody (Etcetera Type Co.) | SIL Open Font License 1.1 |
| Geist and Geist Mono (Vercel) | SIL Open Font License 1.1 |

## Images and data

- Portrait: Mohammed Shahab’s own photo. Background removed with
  [rembg](https://github.com/danielgatis/rembg) (MIT) and the IS-Net general model, then graded with
  sharp (Apache-2.0). No face, body, age, skin-tone or expression changes; no generated imagery.
- Project screenshots: captured from Mohammed’s own live apps on 2026-12-29 with Playwright
  (Apache-2.0).
- ODI chart: the 79-row table from Mohammed’s `ODI_WICKETS_PROJECT` repository (originally the
  Kaggle “Most Wickets in ODI History” dataset).
- TruckMatch map: the 20-city gazetteer from Mohammed’s `TRUCKMATCH_WEB` code.
- QarzWatch words and scores: from the project’s own model card and baseline results.
- Film grain: generated noise tile (`public/media/grain.png`), made for this site.

## Tools used during the build (not shipped)

Playwright (Apache-2.0) for screenshots and tests, Lighthouse (Apache-2.0) for audits,
sharp (Apache-2.0) for image processing, rembg (MIT) for background removal.
