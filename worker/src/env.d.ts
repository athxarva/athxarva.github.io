// Wrangler bundles .md files as text (see [[rules]] in wrangler.toml).
declare module '*.md' {
  const content: string;
  export default content;
}
