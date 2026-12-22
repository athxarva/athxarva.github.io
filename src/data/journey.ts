// Pit stops for the About page's F1 journey track (components/Journey.astro).
// Facts come from src/data/about-me.md, the résumé source of truth.
// `quirk` is Atharva's own line for each stop, shown as the card's headline. Leave it '' until he
// supplies one: an empty quirk renders no headline. Never invent one.
import { site } from './site.ts';

export type Stop = {
  id: string;
  initials: string;
  /** Short code, F1 style (like VER or MCL): shown huge behind the track while this stop is up. */
  code: string;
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
    company: 'MIT World Peace University',
    role: 'B.Tech, Computer Science',
    dates: 'Until Jun 2023', // TODO: confirm start year
    place: 'Pune',
    quirk: '',
    result: 'Graduated with a 9.5 CGPA',
  },
  {
    id: 'ebizzbuddy',
    initials: 'eB',
    code: 'EBZ',
    company: 'eBizzbuddy Infotech',
    role: 'UI/UX Designer',
    dates: 'May 2022 – Jul 2023',
    place: 'Pune',
    quirk: '',
    result: '10+ web and mobile apps, 29% more engagement',
  },
  {
    id: 'asu',
    initials: 'ASU',
    code: 'ASU',
    company: 'Arizona State University',
    role: 'MS in HCI · UX & Content Designer',
    dates: 'Jan 2024 – May 2025',
    place: 'Arizona',
    quirk: '',
    result: 'Redesigned the state water chatbot. It launched, and ~50,000 people used it',
    href: '/projects/azwaterchatbot',
  },
  {
    id: 'aibi',
    initials: 'Ai',
    code: 'AIBI',
    company: 'AiBi',
    role: 'Product Design Intern',
    dates: 'Nov 2025 – May 2026',
    place: 'California', // TODO: confirm remote or on-site
    quirk: '',
    result: 'Designed a workflow that takes independence declarations from request to letter in three clicks',
    href: '/projects/aibi',
  },
  {
    id: 'sorcea',
    initials: 'S',
    code: 'SORCEA',
    company: 'Sorcea Labs',
    role: 'UX Design Intern',
    dates: 'Aug – Sep 2025, May – Aug 2026',
    place: 'New York', // TODO: confirm remote or on-site
    quirk: '',
    result: 'Shipped the skin scanner app, 3,000+ monthly users',
    href: '/projects/sorcea',
  },
  {
    id: 'finish',
    initials: '🏁',
    code: 'NEXT',
    company: 'Finish line',
    role: 'Next: your team',
    dates: 'Now',
    place: 'Pune, India',
    quirk: '',
    result: 'Open to product design roles in India',
    cta: { label: 'Résumé', href: site.resume },
  },
];
