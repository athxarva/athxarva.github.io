// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import lock from './src/integrations/lock.mjs';

// Let .env (git-ignored) supply page passwords for local builds; CI passes them as secrets.
Object.assign(process.env, { ...loadEnv('production', process.cwd(), ''), ...process.env });

// https://astro.build/config
export default defineConfig({
  // Published on GitHub Pages at the account's root site.
  site: 'https://athxarva.github.io',
  redirects: {
    // The old portfolio's address for the Play page.
    '/creative': '/play',
    // AMA Phoenix had a page here; it now lives on Behance (same link as in src/data/site.ts).
    '/projects/ama': 'https://www.behance.net/gallery/224792875/AMA-Phoenix-UX-Development',
  },
  // AiBi is under NDA: its built page is encrypted behind a password screen, and so are the early
  // drafts of it that are still under /lab.
  integrations: [
    lock({
      pages: [
        {
          path: '/projects/aibi',
          name: 'AiBi',
          env: 'AIBI_PASSWORD',
          // Public text, approved by Atharva on 22 Dec 2026. Don't add to it without asking.
          summary: 'Auditors chased independence declarations over dozens of emails. I designed a workflow that takes them from request to letter in three clicks.',
        },
        ...['/lab/aibi-a', '/lab/aibi-b', '/lab/aibi-c', '/lab/aibi-redraw'].map((path) => ({ path, name: 'AiBi', env: 'AIBI_PASSWORD' })),
      ],
    }),
  ],
});
