# F1 journey track — About page

## Why
The About page is all personality (stickers) and no career story. Recruiters and HR want to see
the path: CS → design → where Atharva has worked → what he wants next. This section tells that
story in one scroll, in a way that is clearly his (F1).

Inspiration: the journey section on jameschugh.com (overview map → camera follows a route to each
stop → a card per stop). We take the idea, not the look: no city map, compass or heart-shaped roads.

## Goals
- A top-down, stylized F1 circuit (not a real track, no F1 logos or trademarks) with six stops.
- Scrolling drives a car along the track. The camera zooms in on each pit stop and its card opens;
  at the finish it pulls back out to the whole circuit.
- Each card is quick to read: facts, a quirky headline, one result.

## Non-goals
- No photos or story paragraphs on cards (decided).
- No new dependencies.
- No change to the home page; the hero already has an F1 widget.

## Anti-goals
- Scroll-jacking that traps people: the pinned stretch must stay short and skippable.
- Anything that breaks keyboard, screen reader or reduced-motion use.

## Placement
`/about`, below the Sketchbook section, above the footer.

## Card content
```
[initials badge] Company · Role                 PIT 0n
Dates · Place
<quirky line, bold headline>
One result
(link to case study where one exists)
```

Stops (facts from src/data/about-me.md, the résumé source of truth):

| # | Stop | Dates · place | Result | Case study |
|---|------|---------------|--------|------------|
| 1 | MIT World Peace University · B.Tech, Computer Science | – Jun 2023 · Pune | CGPA 9.5 | — |
| 2 | eBizzbuddy Infotech · UI/UX Designer | May 2022 – Jul 2023 · Pune | 10+ web and mobile apps, 29% more engagement | — |
| 3 | Arizona State University · MS in HCI + UX & Content Designer | Jan 2024 – May 2025 · Arizona | Water chatbot from prototype to public launch, ~50,000 users | /projects/azwaterchatbot |
| 4 | AiBi · Product Design Intern | Nov 2025 – May 2026 · California | 20+ manual audit workflows → AI dashboards, 22% faster | /projects/aibi |
| 5 | Sorcea Labs · UX Design Intern | May – Aug 2026 · New York | Shipped the skin scanner app, 3,000+ monthly users | /projects/sorcea |
| 6 | Finish line · Next: your team | Pune, India | Open to product design roles in India | Résumé button |

Quirky lines: Atharva supplies them. Until then each card shows a clearly marked placeholder
(`TODO: quirky line`) kept in one data file; a stop with no line ships without a headline rather
than an invented one. Start years of the B.Tech and remote/on-site for AiBi and Sorcea to confirm.

## Approaches
- **A. Hand-built SVG + pinned scroll section — chosen.** Sticky section; scroll progress maps to a
  length along an SVG path (`getPointAtLength`) for the car; the camera is a transform/viewBox
  tween between per-stop framings; cards switch at stop thresholds. No dependency, matches the
  site's hand-written motion and works with Lenis. ~250 lines.
- B. GSAP ScrollTrigger + MotionPath. Less custom code, but a ~60 KB dependency on a site with
  none, plus Lenis integration, for one section.
- C. CSS scroll-driven animations + `offset-path`. Lightest, but per-stop camera framing and card
  switching are awkward, and support is only in the newest Safari.

## Behaviour
- Overview first: full circuit with six numbered pit markers, a heading and one line of intro.
- Pinned stretch ≈ one viewport of scroll per stop. Between stops the car drives and the camera
  follows; at each stop the car pauses (a flat zone in the scroll mapping) and the card is shown.
- Previous / next stop buttons and a "Skip the track" link; buttons scroll to the stop's position.
- Keyboard: buttons are focusable; the current card is announced via `aria-live="polite"`.
- Theme: uses the site's CSS variables, works in light and dark.
- `prefers-reduced-motion` and narrow screens (< 768px): no pinning; a static circuit with all
  markers, then the six cards stacked as a list.

## Files (builder's call within this)
- `src/data/journey.ts` — stops, results, quirky lines.
- `src/components/Journey.astro` — markup, styles, script.
- `src/pages/about.astro` — render it under the Sketchbook.

## Left to the builder
Exact track shape, camera framings, car drawing, timing and easing, card styling within the site's
existing type and colour tokens.
