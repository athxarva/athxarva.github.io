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
  // AiBi is under NDA: its built page is encrypted behind a password screen.
  integrations: [lock({ pages: [{ path: '/projects/aibi', name: 'AiBi', env: 'AIBI_PASSWORD' }] })],
});
