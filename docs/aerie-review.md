# AERIE phase review

The approved homepage hero is pixel-identical to the Phase 0 captures in reduced motion at 1440 × 900 and 390 × 844. Pillow ImageChops found zero differing pixels after each phase. All 24 entries passed `sha256sum -c /tmp/frozen.sha`. The manifest covers the hero JSX and imports, its CSS rules, and the protected routes, components, and scene assets.

## Phase 0 and 0b · Baseline

Captured the hero and the four review pages before editing. Added a repeatable Playwright Chromium benchmark at 1440 × 900 with 4× CDP CPU throttling and 300 px wheel input every 50 ms. Saved the baseline from this checkout in `scripts/scroll-perf-baseline.json`. The local baseline was 8.98 viewports, 48 intervals over 33 ms, 29 over 50 ms, and a worst interval of 566.7 ms. The supplied 21-interval and 200 ms measurements were recorded in a separate environment.

Files — `scripts/scroll-perf.py`, `scripts/scroll-perf-baseline.json`.

## Phase 1 · Scroll smoothness

Removed view-timeline effects on drawings and images. Below-hero headings and cards use one shared IntersectionObserver for an opacity and translation reveal. The content is visible without JavaScript and in reduced motion. Homepage body sections use offscreen rendering containment. A body-only compositing layer on the first mobile section preserved the existing hero’s antialiasing. Gallery, timeline and menu image keyframes use opacity. Verified the process and standard contact form anchors.

Files — `app/(studio)/page.tsx`, `app/(studio)/studio.css`, `components/studio/Editorial.tsx`, `components/studio/Reveal.tsx`, `scripts/scroll-perf-phase1.json`.

## Phase 2 · Image system

Centralized editable image data, focal points, source IDs, and width limits in the photo manifest. The graded courtyard and terrace files keep the original dimensions and weigh 215 KB and 203 KB respectively. The projects index uses seven different photographic covers alongside the Aether House model. Services uses three photos and process uses two. The journal uses a different photo for each of its six entries. Editable case studies have three different photos each. The shared footer uses route-specific typography, and menu previews use existing line drawings on editable routes. Contact keeps its footer CTA hidden.

Files — `app/(studio)/{contact,journal,journal/[slug],projects/[slug],services,studio}/page.tsx`, `app/(studio)/{page.tsx,interiors.css,studio.css}`, `app/layout.tsx`, `components/studio/{ConsultationForm,Editorial,FooterCallout,MaterialLab,Nav,ProcessTimeline,ProjectFilter,ProjectStory,ProjectViews,Shell}.tsx`, `lib/{collection,content,exhibition,photos}.ts`, `package.json`, `public/editorial/{courtyard-warm,landscape-warm}.webp`, `scripts/check-images.mjs`.

### Measured image widths and sizes

Widths are CSS pixels at browser widths of **1440, 1024, 768, and 390 px**, in that order. Shared lazy images use `auto` so supporting browsers select a candidate from the measured rendered width. The expressions after `auto` are fallbacks. The approved hero keeps its original preload and sizing.

| Slot | Widths before → final | `sizes` before | `sizes` final |
| --- | --- | --- | --- |
| Home flagship | 729, 519, 389, 346 → 826, 587, 440, 346 | `(max-width: 680px) 100vw, 50vw` | `auto, (max-width: 680px) calc(100vw - 44px), 64vw` |
| Home journal lead | 618, 440, 330, 346 → 785, 558, 419, 346 | `(max-width: 680px) 100vw, 50vw` | `auto, (max-width: 680px) calc(100vw - 44px), 54vw` |
| Home travertine | 192, 131, 98, 94 → 193, 135, 100, 108 | `25vw` | `auto, (max-width: 680px) 27vw, 13vw` |
| Projects feature | 695, 494, 371, 346 → 457, 325, 371, 346 | `(max-width: 680px) 100vw, 45vw` | `auto, (max-width: 680px) calc(100vw - 44px), 49vw` |
| Projects Monolith card | 403, 287, 333, 346 → 403, 287, 333, 346 | `(max-width: 540px) 100vw, (max-width: 940px) 50vw, 30vw` | `auto, (max-width: 540px) calc(100vw - 44px), (max-width: 940px) 44vw, 29vw` |
| The Still House cover | 990, 704, 505, 346 → 1000, 913, 685, 346 | `(max-width: 900px) 100vw, 84vw` | `auto, (max-width: 1100px) 89vw, 1000px` |

## Phase 3 · Homepage body

