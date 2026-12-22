# Ask-about-me worker

A Cloudflare Worker that sits between the portfolio's chat page (`/lab/ask`, currently unpublished) and the
Claude API. It keeps the API key off the site, only answers requests from
`https://athxarva.github.io` and localhost, limits each IP to 8 questions a minute,
caps questions at 600 characters and conversations at 6 questions, and streams the
answer back as plain text.

It answers from `../src/data/about-me.md`, bundled into the Worker at deploy time.
After editing that file, deploy again.

Model: `claude-opus-5-5` at low effort, with the about-me document in a cached
system prompt. If Claude declines a question for safety reasons, the API retries on a
fallback model it picks (`fallbacks: "default"`).

## Deploy it (you do these steps)

1. **Create a Cloudflare account** at https://dash.cloudflare.com/sign-up (the free
   plan is enough).
2. **Get an Anthropic API key.** In the Anthropic Console
   (https://platform.claude.com), create an API key for this Worker. While you're
   there, open **Settings → Limits** and set a **monthly spend limit** (for example
   $10), so a busy week can't run up a bill.
3. **Install and sign in**, from this `worker/` folder:

   ```bash
   cd worker
   npm install
   npx wrangler login
   ```

4. **Store the key as a Worker secret** (it's prompted for, never written to a file):

   ```bash
   npx wrangler secret put ANTHROPIC_API_KEY
   ```

5. **Deploy:**

   ```bash
   npx wrangler deploy
   ```

   Wrangler prints the Worker's URL, like `https://atharva-ask.<your-subdomain>.workers.dev`.

6. **Point the site at it.** Paste that URL into `WORKER_URL` in
   `src/pages/lab/_ask.astro`, remove the underscore from its name so Astro builds it, then
   rebuild and publish the site as usual.

Until `WORKER_URL` is set, the page uses a built-in mock that streams a canned answer.

## Change things

- Allowed origins: `ALLOWED_ORIGINS` in `wrangler.toml` (localhost is always allowed).
- Rate limit: `[ratelimits.simple]` in `wrangler.toml`.
- Question and conversation caps, model, effort, prompt: top of `src/index.ts`.

## Local check

```bash
npm run check      # type-check
npx wrangler dev   # runs at http://localhost:8787; needs ANTHROPIC_API_KEY in worker/.dev.vars
```

`.dev.vars` is git-ignored. Don't commit a key.
