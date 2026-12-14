// Fit-check flat lay hero: the things on the "floor", where they sit, and what their tag says.
//
// To swap a placeholder for a real photo:
//   1. Shoot the object from straight above in daylight, cut out the background
//      (iPhone: long-press → Copy Subject, or remove.bg) and save it as a transparent PNG.
//   2. Put it in public/images/fitcheck/, e.g. public/images/fitcheck/sneakers.png
//   3. Add `photo: '/images/fitcheck/sneakers.png'` to that item below.
//   Adjust x / y / w / h / r until it sits well. The stage is 1200 × 660 design px.
//
// tag = where the Instagram-style tag dot sits on the item, as fractions of its width / height.

export type FitItem = {
  id: string;
  name: string;
  note: string;
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
  tag: [number, number];
  photo?: string;
};

export const fitItems: FitItem[] = [
  { id: 'overshirt', name: 'Overshirt', note: 'Friends ask me what to wear. This is usually the answer.', x: 40, y: 56, w: 360, h: 420, r: -4, tag: [0.5, 0.45] },
  { id: 'watch', name: 'Watch', note: 'Mostly used for timing rest sets at the gym.', x: 96, y: 492, w: 110, h: 150, r: -14, tag: [0.5, 0.5] },
  { id: 'sketchbook', name: 'Sketchbook', note: 'Every idea starts here. Usually twelve at once.', x: 440, y: 48, w: 230, h: 300, r: 6, tag: [0.45, 0.5] },
  { id: 'chai', name: 'Chai', note: 'Fuel for v1 through v23.', x: 468, y: 398, w: 150, h: 150, r: 0, tag: [0.5, 0.5] },
  { id: 'controller', name: 'Controller', note: 'It’s research, technically.', x: 704, y: 64, w: 260, h: 170, r: -8, tag: [0.5, 0.35] },
  { id: 'headphones', name: 'Headphones', note: 'On for every deep-work block.', x: 992, y: 36, w: 190, h: 220, r: 10, tag: [0.5, 0.2] },
  { id: 'ticket', name: 'Movie ticket', note: 'Ask me for a movie rec. I always have one.', x: 704, y: 280, w: 220, h: 90, r: 12, tag: [0.4, 0.5] },
  { id: 'tin', name: 'Hair clay', note: 'Grooming is a design system too.', x: 962, y: 298, w: 110, h: 110, r: 0, tag: [0.5, 0.5] },
  { id: 'tiger', name: 'Tiger', note: 'Wagh means tiger in Marathi. Yes, really.', x: 652, y: 420, w: 120, h: 120, r: -6, tag: [0.5, 0.55] },
  { id: 'sneakers', name: 'White sneakers', note: 'Picked from way too many options. My coworkers can relate.', x: 820, y: 434, w: 330, h: 160, r: -9, tag: [0.55, 0.4] },
];
