// Finds the written answer closest to what a visitor typed (src/data/askme.ts). Plain word
// matching, no AI: rare words count for more, small typos are forgiven, and a question with
// words nobody planned for scores low, so the chat says it doesn't know instead of guessing.
import { entries, byId, type Entry, type Project } from '../data/askme.ts';

// Words that say nothing about the topic.
const STOP = new Set(
  'a an the is are was were be been am do does did doing done i me my you your yours yourself he his him u ur it its this that these those there to of in on at for with from by as and or so if then than but not no yes can could would should will shall may might have has had having get got any some please pls kindly just really very also too about tell know let us we our they them their what whats which one ones thing things more much many like want give say hw wht wat wher whr wth abt plz r s re ve ll d m t im ive id atharva wagh bit now still currently current ok okay good great nice cool else over someone kind sort type hour per'.split(' '),
);

// Different words for the same thing. Everything on a line becomes the first word.
const SAME: Record<string, string> = {};
for (const line of `
aibi|aybi
sorcea|skyn|sorcia|skin care
navigator|careercatalyst
water|waterbot|azwaterbot
resume|cv
job|role|position|vacancy|opening
company|employer|firm|organisation|organization
fav|favourite|favorite|best|top
design|designer|designing|ux|ui
developer|engineer|dev|coder|programmer
pm|pms
color|colour
problem|challenge|difficulty|issue|struggle
result|outcome|impact|metric|success|kpi
team|teammate|coworker|colleague
live|launch|ship|release|production|deployed
hire|recruit|hiring
email|mail|gmail
movie|film
app|application
photo|picture|image
study|studied|studies
simplify|simple|simpler
prioritise|prioritize|priority|prioritisation|prioritization
artist|art
bike|motorcycle|motorbike
salary|ctc|pay|wage|compensation|lpa
mistake|fail|failure
change|improve|differently
hobby|hobbies
interview|interviews
build|built|made|make|create
begin|start|started
user|customer
timeline|duration|long
tool|software
website|site|webpage|web
`.trim().split('\n')) {
  const words = line.split('|');
  for (const w of words) SAME[stem(w)] = stem(words[0]);
}

const PROJECT_WORD: Record<string, Project> = {
  aibi: 'aibi', sorcea: 'sorcea', navigator: 'navigator', water: 'water', tesla: 'tesla', finsync: 'finsync', ama: 'ama',
};

function stem(w: string): string {
  if (w.length <= 3) return w;
  return w
    .replace(/(sses)$/, 'ss')
    .replace(/ies$/, 'y')
    .replace(/([^aeiou])\1(ing|ed|er)$/, '$1')
    .replace(/(?<=\w{3})(ing|ed|ly)$/, '')
    .replace(/(?<=\w{3}[^s])s$/, '')
    .replace(/(?<=\w{3})e$/, '');
}

export function words(text: string): string[] {
  const raw = text
    .replace(/\bU\.?S\.?A?\b|\bthe (us|usa|states)\b|\bamerica\b/gi, (m) => (m === 'us' ? m : ' usa '))
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/\bcareer catalyst\b/g, 'careercatalyst')
    .replace(/\bai bi\b/g, 'aibi')
    .replace(/\bwould you (now )?(change|improve)( now)?\b/g, 'nexttime') // not “what did you change”
    .replace(/\bfin sync\b/g, 'finsync')
    .replace(/[^a-z0-9$]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  const kept = raw.filter((w) => !STOP.has(w));
  // “Who are you?” is nothing but small words: keep them rather than match on nothing.
  return [...new Set((kept.length ? kept : raw).map((w) => SAME[stem(w)] ?? stem(w)))];
}

type Phrase = { entry: Entry; words: string[]; plain: string };
const plain = (t: string) => t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f’'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const phrases: Phrase[] = entries.flatMap((entry) =>
  [entry.q, ...entry.alt.split('|')].map((p) => ({ entry, words: words(p), plain: plain(p) })),
);

