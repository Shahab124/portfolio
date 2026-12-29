# Research — eight portfolios

Visited 2026-12-26 in Chrome at about 1300×670, then captured with Playwright at 1440×900 and in
iPhone 13 emulation. Screenshots are in `design/research/` (`<site>-desktop.jpg`,
`<site>-mobile.jpg`, plus `bruno-desktop-scene.jpg` and `henry-desktop-scene.jpg` taken inside
the 3D scenes).

Candidates came from the Awwwards portfolio winners and nominees lists. Two sites were skipped:
**valentin-mor.com** (its loader never finished in either browser) and **surya-aditya.com**
(the page stopped responding to the browser extension).

**Method and its limits.** For each site I watched the opening, scrolled (wheel and PageDown)
and took screenshots. I did not open individual case studies, so page-to-page transitions are
marked *not observed*. Mobile notes come from a single emulated screenshot, not a real phone.

---

## 1. Bruno Simon — bruno-simon.com
- **Opening:** a glowing ring on a dark ground plane covered in small crosses while it loads.
  After a click, an isometric 3D world appears: a small car, the name as large 3D letters, crates,
  lamps, a "Server connected" notice.
- **Typography:** the name is an object in the world; very little interface text.
- **Palette:** warm orange ground, pink trees, lilac letters.
- **Scroll / input:** arrow keys drove the car; I did not test scrolling.
- **Transitions:** not observed.
- **Pacing:** the visitor sets it.
- **Mobile (emulated):** the loading ring on a blue-violet grid.
- **Idea worth learning:** the loading state is already part of the scene.

## 2. Dennis Snellenberg — dennissnellenberg.com
- **Opening:** a cut-out portrait on flat grey; the name runs as a large marquee across the
  body; a "Located in the Netherlands" pill with a globe; "Freelance Designer & Developer".
- **Typography:** one grotesk at two sizes: huge marquee, small labels.
- **Palette:** grey, white, the dark jumper in the photo.
- **Scroll:** the portrait moves up, the marquee keeps running, a round menu button appears
  top right, then a white section begins.
- **Transitions:** not observed.
- **Mobile (emulated):** portrait stays dominant, marquee crops at the edge, "Menu" text.
- **Idea worth learning:** the person and the type share the frame; the name passes over the
  portrait instead of sitting in a separate header.

## 3. Robin Noguier — robin-noguier.com
- **Opening:** one project per screen: a large serif title ("Fun"), one line of description,
  "Open case study", two skewed image planes, a vertical dot index, a small looping video
  thumbnail bottom left.
- **Typography:** heavy display serif with a geometric sans.
- **Palette:** the whole page is tinted steel blue for this project.
- **Scroll:** PageDown and the wheel did not change the project within two seconds; navigation
  appears to be the dot index.
- **Transitions:** not observed.
- **Mobile (emulated):** image on top, title and text below, dot index across the top.
- **Idea worth learning:** one project per screen, each with its own colour world.

## 4. Henry Heffernan — henryheffernan.com
- **Opening:** a monospace "Click start to begin" box, then an isometric desk with a beige
  computer, chair and plant, and "Click anywhere to begin".
- **Typography:** monospace, period style.
- **Palette:** soft studio grey, beige, one green plant.
- **Scroll:** none; click driven.
- **Transitions:** not observed beyond the intro.
- **Mobile (emulated):** an all-black screen.
- **Idea worth learning:** an interface that belongs to its world, and the counter-lesson that
  a WebGL piece needs a complete fallback.

## 5. Lynn Fisher — lynnandtonic.com
- **Opening:** a title page: ornate display name, "Designer for the Web", a dotted-leader table
  of contents numbered I–VI, "v.XIX".
- **Typography:** a characterful display face; the contents list is the navigation.
- **Palette:** in Chrome, vermilion on textured black; in the Playwright capture, black on paper
  beige (probably a light/dark theme difference; not verified).
- **Scroll:** native; the page is short.
- **Transitions:** not observed.
- **Mobile (emulated):** same structure, fits well.
- **Idea worth learning:** personality without any loading delay; everything is real text.

## 6. Craig Jamieson — craigjamieson.com
- **Opening:** a nearly empty black page: "CR—G" logotype, nav, social icons in the footer.
- **Scroll:** a calendar grid of months appears (September to December 2026), with some days
  highlighted, over a faint globe image; an "Info / Latest" switch.
- **Typography:** bold grotesk logotype, small UI text.
- **Palette:** black and greys; highlighted days are the only contrast.
- **Transitions:** not observed.
- **Mobile (emulated):** dark page, calendar icon, nav along the bottom.
- **Idea worth learning:** activity shown as data on a time grid rather than as a list.

## 7. André Ebel — andreebel.de
- **Opening:** off-white page under a wave of dots, a few of them orange; a giant black grotesk
  headline; monospace body copy; a "Projekt anfragen" button; a note saying the site sets no
  cookies.
- **Scroll:** a project mock-up slides in on a dark red panel; the nav turns into a pill.
- **Typography:** wide grotesk display with monospace text.
- **Palette:** paper white, ink black, one orange used only in the dot field and buttons.
- **Transitions:** not observed.
- **Mobile (emulated):** the dot wave stays and the headline wraps cleanly.
- **Idea worth learning:** in a dot field, colour can mark meaning: most dots neutral, a few
  in the accent.

## 8. Aristide Benoist — aristidebenoist.com
- **Opening:** dark page, condensed logotype, a horizontal strip of thin monochrome image
  slices, a row of tick marks at the top; small corner text ("Independent developer, available
  Dec. 2026", email and social links).
- **Scroll:** PageDown did not move the strip in my test.
- **Typography:** compressed display caps, tiny corner metadata.
- **Palette:** charcoal, bone, monochrome photos.
- **Transitions:** not observed.
- **Mobile (emulated):** giant condensed type and a note to visit on desktop for the full
  portfolio.
- **Idea worth learning:** a measuring scale (the tick row) used as texture and as a position
  indicator.

---

## Synthesis

| Idea | From | Becomes |
|---|---|---|
| Loading state is part of the scene | Bruno Simon | NOISE: particles drift while assets load, then assemble |
| Person and type share the frame | Snellenberg | The name passes behind and over the cut-out portrait |
| One project per screen, own colour world | Noguier | SELECTED WORK full-screen scenes |
| A WebGL piece needs a full fallback | Heffernan (by its absence) | Complete static version for reduced motion / no WebGL |
| Real text, no waiting | Lynn Fisher | All copy in the DOM; content readable before any animation |
| Activity as data | Jamieson | JOURNEY as a time axis of real events |
| Accent colour marks meaning in a dot field | Ebel | The electric accent is used only for "signal" particles |
| A scale as position indicator | Benoist | A signal-to-noise meter as scroll progress |

Avoided: click-to-enter gates (Bruno Simon, Heffernan), navigation that ignores the scroll wheel
(Noguier, Benoist in my test), and long preloaders (Valentin Mor). The brief says never make
visitors wait.
