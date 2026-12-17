// Die-cut stickers on the About page sketchbook. Each is one of Atharva's own
// photos, cut out with macOS subject lifting and given a white sticker border
// (files in public/images/stickers). Hovering or focusing a sticker shows its fact.
//
// Each page is 600 × 700 design px. x / y / w are relative to the page; the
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
    id: 'sneaker', page: 'left', x: 30, y: 96, w: 300, r: -7, src: img('sneaker'),
    alt: 'White Air Force 1 with a red Supreme swoosh',
    fact: 'One red swoosh on an all-white shoe. I clean these more often than I’d like to admit.',
  },
  {
    id: 'rice-bowl', page: 'left', x: 362, y: 78, w: 196, r: 6, src: img('rice-bowl'),
    alt: 'Bowl of spiced chicken, rice and fresh salsa',
    fact: 'My meal-prep bowl, made on repeat. Same layout every time: it’s basically a design system.',
  },
  {
    id: 'drawing', page: 'left', x: 40, y: 300, w: 252, r: -3, src: img('drawing'),
    alt: 'Marker drawing of an anime character glowing orange',
    fact: 'I drew this with markers. Before I designed screens, I filled sketchbooks.',
  },
  {
    id: 'vada-pav', page: 'left', x: 276, y: 468, w: 300, r: 4, src: img('vada-pav'),
    alt: 'Vada pav with green chutney and a fried chilli on a steel plate',
    fact: 'Vada pav with a fried chilli. Small, cheap, and does one job perfectly. Great product.',
  },
  {
    id: 'sea-view', page: 'left', x: 336, y: 262, w: 132, r: 5, src: img('sea-view'),
    alt: 'A sliver of blue sea seen past a dark curtain and a balcony door',
    fact: 'The view from a ship’s cabin: a sliver of sea between the curtain and the door. Sometimes the crop is the whole design.',
  },
  {
    id: 'new-york', page: 'right', x: 206, y: 296, w: 118, r: -3, src: img('new-york'),
    alt: 'Atharva in a grey hoodie with the hood up, outside Macy’s in New York',
    fact: 'Me outside Macy’s in New York, hood up against the drizzle, pretending I’m not posing.',
  },
  {
    id: 'bobber', page: 'right', x: 34, y: 92, w: 330, r: -4, src: img('bobber'),
    alt: 'Copper Jawa 42 Bobber motorcycle',
    fact: 'Jawa 42 Bobber. I keep visiting it in the showroom like it’s a museum piece.',
  },
  {
    id: 'mandai', page: 'right', x: 402, y: 80, w: 150, r: 7, src: img('mandai-stamp'),
    alt: 'Stamp of an old market tower under a tangle of wires',
    fact: 'Mandai in Pune: a 140-year-old market tower, a hundred wires, and the best chaos-to-beauty ratio around.',
  },
  {
    id: 'pencil-roll', page: 'right', x: 74, y: 338, w: 118, r: -9, src: img('pencil-roll'),
    alt: 'Leather roll of sketching pencils from 2H to 6B',
    fact: 'My sketching kit, 2H to 6B plus charcoal. Every product I design starts as a pencil sketch.',
  },
  {
    id: 'money-tree', page: 'right', x: 334, y: 318, w: 206, r: 4, src: img('money-tree'),
    alt: 'Money tree with a braided trunk in a ribbed white pot',
    fact: 'A money tree with a braided trunk. Still alive, which is a personal record.',
  },
];
