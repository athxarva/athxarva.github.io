// Tiles on the Play page (/play). Images live in public/images/play.
// They sit in two rows that move sideways as you scroll. The page puts each one in whichever row is shorter, so
// this order runs left to right: it is also the order of the viewer and the Tab key.
import { site } from './site';

export type PlayItem = {
  id: string;
  title: string;
  /** One or two words beside the title, under the tile. */
  kind: string;
  note: string;
  /** The viewer's three questions. Leave one out when there is nothing true to say. */
  why?: string;
  what: string;
  how?: string;
  alt: string;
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
    kind: 'Web app',
    note: 'A planner that finds room for your goals in the week you already have',
    why: 'Goals need time, and most weeks already look full.',
    what: 'Tell it a goal and your weekly routine, and it plans small tasks into the gaps. When the day changes, press ⌘K and say what happened: it shows you a new schedule before saving anything. There’s a focus timer with rain and ocean sounds too.',
    how: 'I designed it in Figma and built it with Codex, in plain HTML, CSS and JavaScript on Vercel. Gemini suggests the tasks, and a scheduler in the app finds the time for them. Your data stays in your browser.',
    alt: 'Ascend on a laptop: the landing page, “Turn someday into every day.”, above a desk calendar drawn in characters',
    w: 1920,
    h: 1200,
    art: 'ascend',
    live: 'https://mvptwo-roan.vercel.app/',
  },
  {
    id: 'ares',
    title: 'Ares',
    kind: 'App',
    note: 'I hated the Google Fitbit Air app, so I made my own and connected it to the Air',
    why: 'I hated the Google Fitbit Air app.',
    what: 'A home screen that starts with what’s left today: calories in big dotted numbers, then protein against its goal.',
    how: 'I designed and built it myself, and connected it to my Fitbit Air.',
    alt: 'Ares on a phone: a dark home screen with “Good evening. Stronger while weight comes down.”, 940 calories left today in dotted numbers, and an orange protein bar',
    w: 1800,
    h: 1350,
    src: '/images/play/ares.webp',
  },
  {
    id: 'relay',
    title: 'Relay',
    kind: 'Web app',
    note: 'Turns vague feedback into a clear design brief',
    why: '“Make it pop” doesn’t tell a designer what to change.',
    what: 'Paste the feedback and attach the design. Relay shows a few layouts, you pick the closer one, and it writes a brief you can edit and share.',
    how: 'I designed it and built it with Codex, in React. Tesseract.js reads the text in your image, and keywords in the feedback decide which layouts come first. It all runs in the browser, with no AI.',
    alt: 'Relay on a laptop: a page asking “What’s the feedback?”, with a box to paste it into',
    w: 1920,
    h: 1200,
    art: 'relay',
    live: 'https://athxarva.github.io/relay/',
  },
  {
    id: 'taste',
    title: 'Taste notes',
    kind: 'Notes',
    note: 'What I keep choosing, taken from feedback and final designs',
    why: 'I wanted the things I keep choosing written down in one place.',
    what: 'Short rules for typography, spacing, color and cards, each with a longer note behind it.',
    how: 'Written in Notion with Claude, from my feedback and the final designs.',
    alt: 'A dark notes page titled “Taste notes” under a painting of sailboats, with links to notes on typography, spacing and alignment, color, and cards and surfaces',
    w: 1346,
    h: 1212,
    src: '/images/play/taste-notes.webp',
  },
  {
    id: 'athgpt',
    title: 'AthGPT',
    kind: 'Chat',
    note: site.askUrl ? 'Ask about my work, on the Work page' : 'Prewritten answers about me, on the Work page',
    why: 'A question is quicker than reading a whole portfolio.',
    what: 'Pick a question or type your own, and it finds the closest answer. If nothing is close, it says so.',
    how: site.askUrl ? 'I designed it and wrote the answers. A small script matches your question to one of them, and an AI fills the gaps.' : 'I designed it and wrote the answers. A small script matches your question to one of them, so no AI is replying.',
    alt: 'AthGPT, a chat that answers with things I wrote: the question “How do you work with engineers?” is picked and its answer types itself out',
    w: 1000,
    h: 962,
    art: 'gpt',
    link: { href: '/#gpt-title', label: 'Try it on the Work page' },
  },
  {
    id: 'goku',
    title: 'Goku, stunned',
    kind: 'Fan art',
    note: 'Digital fan art',
    what: 'Goku, up close, at the worst possible moment.',
    how: 'A digital drawing, cut into layers and moved with CSS.',
    alt: 'Drawing of Goku up close, eyes wide and teeth clenched in shock',
    w: 760,
    h: 1212,
    art: 'goku',
  },
  {
    id: 'card',
    title: 'Bank card',
    kind: 'Card design',
    note: 'Card design',
    what: 'A black bank card with a deep blue glow, made out to Peter Parker.',
    how: 'Rebuilt in SVG and CSS, so the light can move across it.',
    alt: 'A black bank card with a deep blue glow, made out to Peter Parker',
    w: 652,
    h: 443,
    art: 'card',
    bg: '#cfd6e4',
  },
  {
    id: 'compass',
    title: 'Compass',
    kind: 'Animation',
    note: 'Animated loading illustration',
    what: 'A loading screen: the compass sits on its island while dots drift across the map.',
    alt: 'A blue compass on a golden island while white dots drift over a dark contour map',
    w: 1000,
    h: 996,
    src: '/images/play/compass.webp',
    still: '/images/play/compass-still.webp',
  },
  {
    id: 'sorting',
    title: 'Sorting it out',
    kind: 'Illustration',
    note: 'Spot illustration',
    what: 'Someone slotting one more card into a list.',
    how: 'Cut into layers and moved with CSS.',
    alt: 'Illustration of a woman in a mustard jumper slotting a card into a list',
    w: 1098,
    h: 1486,
    art: 'sort',
    bg: '#f3e3c3',
  },
  {
    id: 'drop',
    title: 'Drop',
    kind: 'Mascot',
    note: 'Mascot',
    what: 'A water drop with good news.',
    how: 'Drawn in SVG and moved with CSS.',
    alt: 'A smiling water drop holding up a green tick',
    w: 372,
    h: 268,
    art: 'drop',
  },
  {
    id: 'sketchbook',
    title: 'Sketchbook page',
    kind: 'Markers',
    note: 'Markers on paper',
    what: 'A boy with a nail-studded bat, under a red masked toy head.',
    how: 'Markers on paper, so there’s no undo.',
    alt: 'Marker drawing of a boy in a blue shirt with a nail-studded bat over his shoulder, under a red masked toy head',
    w: 1000,
    h: 1333,
    src: '/images/play/marker.webp',
    still: '/images/play/marker-still.webp',
  },
  {
    id: 'lounge',
    title: 'Laid back',
    kind: 'Illustration',
    note: 'Spot illustration',
    what: 'Someone leaning back on a bench with a laptop.',
    how: 'Line art in SVG, moved with CSS.',
    alt: 'Line illustration of a person leaning back on a bench with a laptop on their lap, a plant behind them',
    w: 364,
    h: 241,
    art: 'lounge',
    bg: '#d6d6d6',
  },
  {
    id: 'finance',
    title: 'Pitch',
    kind: 'Illustration',
    note: 'Spot illustration',
    what: 'A man mid-pitch, with his notes, a chart and some coins.',
    how: 'Cut into layers and moved with CSS.',
    alt: 'Illustration of a man in a black suit holding up a pen and a page of notes, with a chart and coins around him',
    w: 524,
    h: 369,
    art: 'fin',
    bg: '#e9e6f2',
  },
];
