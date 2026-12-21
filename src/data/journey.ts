// Pit stops for the About page's F1 journey track (components/Journey.astro).
// Facts come from src/data/about-me.md, the résumé source of truth.
// `quirk` is Atharva's own line for each stop, shown as the card's headline. Leave it '' until he
// supplies one: an empty quirk renders no headline. Never invent one.
import { site } from './site.ts';

export type Stop = {
  id: string;
  initials: string;
  /** Short code, F1 style (like VER or MCL): the big letters behind the card and its race label. */
  code: string;
  /** The card's big number and what it counts. */
  stat: string;
  statLabel: string;
  company: string;
  role: string;
  dates: string;
  place: string;
  quirk: string;
  result: string;
  href?: string;
  cta?: { label: string; href: string };
};

export const stops: Stop[] = [
  {
    id: 'mitwpu',
    initials: 'MIT',
    code: 'MIT',
    stat: '9.5',
    statLabel: 'CGPA',
    company: 'MIT World Peace University',
    role: 'B.Tech, Computer Science',
    dates: 'Until Jun 2023', // TODO: confirm start year
    place: 'Pune',
    quirk: '',
    result: 'Computer science first, so I think about how a product is built, not only how it looks',
  },
  {
    id: 'ebizzbuddy',
    initials: 'eB',
    code: 'EBZ',
    stat: '10+',
    statLabel: 'apps shipped',
    company: 'eBizzbuddy Infotech',
    role: 'UI/UX Designer',
    dates: 'May 2022 – Jul 2023',
    place: 'Pune',
    quirk: '',
    result: 'Web and mobile apps for B2B and B2C clients, with 29% more engagement',
  },
  {
    id: 'asu',
    initials: 'ASU',
    code: 'ASU',
    stat: '~50K',
    statLabel: 'chatbot users',
    company: 'Arizona State University',
    role: 'MS in HCI · UX & Content Designer',
    dates: 'Jan 2024 – May 2025',
    place: 'Arizona',
    quirk: '',
    result: 'Took the Arizona water chatbot from prototype to public launch, and finished my MS with a 4.0',
    href: '/projects/azwaterchatbot',
  },
  {
    id: 'aibi',
    initials: 'Ai',
    code: 'AIBI',
    stat: '22%',
    statLabel: 'faster tasks',
    company: 'AiBi',
    role: 'Product Design Intern',
    dates: 'Nov 2025 – May 2026',
    place: 'California', // TODO: confirm remote or on-site
    quirk: '',
    result: '20+ manual audit workflows turned into AI-native dashboards',
    href: '/projects/aibi',
  },
  {
    id: 'sorcea',
    initials: 'S',
    code: 'SORCEA',
    stat: '3K+',
    statLabel: 'monthly users',
    company: 'Sorcea Labs',
    role: 'UX Design Intern',
    dates: 'May – Aug 2026',
    place: 'New York', // TODO: confirm remote or on-site
    quirk: '',
    result: 'Shipped Sorcea\'s skin scanner app, then designed Skyn, its data platform',
    href: '/projects/sorcea',
  },
  {
    id: 'finish',
    initials: '🏁',
    code: 'NEXT',
    stat: 'YOU?',
    statLabel: 'next team',
    company: 'Finish line',
    role: 'Next: your team',
    dates: 'Now',
    place: 'Pune, India',
    quirk: '',
    result: 'Open to product design roles in India',
    cta: { label: 'Résumé', href: site.resume },
  },
];
