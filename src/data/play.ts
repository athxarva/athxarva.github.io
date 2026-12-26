// Tiles on the Play page (/play). Images live in public/images/play.
// The wall is one bento: a grid of small squares, 16 across (12 on tablets). `at` places a piece
// on it (`mid` on tablets), and the pieces must tile the grid with no holes. List them roughly top to bottom: phones, the viewer and
// the Tab key use this order.
import { site } from './site';

export type PlayItem = {
  id: string;
  title: string;
  note: string;
  alt: string;
  /** Place on the wall, in squares: column, row, width, height. */
  at: [number, number, number, number];
  /** The same on tablets. */
  mid: [number, number, number, number];
  /** Shape on phones, where tiles sit two across. */
  phone: string;
  /** Phones: take the full width. */
  wide?: boolean;
  /** Pixel size of the image; sets the shape it opens at. */
  w: number;
  h: number;
  /** The image. Not needed with `art`. */
  src?: string;
  /** A moving piece drawn by components/PlayArt.astro. */
  art?: 'ascend' | 'relay' | 'lounge' | 'gpt' | 'goku' | 'ana' | 'fin' | 'ask' | 'drop' | 'card' | 'sort';
  /** For animated images: the still shown to people who prefer reduced motion. */
  still?: string;
  /** Backdrop for transparent art. Adds a margin around it. */
  bg?: string;
  /** Live project: playable inside the viewer, with a link out. */
  live?: string;
  /** Somewhere else on this site to see it. */
  link?: { href: string; label: string };
};

export const play: PlayItem[] = [
  {
    id: 'ascend',
    title: 'Ascend',
    note: 'A planner that finds room for your goals in the week you already have',
    alt: 'Ascend on a laptop: the landing page, “Turn someday into every day.”, above a desk calendar drawn in characters',
    at: [1, 1, 8, 5],
    mid: [1, 1, 8, 5],
    phone: '8 / 5',
    wide: true,
    w: 1920,
    h: 1200,
    art: 'ascend',
    live: 'https://mvptwo-roan.vercel.app/',
  },
  {
    id: 'ares',
    title: 'Ares',
    note: 'I hated the Google Fitbit Air app, so I made my own and connected it to the Air',
    alt: 'Ares on a phone: a dark home screen with “Good evening. Stronger while weight comes down.”, 940 calories left today in dotted numbers, and an orange protein bar',
    at: [9, 1, 8, 6],
    mid: [1, 6, 7, 5],
    phone: '4 / 3',
    wide: true,
    w: 1800,
    h: 1350,
    src: '/images/play/ares.webp',
  },
  {
    id: 'relay',
    title: 'Relay',
    note: 'Turns vague feedback into a clear design brief',
    alt: 'Relay on a laptop: a page asking “What’s the feedback?”, with a box to paste it into',
    at: [1, 6, 8, 5],
    mid: [5, 11, 8, 5],
    phone: '8 / 5',
    wide: true,
    w: 1920,
    h: 1200,
    art: 'relay',
    live: 'https://athxarva.github.io/relay/',
  },
  {
    id: 'card',
    title: 'Bank card',
    note: 'Card design',
    alt: 'A black bank card with a deep blue glow, made out to Peter Parker',
    at: [5, 11, 4, 3],
    mid: [1, 15, 4, 3],
    phone: '1 / 1',
    w: 652,
    h: 443,
    art: 'card',
    bg: '#cfd6e4',
  },
  {
    id: 'sorting',
    title: 'Sorting it out',
    note: 'Spot illustration',
    alt: 'Illustration of a woman in a mustard jumper slotting a card into a list',
    at: [5, 14, 4, 5],
    mid: [9, 1, 4, 5],
    phone: '1 / 1',
    w: 1098,
    h: 1486,
    art: 'sort',
    bg: '#f3e3c3',
  },
  {
    id: 'taste',
    title: 'Taste notes',
    note: 'What I keep choosing, taken from feedback and final designs',
    alt: 'A dark notes page titled “Taste notes” under a painting of sailboats, with links to notes on typography, spacing and alignment, color, and cards and surfaces',
    at: [9, 7, 5, 5],
    mid: [8, 6, 5, 5],
    phone: '1346 / 1212',
    wide: true,
    w: 1346,
    h: 1212,
    src: '/images/play/taste-notes.webp',
  },
  {
    id: 'goku',
    title: 'Goku, stunned',
    note: 'Digital fan art',
    alt: 'Drawing of Goku up close, eyes wide and teeth clenched in shock',
    at: [14, 7, 3, 5],
    mid: [1, 21, 3, 4],
    phone: '1 / 1',
    w: 760,
    h: 1212,
    art: 'goku',
  },
  {
    id: 'lounge',
    title: 'Laid back',
    note: 'Spot illustration',
    alt: 'Line illustration of a person leaning back on a bench with a laptop on their lap, a plant behind them',
    at: [13, 12, 4, 3],
    mid: [7, 21, 6, 4],
    phone: '1 / 1',
    w: 364,
    h: 241,
    art: 'lounge',
    bg: '#d6d6d6',
  },
  {
    id: 'athgpt',
    title: 'AthGPT',
    note: site.askUrl ? 'Ask about my work, on the Work page' : 'Prewritten answers about me, on the Work page',
    alt: 'AthGPT, a chat that answers with things I wrote: the question “How do you work with engineers?” is picked and its answer types itself out',
    at: [1, 11, 4, 4],
    mid: [1, 11, 4, 4],
    phone: '1 / 1',
    wide: true,
    w: 1000,
    h: 962,
    art: 'gpt',
    link: { href: '/#gpt-title', label: 'Try it on the Work page' },
  },
  {
    id: 'compass',
    title: 'Compass',
    note: 'Animated loading illustration',
    alt: 'A blue compass on a golden island while white dots drift over a dark contour map',
    at: [1, 15, 4, 4],
    mid: [5, 16, 4, 5],
    phone: '1 / 1',
    w: 1000,
    h: 996,
    src: '/images/play/compass.webp',
    still: '/images/play/compass-still.webp',
  },
  {
    id: 'drop',
    title: 'Drop',
    note: 'Mascot',
    alt: 'A smiling water drop holding up a green tick',
    at: [9, 12, 4, 4],
    mid: [9, 16, 4, 5],
    phone: '1 / 1',
    w: 372,
    h: 268,
    art: 'drop',
  },
  {
    id: 'finance',
    title: 'Pitch',
    note: 'Spot illustration',
    alt: 'Illustration of a man in a black suit holding up a pen and a page of notes, with a chart and coins around him',
    at: [9, 16, 4, 3],
    mid: [1, 18, 4, 3],
    phone: '1 / 1',
    w: 524,
    h: 369,
    art: 'fin',
    bg: '#e9e6f2',
  },
  {
    id: 'sketchbook',
    title: 'Sketchbook page',
    note: 'Markers on paper',
    alt: 'Marker drawing of a boy in a blue shirt with a nail-studded bat over his shoulder, under a red masked toy head',
    at: [13, 15, 4, 4],
    mid: [4, 21, 3, 4],
    phone: '1 / 1',
    w: 1000,
    h: 1333,
    src: '/images/play/marker.webp',
    still: '/images/play/marker-still.webp',
  },
];
