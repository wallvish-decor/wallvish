// Runs after `vite build` + the SSR build (see package.json "build"). For every route it writes dist/<route>.html
// containing the fully rendered page plus its own <title>, meta description and canonical URL, so visitors see the
// hero before any JavaScript runs and Googlebot/AdsBot get real content. Vercel serves dist/<route>.html at /<route>
// (vercel.json "cleanUrls"); unknown paths get dist/404.html with HTTP 404. Also writes dist/sitemap.xml.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render, routes, pageMeta, notFoundMeta, canonicalUrl } = await import(
  new URL('../dist-ssr/entry-server.js', import.meta.url).href
);

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const posterFile = readdirSync(join(dist, 'assets')).find((f) => /^default-poster-.*\.webp$/.test(f));
const noHeroVideo = new Set([routes.privacy, routes.terms]);
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** @param {string | null} path null = the 404 page */
function page(url, meta, path) {
  const head = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    path === null ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonicalUrl(path)}" />`,
    // The hero video's poster is the mobile LCP image: fetch it straight away.
    posterFile && path !== null && !noHeroVideo.has(path)
      ? `<link rel="preload" as="image" href="/assets/${posterFile}" fetchpriority="high" />`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');
  const html = template
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
  if (!html.includes('<div id="root"><')) throw new Error(`Prerender produced no markup for ${url}`);
  return html;
}

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

for (const [path, meta] of Object.entries(pageMeta)) {
  write(path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`), page(path, meta, path));
}
write(join(dist, '404.html'), page('/404', notFoundMeta, null));

const urls = Object.keys(pageMeta).map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`);
write(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`Prerendered ${Object.keys(pageMeta).length} pages + 404.html and sitemap.xml`);
