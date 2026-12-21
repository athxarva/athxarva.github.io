# Images to drop in

Any file missing from this list shows as a striped placeholder with its filename,
so you can see exactly where each one goes. Paths are relative to `public/`.

## Shared
| File | Where | Size on the live site |
|---|---|---|
| `images/avatar.png` | Top-left badge | 34×34 (use 68×68 for retina) |
| `images/footer-landscape.png` | Footer background (fades in from the top) | full width |
| `images/footer-illustration.png` | Footer, bottom-right person making a heart | ~220×220 |
| `images/featured-on.png` | "Featured on Wall of Portfolios" badge | 74×40 |

## Home
| File | Where |
|---|---|
| `images/hero-clouds.png` | Sky behind the hero headline (fades to the page grey) |
| `images/hero-illustration.png` | Person on the bench between "what" and "matters" (~290×220, transparent PNG) |
| `images/tools/tool-1.png` … `tool-8.png` | Tool icons in the hero marquee (40×40). Change the list in `src/data/site.ts` |
| `images/projects/sorcea.png`, `aibi.png`, `careercatalyst.png`, `azwater.png` | Featured Work cards (device mockup on a transparent PNG; the coloured background is CSS — edit `coverBg` in `src/data/site.ts`) |
| `images/projects/finsync.png`, `ama.png`, `tesla.png` | Other works cards (419×350, cropped to fill) |
| `images/brands/asu.png`, `brand-2.png`, `uber.png`, `ama.png`, `tedx.png` | "Also worked with" logos |

## Fonts
Put `RoxboroughCF-RegularItalic.woff2` in `public/fonts/`. Until it's there, the italic
words fall back to Instrument Serif. Inter, Inter Tight and Manrope load from Google Fonts.

## Tesla case study (`images/tesla/`)
| File | Where |
|---|---|
| `hero.png` | Full-bleed hero (laptop showing Model S), ~1440×822 |
| `minimalism-1.png`, `minimalism-2.png` | "Minimalism and aesthetics" card (203×208, 380×135) |
| `visibility-1.png`, `visibility-2.png` | "Visibility of system status" card (381×256, 385×198) |
| `recognition.png` | "Recognition rather than recall" card (334×233) |
| `wcag-audit.png` | Accessibility audit table (1008×350) |
| `insight-preference.png`, `insight-parameters.png`, `insight-experience.png`, `insight-ev.png` | Survey charts |
| `persona-buyer.png`, `persona-owner.png`, `persona-enthusiast.png` | Persona carousel (800×600) |
| `avatar-1.png` … `avatar-4.png` | Testing-comment avatars (40×40) |
| `lofi-build.png`, `lofi-listing.png`, `lofi-nav.png`, `lofi-menu.png` | Low-fi wireframes (these are live Framer layers on the old site — export them from Figma/Framer as images) |
| `hifi-dashboard.png`, `hifi-order.png` | Hi-fi redesign screens (629 wide; the dashboard one is the tall full-page shot) |

The donut chart and the stat counters are built in code, so no images are needed for them.

## Pulled from the old atharvawagh.com pages
Tesla, Finsync, ASU Navigator and Arizona Water Chatbot images come from the old Framer site, resized
(no upscaling). Anything below is still a placeholder: the old pages didn't have it.

| Page | Still missing |
|---|---|
| `images/tesla/` | `lofi-listing.png`, `lofi-nav.png`, `lofi-menu.png`, `avatar-1.png` … `avatar-4.png` |
| `images/finsync/` | none (the Split tab shows text only until a screen exists) |
| `images/asu/` | none |
| `images/water/` | none |
