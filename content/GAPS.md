# Gaps, conflicts and things only you can fix

Everything here was left out of the site (or shown with a caveat) because the evidence was missing
or contradictory. Fix the fact, then edit `content/profile.json`.

## Fix soon (they affect what visitors can try)
1. **RAG chatbot and TripMate demos fail at the answer step.** Tested 2026-12-29: both Spaces load,
   the RAG Space indexes the PDF and retrieves the right page, but every reply returns
   `Error 404 from GROQ: The model llama-3.3-70b-versatile does not exist or you do not have access to it`.
   Fix: Hugging Face → each Space → Settings → Secrets: check `GROQ_API_KEY` is valid, and set
   `GROQ_MODEL` (RAG Space reads it) to a model your key can use; TripMate hard-codes
   `llama3-8b-8192` in the repo, so the deployed copy needs the model name updated. Until then the
   site sends "Try a live project" to QarzWatch and labels the two chat demos honestly.
2. **SmogCast has no files.** Nothing in the allowed folders, GitHub or Hugging Face. The site shows
   it as "in progress, team ML course project" with no metrics. Add a repo, notebook or dataset
   link and its status to `profile.json → projects → smogcast`.
3. **No resume found** in the allowed folders, so there is no download button. Put a PDF at
   `site/public/Mohammed-Shahab-Resume.pdf` (without phone number or address) and set
   `resume` in `content/site.ts`.

4. **Site address is a placeholder.** `site.url` in `content/site.ts` is
   `https://mohammed-shahab.vercel.app` (not deployed). Canonical links, the sitemap, the social
   image URL and the structured data use it. Replace it with the real address after deploying.

## Conflicts (the site uses the bold choice)
| Topic | Source A | Source B | Used |
|---|---|---|---|
| Name | GitHub README & certificates: "Muhammad Shahab" | LinkedIn: "Shahab Kazmi" | **"Mohammed Shahab"** (your instruction) |
| RAG retrieval | GitHub/local code: MiniLM sentence embeddings + gTTS voice | Live Space (newer commits, 2025-12-24): TF-IDF retrieval, no TTS | **Both, stated separately**: live demo = TF-IDF; repo = MiniLM |
| Teaching | Brief: PF (Nov 2025–Mar 2026), OOP (from Mar 2026) | LinkedIn post ~Sep 2026: "started as a Teaching Assistant for Data Structures & Algorithms" | **All three listed**; DSA date is approximate. Confirm whether OOP is still ongoing. |
| COSMOCON'25 | Brief: "technical conference, team member" | LinkedIn: participated with two teammates, certificate of participation, 19 Dec 2025 | **"Participant, team of three"** |
| FlyRank | Brief: "Backend AI Engineer intern" | Not on LinkedIn; repos say "FlyRank Internship, Backend Track", Aug 2026 | **Brief title, Aug 2026 start, no end date** |

## Missing facts
- **FlyRank internship end date** and whether it is finished.
- **Oasis Infobyte** exact dates (used Jul–Aug 2026 from posts and repo dates).
- **QarzWatch team**: PLAN.md mentions "the team"; team size and your role are not written down.
  The site says "team university project". Also: the QarzWatch code is local only; a public repo
  would make the case study stronger.
- **Chicken Market Warning**: now a case study with its live Space
  (`Syedshahabalii/chicken-market-warning`) and the README's walk-forward results. The README calls it an
  ML semester project; the team size and your role are not written down, so it is shown as a group
  university project.
- **Certificate dates**: Claude Code 101 and AI Fluency have no date on the PDF; Cisco and Java/C++
  dates are approximate (from LinkedIn post ages). No certificate files exist locally for Cisco or
  Java/C++ (only the posts).
- **Lead-automation (n8n + Gemini)**: known only from a LinkedIn post; no repo, video file or demo
  link. Shown in the archive without a link.
- **bhk-traffic-control**: shown neutrally as a website build. Confirm whether it was client work
  and whether you want it public.
- **LinkedIn sections are empty**: Experience, Licenses & certifications and Projects have no
  entries. Headline is just "Student at University of the Punjab". Worth filling in, using this
  site's wording.
- **Codeforces handle/rating** not found (repo `CODEFORCES-` is empty). Push the local solutions
  and add your handle if you want it shown.
- **Photos**: only one real photo was provided. Your LinkedIn profile picture is a formal suit
  headshot, but it looks heavily retouched or AI-generated and saving it would have required a
  download, so it was not used. If it is a real photo of you, drop it in `Portfolio/content/` and
  it can be added to the About scene.
- **Portrait treatment**: the site uses your real photo with a studio-style retouch (background
  removed, backdrop, exposure, sharpening). An AI-edited "suit" version was tried on 2026-12-29 and
  rejected by you, so it is not used anywhere. If you get a real professional headshot taken, put it in
  `Portfolio/content/` and rerun `scripts/cutout.py` and `scripts/build-assets.mjs`.
- **TruckMatch** is labelled "vibe-coded" (built mainly through AI-assisted coding), as you asked.
- **Playground removed**: the k-means playground was removed at your request.

## Checked and deliberately not published
Phone number, home address, certificate ID numbers, follower counts, other people's names
(teammates, TAs, instructors), private datasets (QarzWatch reviews, chicken-market raw data), any
`.env` file.
