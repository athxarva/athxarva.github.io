// Password-protects built pages on a static host (GitHub Pages has no server to check a password).
// After the build, each locked page's <body> is encrypted with AES-GCM under a key derived from the
// password (PBKDF2-SHA-256), and replaced with a small password screen. The real content is never
// in the published HTML: without the password, view-source shows only ciphertext.
//
// The password comes from an environment variable, never from the repo:
//   local:   AIBI_PASSWORD=… npm run build   (or put it in .env, which git ignores)
//   deploy:  the AIBI_PASSWORD repository secret, passed in .github/workflows/deploy.yml
// `astro dev` is not affected: pages stay open while you work on them.
//
// Not covered: images the page uses are still public files under /_astro, with hashed names that
// only the encrypted HTML points to.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { webcrypto as crypto } from 'node:crypto';

const ITER = 310000;
const b64 = (u8) => Buffer.from(u8).toString('base64');

async function encrypt(text, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text)));
  return { s: b64(salt), i: b64(iv), d: b64(data), n: ITER };
}

// `summary` is public: it sits in plain text above the password box. Only approved wording goes there.
const gate = ({ name, summary, payload, id }) => `
<div class="lk" id="lk" hidden>
  <form class="lk-box" id="lk-form" autocomplete="off">
    <a class="lk-back" href="/">← Back to work</a>
    <p class="lk-k">Protected case study</p>
    <h1 class="lk-h">${name}</h1>
    ${summary ? `<p class="lk-p lk-s">${summary}</p>
    <p class="lk-p">The full case study is under NDA. Enter the password to read it.</p>` : `<p class="lk-p">This work is under NDA. Enter the password to read it.</p>`}
    <label class="lk-l" for="lk-pw">Password</label>
    <div class="lk-row">
      <input id="lk-pw" type="password" autocomplete="current-password" required autofocus />
      <button type="submit">Unlock</button>
    </div>
    <p class="lk-err" id="lk-err" role="alert" aria-live="assertive"></p>
    <p class="lk-ask">Don’t have it? <a href="mailto:a3wagh@gmail.com?subject=Password%20for%20the%20${encodeURIComponent(name)}%20case%20study">Ask me for it</a></p>
  </form>
</div>
<style>
  .lk { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 24px; overflow-y: auto; background: #f6f5f2; color: #151515; font-family: var(--font-display, Inter, system-ui, sans-serif); }
  .lk[hidden] { display: none; }
  .lk-box { width: min(400px, 100%); }
  .lk-back { display: inline-block; margin-bottom: 48px; color: #6b6b6b; font-size: 14px; text-decoration: none; }
  .lk-back:hover { color: #151515; }
  .lk-k { margin: 0 0 8px; color: #6b6b6b; font-size: 13px; letter-spacing: 0.02em; }
  .lk-h { margin: 0 0 12px; font-size: 40px; font-weight: 500; letter-spacing: -0.03em; line-height: 1; }
  .lk-p { margin: 0 0 32px; color: #4a4a4a; font-size: 16px; line-height: 1.5; }
  .lk-p.lk-s { margin-bottom: 12px; color: #151515; font-size: 18px; }
  .lk-l { display: block; margin-bottom: 8px; font-size: 13px; font-weight: 500; }
  .lk-row { display: flex; gap: 8px; }
  .lk-row input { flex: 1; min-width: 0; height: 44px; padding: 0 14px; border: 1px solid #d6d4cf; border-radius: 6px; background: #fff; font: inherit; font-size: 16px; color: inherit; }
  .lk-row input:focus { outline: 2px solid #7b4fd6; outline-offset: 1px; border-color: transparent; }
  .lk-row button { height: 44px; padding: 0 18px; border: 0; border-radius: 6px; background: #151515; color: #fff; font: inherit; font-size: 15px; font-weight: 500; cursor: pointer; }
  .lk-row button:disabled { opacity: 0.6; cursor: progress; }
  .lk-err { min-height: 20px; margin: 10px 0 0; color: #b42318; font-size: 14px; }
  .lk-ask { margin: 20px 0 0; color: #6b6b6b; font-size: 14px; }
  .lk-ask a { color: inherit; }
  .lk.no .lk-row { animation: lk-shake 0.35s; }
  @keyframes lk-shake { 25% { transform: translateX(-6px); } 50% { transform: translateX(5px); } 75% { transform: translateX(-3px); } }
  @media (prefers-reduced-motion: reduce) { .lk.no .lk-row { animation: none; } }
</style>
<script>
(() => {
  const P = ${JSON.stringify(payload)};
  const KEY = 'lock:${id}';
  const u8 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const el = document.getElementById('lk');
  const form = document.getElementById('lk-form');
  const pw = document.getElementById('lk-pw');
  const err = document.getElementById('lk-err');

  async function open(key) {
    const html = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8(P.i) }, key, u8(P.d)));
    document.body.innerHTML = html;
    // Scripts set through innerHTML don't run; swap each for a fresh copy so it does.
    document.body.querySelectorAll('script').forEach((old) => {
      const s = document.createElement('script');
      for (const a of old.attributes) s.setAttribute(a.name, a.value);
      s.textContent = old.textContent;
      old.replaceWith(s);
    });
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }
  async function derive(password) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: u8(P.s), iterations: P.n, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
  }

  // Unlocked earlier in this tab: reopen without asking again.
  const saved = sessionStorage.getItem(KEY);
  (saved
    ? crypto.subtle.importKey('raw', u8(saved), 'AES-GCM', false, ['decrypt']).then(open)
    : Promise.reject()
  ).catch(() => { sessionStorage.removeItem(KEY); el.hidden = false; pw.focus(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.disabled = true;
    err.textContent = '';
    el.classList.remove('no');
    try {
      const key = await derive(pw.value);
      await open(key);
      const raw = new Uint8Array(await crypto.subtle.exportKey('raw', key));
      sessionStorage.setItem(KEY, btoa(String.fromCharCode(...raw)));
    } catch {
      btn.disabled = false;
      void el.offsetWidth;
      el.classList.add('no');
      err.textContent = 'That password isn’t right. Try again.';
      pw.select();
    }
  });
})();
</script>
`;

/** @param {{ pages: { path: string, name: string, env: string, summary?: string }[] }} opts */
export default function lock({ pages }) {
  return {
    name: 'page-lock',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        for (const p of pages) {
          const password = process.env[p.env];
          if (!password) {
            throw new Error(`[page-lock] ${p.env} is not set, so ${p.path} would be published unprotected. Set it (see src/integrations/lock.mjs) and build again.`);
          }
          const file = fileURLToPath(new URL(`.${p.path.replace(/\/?$/, '/')}index.html`, dir));
          const html = await readFile(file, 'utf8');
          const open = html.match(/<body[^>]*>/);
          if (!open) throw new Error(`[page-lock] no <body> in ${file}`);
          // Everything after <body> to the real end tag (the minified page may omit it).
          const tail = html.match(/<\/body>\s*(<\/html>\s*)?$/);
          const close = tail ? tail.index : html.length;
          const start = open.index + open[0].length;
          const payload = await encrypt(html.slice(start, close), password);
          const id = p.path.replace(/\W+/g, '');
          await writeFile(file, html.slice(0, start) + gate({ name: p.name, summary: p.summary, payload, id }) + html.slice(close));
          logger.info(`locked ${p.path}`);
        }
      },
    },
  };
}
