// Tiles on the Play page (/play). Images live in public/images/play.
// Pieces without a `col` share the top row at one height, so websites come out a little bigger than
// the rest. `col` puts a piece in one of the five small columns below. List the top row first, then
// column 1 to 5: phones and the viewer use this order. Each column's shapes add up to 2.2 widths
// tall, so the columns end level; pieces on a plain backdrop use `tile` to make up the difference.

export type PlayItem = {
  id: string;
  title: string;
  note: string;
  alt: string;
  col?: 1 | 2 | 3 | 4 | 5;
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
  /** Shape of the tile on the wall, if different from the image ("4 / 3"). */
  tile?: string;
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
    w: 1920,
    h: 1200,
    art: 'ascend',
    live: 'https://mvptwo-roan.vercel.app/',
  },
  {
    id: 'lounge',
    title: 'Laid back',
    note: 'Spot illustration',
    alt: 'Line illustration of a person leaning back on a bench with a laptop on their lap, a plant behind them',
    w: 364,
    h: 241,
    art: 'lounge',
    bg: '#d6d6d6',
    tile: '1 / 1',
  },
  {
    id: 'relay',
    title: 'Relay',
    note: 'Turns vague feedback into a clear design brief',
    alt: 'Relay on a laptop: a page asking “What’s the feedback?”, with a box to paste it into',
    w: 1920,
    h: 1200,
    art: 'relay',
    live: 'https://athxarva.github.io/relay/',
  },
  {
    id: 'finsync',
    title: 'Finsync',
    note: 'A finance app concept from my product design course',
    alt: 'Finsync’s dark dashboard: income and expense totals, a spending chart and a bank card',
    w: 1600,
    h: 1039,
    src: '/images/play/finsync.webp',
    link: { href: '/projects/finsync', label: 'Read the case study' },
  },
  {
    id: 'athgpt',
    title: 'AthGPT',
    note: 'Prewritten answers about me, on the Work page',
    alt: 'AthGPT, a small set of prewritten answers: the question “How do you work with engineers?” is picked and its answer types itself out',
    col: 1,
    w: 1000,
    h: 962,
    art: 'gpt',
    link: { href: '/#gpt-title', label: 'Try it on the Work page' },
  },
  {
    id: 'drop',
    title: 'Drop',
    note: 'Mascot',
    alt: 'A smiling water drop holding up a green tick',
    col: 1,
    w: 372,
    h: 268,
    art: 'drop',
    tile: '100 / 123.8',
  },
  {
    id: 'goku',
    title: 'Goku, stunned',
    note: 'Digital fan art',
    alt: 'Drawing of Goku up close, eyes wide and teeth clenched in shock',
    col: 2,
    w: 760,
    h: 1212,
    art: 'goku',
  },
  {
    id: 'card',
    title: 'Bank card',
    note: 'Card design',
    alt: 'A black bank card with a deep blue glow, made out to Peter Parker',
    col: 2,
    w: 652,
    h: 443,
    art: 'card',
    bg: '#cfd6e4',
    tile: '100 / 60.5',
  },
  {
    id: 'sketchbook',
    title: 'Sketchbook page',
    note: 'Markers on paper',
    alt: 'Marker drawing of a boy in a blue shirt with a nail-studded bat over his shoulder, under a red masked toy head',
    col: 3,
    w: 1000,
    h: 1333,
    src: '/images/play/marker.webp',
    still: '/images/play/marker-still.webp',
  },
  {
    id: 'finance',
    title: 'Pitch',
    note: 'Spot illustration',
    alt: 'Illustration of a man in a black suit holding up a pen and a page of notes, with a chart and coins around him',
    col: 3,
    w: 524,
    h: 369,
    art: 'fin',
    bg: '#e9e6f2',
    tile: '100 / 86.7',
  },
  {
    id: 'question',
    title: 'Looking for answers',
    note: 'Spot illustration',
    alt: 'Illustration of a magnifying glass finding a question mark on a page, with study icons floating around it',
    col: 4,
    w: 478,
    h: 438,
    art: 'ask',
    bg: '#f6f3ee',
    tile: '100 / 120.4',
  },
  {
    id: 'compass',
    title: 'Compass',
    note: 'Animated loading illustration',
    alt: 'A blue compass on a golden island while white dots drift over a dark contour map',
    col: 4,
    w: 1000,
    h: 996,
    src: '/images/play/compass.webp',
    still: '/images/play/compass-still.webp',
  },
  {
    id: 'analyst',
    title: 'Good numbers',
    note: 'Spot illustration',
    alt: 'Illustration of a bearded man in a black suit holding up a chart on a blue tablet',
    col: 5,
    w: 1120,
    h: 808,
    art: 'ana',
  },
  {
    id: 'sorting',
    title: 'Sorting it out',
    note: 'Spot illustration',
    alt: 'Illustration of a woman in a mustard jumper slotting a card into a list',
    col: 5,
    w: 1098,
    h: 1486,
    art: 'sort',
    bg: '#f3e3c3',
    tile: '100 / 147.9',
  },
];
