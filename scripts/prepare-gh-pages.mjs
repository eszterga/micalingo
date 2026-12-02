import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PUBLIC_SPA_ROUTES,
  SITEMAP_ENTRIES,
  absoluteUrl,
  HREFLANG_TAGS,
  PAGE_META,
  NOT_FOUND_META,
  routeCanonicalPath,
  routeNoindex,
} from './seo-routes.mjs';
import { STATIC_CONTENT_STYLE, guideMetaForRoute, staticBodyForRoute } from './static-body.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html missing. Run vite build first.');
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

function applyPageMeta(html, route, options = {}) {
  const canonicalPath = options.canonicalPath || routeCanonicalPath(route);
  const canonical = absoluteUrl(canonicalPath);
  const noindex = options.noindex === true || routeNoindex(route);
  const meta = options.meta || guideMetaForRoute(canonicalPath) || PAGE_META[canonicalPath] || PAGE_META[route] || PAGE_META['/'];
  const robots = noindex ? 'noindex, follow' : 'index, follow';
  const hreflang = noindex
    ? ''
    : HREFLANG_TAGS(canonicalPath)
        .map((alt) => `<link rel="alternate" hreflang="${alt.lang}" href="${alt.href}" />`)
        .join('\n    ');

  let next = html
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`
    )
    .replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?>\s*/gi, '')
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      hreflang
        ? `<link rel="canonical" href="${canonical}" />\n    ${hreflang}`
        : `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robots}" />`
    )
    .replace(
      /<meta name="googlebot" content="[^"]*"\s*\/?>/i,
      `<meta name="googlebot" content="${robots}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
    );

  return next;
}

function injectStaticBody(html, route) {
  const body = staticBodyForRoute(route);
  if (!body) return html;
  const block = `${STATIC_CONTENT_STYLE}\n    <main id="static-content">\n${body}\n    </main>\n    `;
  return html.replace('<div id="root"></div>', `${block}<div id="root"></div>`);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [];
  for (const { path: route, changefreq, priority } of SITEMAP_ENTRIES) {
    const loc = absoluteUrl(route);
    const alts = HREFLANG_TAGS(route)
      .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}" />`)
      .join('\n');
    urls.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alts}
  </url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

// Prevent Jekyll from rewriting or hiding files on GitHub Pages.
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

// GitHub Pages SPA fallback for unknown deep links (still HTTP 404 status).
fs.writeFileSync(
  path.join(distDir, '404.html'),
  applyPageMeta(indexHtml, '/', {
    noindex: true,
    canonicalPath: '/',
    meta: NOT_FOUND_META,
  }),
  'utf8'
);

// Materialize public routes as real files so Google gets HTTP 200 + correct path.
// GitHub Pages 301s /quizzes → /quizzes/ when only quizzes/index.html exists.
// quizzes.html makes /quizzes return 200; quizzes/index.html keeps /quizzes/ as 200.
for (const route of PUBLIC_SPA_ROUTES) {
  const html = injectStaticBody(applyPageMeta(indexHtml, route), route);
  if (route === '/') {
    fs.writeFileSync(indexHtmlPath, html, 'utf8');
    continue;
  }
  const segments = route.replace(/^\//, '').split('/');
  const leaf = segments[segments.length - 1];
  const parentDir = path.join(distDir, ...segments.slice(0, -1));
  fs.mkdirSync(parentDir, { recursive: true });
  fs.writeFileSync(path.join(parentDir, `${leaf}.html`), html, 'utf8');
  const dir = path.join(distDir, ...segments);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

const sitemap = buildSitemap();
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.resolve(__dirname, '..', 'public', 'sitemap.xml'), sitemap, 'utf8');

console.log(
  `Prepared GitHub Pages SEO: 404.html + ${PUBLIC_SPA_ROUTES.length} route shells + sitemap (${SITEMAP_ENTRIES.length} URLs).`
);
