// Sketchbook-spread hero: photos taped into an open sketchbook with handwritten notes.
//
// Photos are Unsplash stand-ins (free licence) until you shoot your own things.
// To swap one: save your photo in public/images/sketchbook/ and set `photo` to
// '/images/sketchbook/<file>.jpg'. Any normal photo works; it gets a white print border and tape.
//
// Each page is 600 × 700 design px. x / y are relative to the page.
// note = handwritten caption, placed at nx / ny on the same page. \n = line break.

export type SketchItem = {
  id: string;
  page: 'left' | 'right';
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
  photo: string;
  alt: string;
  note: string;
  nx: number;
  ny: number;
  tape: 'yellow' | 'sage' | 'pink' | 'blue';
};

const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w * 2}&h=${h * 2}&fit=crop&auto=format&q=70`;

export const sketchItems: SketchItem[] = [
  {
    id: 'overshirt', page: 'left', x: 48, y: 86, w: 220, h: 200, r: -3, tape: 'yellow',
    photo: unsplash('1573662073208-1f58a071c756', 220, 200), alt: 'Dark denim overshirt',
    note: 'the overshirt.\nfriends ask what to wear,\nthis is usually it.', nx: 52, ny: 300,
  },
  {
    id: 'sneakers', page: 'left', x: 316, y: 64, w: 236, h: 172, r: 4, tape: 'sage',
    photo: unsplash('1597350584914-55bb62285896', 236, 172), alt: 'White sneakers',
    note: 'white sneakers. picked from\nway too many options\n(coworkers can relate)', nx: 326, ny: 252,
  },
  {
    id: 'chai', page: 'left', x: 60, y: 420, w: 200, h: 180, r: 2, tape: 'pink',
    photo: unsplash('1761483281417-778013dc0177', 200, 180), alt: 'Chai being poured into clay cups',
    note: 'chai. fuel for v1 → v23', nx: 66, ny: 618,
  },
  {
    id: 'controller', page: 'left', x: 318, y: 396, w: 232, h: 168, r: -4, tape: 'blue',
    photo: unsplash('1670535788315-6b7d64aa020c', 232, 168), alt: 'White game controller on wood',
    note: 'controller.\nit’s research, technically.', nx: 330, ny: 584,
  },
  {
    id: 'headphones', page: 'right', x: 52, y: 92, w: 204, h: 196, r: 3, tape: 'sage',
    photo: unsplash('1505740420928-5e560c06d30e', 204, 196), alt: 'Headphones on yellow',
    note: 'on for every\ndeep-work block', nx: 60, ny: 304,
  },
  {
    id: 'dumbbell', page: 'right', x: 318, y: 112, w: 226, h: 160, r: -5, tape: 'yellow',
    photo: unsplash('1638536532686-d610adfc8e5c', 226, 160), alt: 'Two dumbbells',
    note: 'gym, most mornings.\ngrooming is a design\nsystem too.', nx: 326, ny: 290,
  },
  {
    id: 'popcorn', page: 'right', x: 48, y: 420, w: 212, h: 168, r: -2, tape: 'pink',
    photo: unsplash('1734039036981-d53a216945d2', 212, 168), alt: 'Bowl of popcorn',
    note: 'ask me for a movie rec.\ni always have one.', nx: 56, ny: 606,
  },
  {
    id: 'tiger', page: 'right', x: 334, y: 396, w: 196, h: 200, r: 5, tape: 'blue',
    photo: unsplash('1793948811500-2e2c643781a8', 196, 200), alt: 'Small tiger figurine',
    note: 'वाघ (wagh) = tiger.\nyes, that’s my last name.', nx: 330, ny: 616,
  },
];
