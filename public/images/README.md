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
