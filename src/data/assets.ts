const files = import.meta.glob('../assets/**/*.{webp,svg}', { eager: true, import: 'default' }) as Record<string, string>;

/** Resolve an image under src/assets, e.g. asset('home/hero.webp'). Throws on typos so they fail loudly in dev. */
export function asset(path: string): string {
  const url = files[`../assets/${path}`];
  if (!url) throw new Error(`Missing asset: ${path}`);
  return url;
}
