// Single place for copy, links and image paths used across the site.
// Images live in /public/images — see public/images/README.md for the list.

export const site = {
  name: 'Atharva',
  fullName: 'Atharva Wagh',
  title: 'Atharva Portfolio',
  email: 'a3wagh@gmail.com',
  /** Opens as an overlay (components/ResumeDialog.astro). The text is in data/resume.ts. */
  resume: '/resume',
  /** The PDF behind the Download button, on Google Drive. For a new one, swap the id and update data/resume.ts. */
  resumeDownload: 'https://drive.google.com/uc?export=download&id=1_zVXmJIU2yx_5KKRmKuhNGe4nPszH5Fq',
  linkedin: 'https://www.linkedin.com/in/atharvawagh/',
  status: 'Open to work',
  /** AthGPT's AI backend: the deployed Worker's URL (see worker/README.md). Empty = prewritten answers only. */
  askUrl: '',
};

export const nav: { label: string; href: string; external?: boolean }[] = [
  { label: 'Work', href: '/#case-studies' },
  { label: 'Play', href: '/play' },
  { label: 'About', href: '/about' },
  { label: 'Résumé', href: site.resume },
];

// "Prev." chips in the header. Add `logo` (a path to a mono PNG/SVG) to show a logo instead of initials.
export const prev: { name: string; short: string; logo?: string }[] = [
  { name: 'Sorcea Labs', short: 'S' },
  { name: 'AiBi', short: 'Ai' },
  { name: 'ASU', short: 'A' },
];

export type Featured = {
  slug: string;
  /** Short display name for cards, e.g. "Sorcea Labs". */
  name: string;
  href: string;
  company: string;
  title: string;
  year: string;
  /** Where the work ended up, shown before the year on the home cards. Live = the product is in use today. */
  status: 'Live' | 'Vision';
  tags: string[];
  cover: string;
  coverBg: string;
};

export const featured: Featured[] = [
  {
    slug: 'sorcea',
    name: 'Sorcea Labs',
    href: '/projects/sorcea',
    company: 'SORCEA LABS',
    title: 'From raw data mess to insights workflow',
    year: '2025',
    status: 'Vision',
    tags: ['B2B', 'Dashboards'],
    cover: '/images/projects/sorcea.png',
    coverBg: 'linear-gradient(180deg,#f7f7a8 0%,#f3f39a 100%)',
  },
  {
    slug: 'aibi',
    name: 'AiBi',
    href: '/projects/aibi',
    company: 'STEALTH STARTUP - AiBi',
    title: 'From sending dozens of emails to a 3-click workflow',
    year: '2026',
    status: 'Live',
    tags: ['Shipped', 'B2B', 'SaaS'],
    cover: '/images/projects/aibi.png',
    coverBg: 'linear-gradient(180deg,#b9a2f2 0%,#9b6ee6 100%)',
  },
  {
    slug: 'careercatalyst',
    name: 'ASU Navigator',
    href: '/projects/careercatalyst',
    company: 'ASU NAVIGATOR',
    title: 'From choice overload to personalized recommendations',
    year: '2025',
    status: 'Live',
    tags: ['B2C', 'AI workflow', 'Shipped'],
    cover: '/images/projects/careercatalyst.png',
    coverBg: 'linear-gradient(180deg,#e0607e 0%,#b8324f 100%)',
  },
  {
    slug: 'azwaterchatbot',
    name: 'Arizona Water Chatbot',
    href: '/projects/azwaterchatbot',
    company: 'ARIZONA WATER CHATBOT',
    title: 'From complex water data to clear answers',
    year: '2024',
    status: 'Live',
    tags: ['AI', 'Research', 'Redesign'],
    cover: '/images/projects/azwater.png',
    coverBg: 'linear-gradient(180deg,#5d8ff0 0%,#2f5fd3 100%)',
  },
];

export type Other = {
  href: string;
  title: string;
  subtitle: string;
  tag: string;
  cover: string;
  external?: boolean;
};

export const others: Other[] = [
  {
    href: '/projects/tesla',
    title: 'Tesla Usability Study',
    subtitle: 'What seven people struggled with on tesla.com',
    tag: 'Coursework',
    cover: '/images/projects/tesla.png',
  },
  {
    // No page here: the project lives on Behance.
    href: 'https://www.behance.net/gallery/224792875/AMA-Phoenix-UX-Development',
    external: true,
    title: 'AMA Phoenix Website Redesign',
    subtitle: 'Giving careers a place in the menu',
    tag: 'Client work',
    cover: '/images/projects/ama.png',
  },
  {
    href: '/projects/finsync',
    title: 'Finsync',
    subtitle: 'Four money apps in one place',
    tag: 'Coursework',
    cover: '/images/projects/finsync.png',
  },
];

// Tool icons shown in the hero marquee (40×40).
export const tools = [
  '/images/tools/tool-1.png',
  '/images/tools/tool-2.png',
  '/images/tools/tool-3.png',
  '/images/tools/tool-4.png',
  '/images/tools/tool-5.png',
  '/images/tools/tool-6.png',
  '/images/tools/tool-7.png',
  '/images/tools/tool-8.png',
];

// "Also worked with" logos.
export const brands = [
  { src: '/images/brands/asu.png', alt: 'ASU', w: 54 },
  { src: '/images/brands/brand-2.png', alt: '', w: 80 },
  { src: '/images/brands/uber.png', alt: 'Uber', w: 117 },
  { src: '/images/brands/ama.png', alt: 'American Marketing Association', w: 94 },
  { src: '/images/brands/tedx.png', alt: 'TEDx', w: 111 },
];

export const philosophy = [
  {
    n: '01',
    title: 'Never Stop iterating',
    body: 'Embracing continuous improvement to refine and enhance design',
  },
  {
    n: '02',
    title: 'Always Seek Clarity',
    body: 'Prioritizing understanding and transparency in every aspect of the design process.',
  },
  {
    n: '03',
    title: 'More Questions\nLess Assumptions',
    body: 'Challenging preconceived notions to ensure designs are grounded in research and user needs.',
  },
];
