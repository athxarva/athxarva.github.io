// Die-cut stickers on the About page cutting mat. Each is one of Atharva's own
// photos, cut out with macOS subject lifting and given an 8px white sticker border
// (files in public/images/stickers). Hovering or focusing a sticker shows its one-liner.
//
// Each half of the mat is 600 × 850 design px. x / y / w are relative to that half; the
// height follows the image. r = tilt in degrees.

export type Sticker = {
  id: string;
  page: 'left' | 'right';
  x: number;
  y: number;
  w: number;
  r: number;
  src: string;
  alt: string;
  fact: string;
};

const img = (name: string) => `/images/stickers/${name}.webp`;

export const stickers: Sticker[] = [
  {
    id: 'sneaker', page: 'left', x: 24, y: 62, w: 235, r: -7, src: img('sneaker'),
    alt: 'White Air Force 1 with a red Supreme swoosh',
    fact: 'Mostly white. Mostly stressful.',
  },
  {
    id: 'chicken-plate', page: 'left', x: 352, y: 38, w: 218, r: 6, src: img('chicken-plate'),
    alt: 'Plate of grilled chicken with chimichurri, mash and charred vegetables',
    fact: 'Good spacing, clear hierarchy.',
  },
  {
    id: 'balloon-dog', page: 'left', x: 20, y: 206, w: 285, r: -4, src: img('balloon-dog'),
    alt: 'Shiny blue balloon dog sculpture',
    fact: 'Met this good boy at The Broad in LA.',
  },
  {
    id: 'sea-view', page: 'left', x: 306, y: 264, w: 126, r: 5, src: img('sea-view'),
    alt: 'A sliver of blue sea seen past a dark curtain and a balcony door',
    fact: 'Sometimes the crop is the design.',
  },
  {
    id: 'ferrari-vip', page: 'left', x: 424, y: 264, w: 160, r: 6, src: img('ferrari-vip'),
    alt: 'A hand holding up a Shell and Ferrari VIP Experience pass that says Atharva W',
    fact: 'The coolest use of AI, in my opinion.',
  },
  {
    id: 'drawing', page: 'left', x: 20, y: 488, w: 286, r: -3, src: img('drawing'),
    alt: 'Marker drawing of an anime character glowing orange',
    fact: 'Drawn with markers. No undo.',
  },
  {
    id: 'first-light', page: 'left', x: 298, y: 456, w: 284, r: -3, src: img('first-light'),
    alt: 'Title screen of the game 007 First Light',
    fact: 'Last game I played. Licence to procrastinate.',
  },
  {
    id: 'vada-pav', page: 'left', x: 274, y: 652, w: 312, r: 4, src: img('vada-pav'),
    alt: 'Vada pav with green chutney and a fried chilli on a steel plate',
    fact: 'Does one job perfectly. Great product.',
  },
  {
    id: 'new-york', page: 'right', x: 208, y: 272, w: 138, r: -3, src: img('new-york'),
    alt: 'Atharva in a grey hoodie with the hood up, outside Macy’s in New York',
    fact: 'Pretending I’m not posing.',
  },
  {
    id: 'bobber', page: 'right', x: 38, y: 56, w: 285, r: -4, src: img('bobber'),
    alt: 'Copper Jawa 42 Bobber motorcycle',
    fact: 'My Bobber 42. Zero notifications.',
  },
  {
    id: 'mandai', page: 'right', x: 412, y: 40, w: 155, r: 7, src: img('mandai-stamp'),
    alt: 'Stamp of an old market tower under a tangle of wires',
    fact: 'Pune’s finest cable management.',
  },
  {
    id: 'boston-bird', page: 'right', x: 352, y: 238, w: 224, r: -4, src: img('boston-bird'),
    alt: 'Framed picture of a blue bird in flight on a bright orange background',
    fact: 'Random bird at the Boston Public Library. Matches my wrist tattoo.',
  },
  {
    id: 'suitcases', page: 'right', x: 24, y: 268, w: 178, r: 2, src: img('suitcases'),
    alt: 'A tall, wobbly stack of old suitcases',
    fact: 'How I manage my task load. Effortlessly.',
  },
  {
    id: 'pencil-roll', page: 'right', x: 30, y: 632, w: 300, r: -3, src: img('pencil-roll-flat'),
    alt: 'Leather roll of sketching pencils from 2H to 6B',
    fact: 'My first design tool. Never needs an update.',
  },
  {
    id: 'money-tree', page: 'right', x: 332, y: 450, w: 244, r: 4, src: img('money-tree'),
    alt: 'Money tree with a braided trunk in a beige clay pot',
    fact: 'Still alive. A personal record.',
  },
];
