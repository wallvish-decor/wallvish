// Build-time renderer used by scripts/prerender.mjs to write each route's HTML (see package.json "build").
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { routes } from './data/routes';
export { canonicalUrl, notFoundMeta, pageMeta, siteUrl } from './data/seo';

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