// How rare each word is, counted by entry.
const seen = new Map<string, Set<string>>();
for (const p of phrases) for (const w of p.words) (seen.get(w) ?? seen.set(w, new Set()).get(w)!).add(p.entry.id);
const weight = (w: string) => Math.log(1 + entries.length / (seen.get(w)?.size ?? 0.8));

// One typo in a medium word, two in a long one (swapped neighbours count as one).
function close(a: string, b: string): boolean {
  const max = Math.min(a.length, b.length) >= 8 ? 2 : Math.min(a.length, b.length) >= 5 ? 1 : 0;
  if (!max || Math.abs(a.length - b.length) > max || a[0] !== b[0]) return false;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length] <= max;
}
const vocab = [...seen.keys()];
const fixTypo = (w: string) => {
  if (seen.has(w)) return w;
  const same = Object.keys(SAME).find((v) => close(w, v));
  return vocab.find((v) => close(w, v)) ?? (same ? SAME[same] : w);
};

function score(asked: string[], p: Phrase): number {
  let hit = 0;
  let total = 0;
  for (const w of asked) {
    total += weight(w);
    if (p.words.includes(w)) hit += weight(w);
  }
  const phrase = p.words.reduce((n, w) => n + weight(w), 0);
  return total + phrase ? (2 * hit) / (total + phrase) : 0;
}

export type Match =
  | { kind: 'answer'; entry: Entry }
  | { kind: 'maybe'; options: Entry[] } // close, but not close enough to answer
  | { kind: 'none' };

const SURE = 0.6;
const MAYBE = 0.36;

/** `last` is the entry just answered, so “was it tested?” is read as being about that project. */
export function match(question: string, last?: Entry): Match {
  const text = plain(question);
  const exact = phrases.find((p) => p.plain === text);
  const asked = words(question).map(fixTypo);
  const named = asked.map((w) => PROJECT_WORD[w]).find(Boolean);
  const context = !named ? last?.project : undefined;
  if (exact) return { kind: 'answer', entry: exact.entry };
  if (!asked.length) return { kind: 'none' };

  const best = new Map<string, number>();
  const add = (list: string[], factor: number, only?: Project) => {
    for (const p of phrases) {
      // Only when a word they typed fits too, not just the project we added.
      if (only && (p.entry.project !== only || !asked.some((w) => p.words.includes(w)))) continue;
      // Naming a project rules out the others.
      if (named && p.entry.project && p.entry.project !== named) continue;
      // “What does the Tesla cost?” isn't about my salary.
      const s = score(list, p) * factor * (named && !p.entry.project && !p.words.includes(named) ? 0.7 : 1);
      if (s > (best.get(p.entry.id) ?? 0)) best.set(p.entry.id, s);
    }
  };
  add(asked, 1);
  // “What were the results?” points back at the project; “What are your hobbies?” doesn't.
  if (context) add([...asked, context], /\b(it|its|this|that|they|there|the|was|were|did|would)\b/.test(text) ? 1.25 : 0.95, context);

  const ranked = [...best].sort((a, b) => b[1] - a[1]);
  if (!ranked.length || ranked[0][1] < MAYBE) return { kind: 'none' };
  if (ranked[0][1] >= SURE) return { kind: 'answer', entry: byId.get(ranked[0][0])! };
  // Suggest only what covers at least half of the question: one shared word isn't a match.
  const total = asked.reduce((n, w) => n + weight(w), 0);
  const covers = (id: string) =>
    phrases.some((p) => p.entry.id === id && asked.reduce((n, w) => n + (p.words.includes(w) ? weight(w) : 0), 0) >= total * 0.45);
  const options = ranked.filter(([id, s]) => s >= MAYBE * 0.8 && covers(id)).slice(0, 3).map(([id]) => byId.get(id)!);
  return options.length ? { kind: 'maybe', options } : { kind: 'none' };
}
