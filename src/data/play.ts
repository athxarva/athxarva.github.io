// Tiles on the Play page (/play). Images live in public/images/play.
// The wall is one bento: a grid of small squares, 16 across (12 on tablets). `at` places a piece
// on it (`mid` on tablets), and the pieces must tile the grid with no holes. List them roughly top to bottom: phones, the viewer and
// the Tab key use this order.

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
    id: 'goku',
    title: 'Goku, stunned',
    note: 'Digital fan art',
    alt: 'Drawing of Goku up close, eyes wide and teeth clenched in shock',
    at: [9, 1, 4, 6],
    mid: [9, 1, 4, 6],
    phone: '2 / 3',
    w: 760,
    h: 1212,
    art: 'goku',
  },
  {
    id: 'sketchbook',
    title: 'Sketchbook page',
    note: 'Markers on paper',
    alt: 'Marker drawing of a boy in a blue shirt with a nail-studded bat over his shoulder, under a red masked toy head',
    at: [9, 12, 4, 5],
    mid: [1, 6, 3, 4],
    phone: '2 / 3',
    w: 1000,
    h: 1333,
    src: '/images/play/marker.webp',
    still: '/images/play/marker-still.webp',
  },
  {
    id: 'card',
    title: 'Bank card',
    note: 'Card design',
    alt: 'A black bank card with a deep blue glow, made out to Peter Parker',
    at: [13, 1, 4, 3],
    mid: [1, 14, 4, 3],
    phone: '1 / 1',
    w: 652,
    h: 443,
    art: 'card',
    bg: '#cfd6e4',
  },
  {
    id: 'finance',
    title: 'Pitch',
    note: 'Spot illustration',
    alt: 'Illustration of a man in a black suit holding up a pen and a page of notes, with a chart and coins around him',
    at: [13, 4, 4, 3],
    mid: [5, 19, 4, 3],
    phone: '1 / 1',
    w: 524,
    h: 369,
    art: 'fin',
    bg: '#e9e6f2',
  },
  {
    id: 'athgpt',
    title: 'AthGPT',
    note: 'Prewritten answers about me, on the Work page',
    alt: 'AthGPT, a small set of prewritten answers: the question “How do you work with engineers?” is picked and its answer types itself out',
    at: [1, 6, 4, 4],
    mid: [1, 10, 4, 4],
    phone: '1 / 1',
    wide: true,
    w: 1000,
    h: 962,
    art: 'gpt',
    link: { href: '/#gpt-title', label: 'Try it on the Work page' },
  },
  {
    id: 'analyst',
    title: 'Good numbers',
    note: 'Spot illustration',
    alt: 'Illustration of a bearded man in a black suit holding up a chart on a blue tablet',
    at: [5, 6, 4, 3],
    mid: [9, 7, 4, 3],
    phone: '4 / 3',
    wide: true,
    w: 1120,
    h: 808,
    art: 'ana',
  },
  {
    id: 'relay',
    title: 'Relay',
    note: 'Turns vague feedback into a clear design brief',
    alt: 'Relay on a laptop: a page asking “What’s the feedback?”, with a box to paste it into',
    at: [9, 7, 8, 5],
    mid: [5, 10, 8, 5],
    phone: '8 / 5',
    wide: true,
    w: 1920,
    h: 1200,
    art: 'relay',
    live: 'https://athxarva.github.io/relay/',
  },
  {
    id: 'compass',
    title: 'Compass',
    note: 'Animated loading illustration',
    alt: 'A blue compass on a golden island while white dots drift over a dark contour map',
    at: [5, 9, 4, 4],
    mid: [5, 15, 4, 4],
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
    at: [5, 13, 4, 4],
    mid: [1, 17, 4, 5],
    phone: '1 / 1',
    w: 372,
    h: 268,
    art: 'drop',
  },
  {
    id: 'lounge',
    title: 'Laid back',
    note: 'Spot illustration',
    alt: 'Line illustration of a person leaning back on a bench with a laptop on their lap, a plant behind them',
    at: [1, 10, 4, 4],
    mid: [4, 6, 5, 4],
    phone: '5 / 4',
    wide: true,
    w: 364,
    h: 241,
    art: 'lounge',
    bg: '#d6d6d6',
  },
  {
    id: 'question',
    title: 'Looking for answers',
    note: 'Spot illustration',
    alt: 'Illustration of a magnifying glass finding a question mark on a page, with study icons floating around it',
    at: [1, 14, 4, 3],
    mid: [9, 19, 4, 3],
    phone: '1 / 1',
    w: 478,
    h: 438,
    art: 'ask',
    bg: '#f6f3ee',
  },
  {
    id: 'sorting',
    title: 'Sorting it out',
    note: 'Spot illustration',
    alt: 'Illustration of a woman in a mustard jumper slotting a card into a list',
    at: [13, 12, 4, 5],
    mid: [9, 15, 4, 4],
    phone: '1 / 1',
    w: 1098,
    h: 1486,
    art: 'sort',
    bg: '#f3e3c3',
  },
];