Condensed the home body to a studio statement with data-backed facts, one flagship and two supporting project cards, three service cards, a combined section drawing and material band, seven linked process stages, and a three-story journal. The page measures 4,982 px at 1440 × 900 and 5,211 px at 390 × 844, or 5.54 and 6.17 viewports. All visible homepage navigation and controls measured at least 44 × 44 CSS px at 390 px.

Files — `app/(studio)/page.tsx`, `app/(studio)/studio.css`, `lib/content.ts`.

## Phase 4 · Interior pages

The projects grid places the double-width Aether House entry beside a single card with two rows of three below. Editable case studies combine an opening brief and cover, two alternating narrative views, fullscreen controls and captions, linked materials, related studies, and an inquiry. Services uses named jump links and a tighter window crop for commercial architecture. The material preview fills its panel and links to projects using the active sample. Studio has three numbered working principles. Article copy aligns with the cover edge and ends with a next-article link.

Files — `app/(studio)/{interiors.css,studio.css,journal/[slug]/page.tsx,materials/page.tsx,services/page.tsx,studio/page.tsx}`, `components/studio/{MaterialLab,ProjectFilter,ProjectStory,ProjectViews,ReadingProgress}.tsx`, `lib/{collection,content,photos}.ts`, `public/editorial/crops/commercial-window.webp`.

## Phase 5 · Verification

- `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run check:images` passed. The static image check covered 78 slots across 27 editable routes, including registered contact-flow choices.
- Captured 30 UI routes at 1440, 1024, 768, and 390 px, including the branded 404 and protected Aether House pages. Chromium checks reported zero horizontal overflow, intersecting text blocks, unloaded visible images, or console errors. The expected 404 response was excluded from the console-error count.
- Browser interactions verified project filtering, fullscreen gallery navigation and focus return, material deep links and project links, next-article navigation, the process-stage anchor, and the standard-form anchor.
- No same-source editorial photo repeats were found on editable pages. The protected Aether House details gallery displays the current cover again as a thumbnail at all four widths.
- The complete captures and per-image browser measurements are in the ignored `output/playwright/phased-review/` folder. For the homepage full-page captures, Playwright made the offscreen sections visible after scrolling so Chromium rendered them together. The separate hero comparisons used normal page styles.

Files — `docs/aerie-review.md`, `scripts/scroll-perf-final.json`.

### Scroll performance

Each cell is **baseline → Phase 1 → final**. Frame counts refer to recorded requestAnimationFrame intervals in the production build.

| Route | Viewports | Frames | Over 33 ms | Over 50 ms | Worst ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| / | 8.98 → 8.98 → 5.54 | 118 → 99 → 48 | 48 → 64 → 43 | 29 → 35 → 34 | 566.7 → 666.7 → 716.6 |
| /services | 4.02 → 4.02 → 3.64 | 56 → 51 → 51 | 2 → 0 → 0 | 0 → 0 → 0 | 50.0 → 16.8 → 16.8 |
| /process | 3.51 → 3.51 → 3.23 | 46 → 40 → 36 | 2 → 0 → 0 | 1 → 0 → 0 | 133.3 → 16.8 → 16.8 |
| /projects | 2.65 → 2.65 → 2.01 | 27 → 26 → 19 | 3 → 3 → 2 | 0 → 0 → 0 | 50.0 → 50.0 → 33.4 |

The homepage meets both height targets. It exceeds the requested limits of five intervals over 33 ms and zero over 50 ms in the available Chromium environment with the SwiftShader software renderer. A separate final run also missed both limits, recording 41, 29, and a worst interval of 583.3 ms. In a browser-only diagnostic with WebGL disabled, the still-image path recorded 18 over 33 ms and five over 50 ms. Disabling body reveals separately recorded 15 and four. These tests did not isolate a single cause.

### Review captures

Paths are relative to `output/playwright/phased-review/`.

| Route | Desktop before → final | Mobile before → final |
| --- | --- | --- |
| / | `before/home-1440.png` → `after-home-1440.jpg` | `before/home-390.png` → `after-home-390.jpg` |
| /projects | `before/projects-1440.png` → `after-projects-1440.jpg` | `before/projects-390.png` → `after-projects-390.jpg` |
| /services | `before/services-1440.png` → `after-services-1440.jpg` | `before/services-390.png` → `after-services-390.jpg` |
| /projects/the-still-house | `before/still-house-1440.png` → `after-projects--the-still-house-1440.jpg` | `before/still-house-390.png` → `after-projects--the-still-house-390.jpg` |
