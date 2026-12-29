# Direction — "From noise to signal"

## The idea in one paragraph
Mohammed Shahab turns messy data into things that work. The site makes that literal: a single
particle system starts as noise, assembles into his portrait, sorts itself into the four kinds of
work he does, steps back while each project tells its own story, lines up along his timeline and
finally collapses into one bright point next to the invitation to email him. Every scene is one
step from raw data toward meaning. The visitor's scroll is the algorithm.

**Audience:** recruiters and engineering leads hiring interns and junior data, AI or backend
developers. **Job of the page:** in 10 seconds they know who he is and what he builds; within a
minute they have tried a live project; then they email him.

## Palette
Refined from the portrait: black leather jacket, a garnet knit, warm wood, cold wall light.

| Token | Hex | Role |
|---|---|---|
| `ink` | `#050608` | Page background. True ink, not a grey. |
| `graphite` | `#14171B` | Rules, quiet surfaces, chart grids |
| `bone` | `#E9E6DF` | Primary text and resting particles |
| `fog` | `#8C9197` | Secondary text, axis labels (6.3:1 on ink) |
| `signal` | `#57E6FF` | Electric accent: only for things that *carry signal* — retrieved chunks, cluster cores, the converged point, focus rings, live links |
| `garnet` | `#D9536A` | Warm accent from the jumper: only for *human* moments — teaching, the About scene, the invitation |

Rules: no gradients as decoration; colour is information. A screen has at most one accent
doing work at a time. No purple-blue gradients, no glass cards.

## Type
| Role | Face | Licence | Why |
|---|---|---|---|
| Display | **Anybody** (variable: width 50–150, weight 100–900) | SIL OFL 1.1 | Its width axis lets type itself go from compressed noise to wide, calm signal. The name animates from condensed to wide as the portrait resolves. |
| Text | **Geist** | SIL OFL 1.1 | Neutral, precise, excellent at small sizes. |
| Data | **Geist Mono** | SIL OFL 1.1 | Labels that are actual data: coordinates, scores, dates, file names. Never decorative. |

All three are self-hosted at build time through `next/font/google` (no runtime requests to Google).
Scale (fluid, 1.333 ratio): 14 / 16 / 21 / 28 / 38 / 50 / 67 / 89 / clamp up to 180px for the name.
Body measure ≤ 68ch. Sentence case everywhere; no all-caps labels; no arrow glyphs appended to
links; no "A · B · C" meta strings.

## Layout
12-column grid, 24px gutters, 6vw outer margin (16px minimum on phones). Content is left-aligned
on a strong left edge; the portrait and visuals take the right side. Generous space: a scene is at
least one viewport tall.

```
NOISE (desktop)                          NOISE (phone)
+--------------------------------------+ +----------------+
| logo                       ⌘K  meter | | logo      menu |
|                                      | |  [portrait,    |
|  Mohammed                [portrait   | |   particles]   |
|  Shahab                   particles  | |                |
|  one-line pitch           assemble]  | | Mohammed       |
|  [Try a live project] [Email]        | | Shahab         |
|                                      | | pitch          |
|  BS Data Science · PUCIT  scroll     | | [Try] [Email]  |
+--------------------------------------+ +----------------+
```

## Finish
- Film grain: a CSS SVG-noise overlay at 6% opacity over everything (works without WebGL).
- Soft light: additive particles, gentle bloom on bright points only, vignette in the canvas.
- Portrait: cut-out on ink, graded cooler in the shadows and warmer in the skin, kept true to
  life (no face, body, age, skin tone or expression changes). Three treatments: particle portrait
  (NOISE), full-bleed cut-out cross-fade (NOISE), tight halftone crop (ABOUT).

## Motion rules
1. Every animation guides, explains or connects. If it does none of those, delete it.
2. A dramatic scene is always followed by a calm one: NOISE → calm intro text, PATTERN → calm
   work list, each work scene → a still pause, JOURNEY → calm ABOUT.
3. Never block scrolling, never gate content behind a loader. Text is readable in the first paint.
4. All text is real HTML. The canvas only ever decorates or illustrates.
5. Scroll-linked motion is scrubbed (it follows the finger); time-based motion is ≤ 900 ms.
   Eases: `power3.out` for entrances, `expo.inOut` for morphs, linear for scrubbed data.
6. Phones: about one third of the particles, no bloom, native scrolling (no Lenis), simpler work
   scenes.
7. `prefers-reduced-motion` or no WebGL: a complete static design — real photo, static diagrams,
   final states of every scene. Nothing missing, only still.
8. Off-screen animation pauses (IntersectionObserver / ScrollTrigger toggles); the canvas
   renders on demand when nothing moves.

## Storyboard
| # | Scene | Particles | Visitor sees | Next scene must be |
|---|---|---|---|---|
| 1 | **NOISE** | 16k points drift in curl noise, repel from the cursor, then fall into the portrait (≈1.6 s). The real photo cross-fades in under them. | Name, one-line pitch, two buttons within the first second. | calm |
| 2 | **PATTERN** | The portrait breaks into four clusters: Data, Machine Learning, AI Apps, Backend. Cluster cores glow in `signal`. | Click a cluster to open the related projects. | calm |
| 3 | **SELECTED WORK** | Particles thin into a sparse star field. Each project gets a full-screen scene with its own idea: RAG (document → chunks → retrieved → answer), QarzWatch (review words sorting into six lanes), ODI (bowling arc becomes a scatter of real data and reveals the leakage), TruckMatch (routes connect loads to trucks on a map of the real city list), SmogCast (haze over a Lahore-inspired skyline clears; marked in progress). | Each scene links to its case study and live demo. | still pause between scenes |
| 4 | **CASE STUDY** pages | Dim field. | Image morphs from the scene into the case-study hero (View Transitions), then problem → data → approach → result → limits → what I learned → code and demo. | — |
| 5 | ~~PLAYGROUND~~ | Removed on 2026-12-29 at the owner’s request. | — | — |
| 6 | **JOURNEY** | Particles align along the time axis. | A drawn line with real events; each opens its details. | calm |
| 7 | **ABOUT** | Particles hold back. | Halftone portrait crop, story, teaching, what he wants to build next. Warm accent. | — |
| 8 | **SIGNAL** | Everything converges into one bright point beside the invitation. | Email, GitHub, LinkedIn. | end |

Extras: page transitions (React View Transitions), magnetic primary buttons, image distortion on
hover (SVG displacement), command menu (Ctrl/⌘+K), animated monogram logo, designed 404 ("signal
lost"), one hidden easter egg, no sound.

## Self-review against the brief (and generic defaults)
- *Near-black with one acid accent* is a generic default. Here the brief asks for ink black and an
  electric accent, so we keep it but make it carry meaning (only signal is cyan) and add the warm
  garnet for human moments, drawn from the photo.
- *Mono for data labels* is a common tell; the brief asks for it, so mono appears only on real data
  (scores, coordinates, file names, dates), never as decoration.
- *Numbered section markers* are dropped: the scenes are not a numbered process. The JOURNEY is a
  real sequence, so it gets dates, not numbers.
- *Rows of identical cards* are avoided: the archive is a dense, searchable table; the selected
  work is five unlike scenes.
