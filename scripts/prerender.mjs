// Turns the client build into static HTML: one file per route, plus 404, sitemap and robots.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');

// Set SITE_URL once there is a custom domain. On Vercel the production domain is picked up by itself.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : 'https://life-in-weeks-lab.vercel.app')).replace(/\/+$/, '');

const { render, ROUTES, NOT_FOUND, GUIDES, FAQS } = await import(pathToFileURL(resolve(root, '.ssr/entry-server.js')).href);
const template = await readFile(resolve(dist, 'index.html'), 'utf8');

const now = new Date();
const today = { y: now.getUTCFullYear(), m: now.getUTCMonth() + 1, d: now.getUTCDate() };
const isoToday = now.toISOString().slice(0, 10);

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function structuredData(route, url) {
  const publisher = { '@type': 'Organization', name: 'WeekMark', url: `${site}/` };
  if (route.path.startsWith('/guides/')) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: GUIDES.find(({ path }) => path === route.path).title,
      description: route.description,
      image: `${site}/og.png`,
      dateModified: route.updated,
      mainEntityOfPage: url,
      author: publisher,
      publisher,
    };
  }
  if (['/about', '/privacy', '/terms', '/contact'].includes(route.path)) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: route.path === '/' ? 'WeekMark' : route.title.split(' | ')[0],
    url,
    description: route.description,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher,
  };
}

function faqData(route) {
  const faqs = FAQS[route.path];
  return faqs && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

const jsonLd = (data) => data && `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function head(route, indexable) {
  const title = escape(route.title);
  const description = escape(route.description);
  if (!indexable) return `<title>${title}</title>\n    <meta name="robots" content="noindex" />`;
  const url = route.path === '/' ? `${site}/` : `${site}${route.path}`;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route.path.startsWith('/guides/') ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="WeekMark" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="A grid of dots, one for each week of an 80 year life, with the weeks already lived filled in." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd(structuredData(route, url)),
    jsonLd(faqData(route)),
  ]
    .filter(Boolean)
    .join('\n    ');
}

async function writePage(file, route, indexable = true) {
  const html = template
    .replace('<html lang="en">', `<html lang="en" data-built="${isoToday}">`)
    .replace('<!--head-->', () => head(route, indexable))
    .replace('<!--app-->', () => render(route.path, today));
  if (/<!--(head|app)-->/.test(html) || !html.includes('data-built')) throw new Error(`Template markers missing for ${file}`);
  const target = resolve(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
  console.log(`  ${file}`);
}

for (const route of ROUTES) await writePage(route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`, route);
await writePage('404.html', NOT_FOUND, false);

const urls = ROUTES.map(({ path, updated }) => `  <url><loc>${site}${path}</loc><lastmod>${updated}</lastmod></url>`).join('\n');
await writeFile(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Prerendered ${ROUTES.length} pages for ${site}`);
