// Fails the build when a page route under app/ is neither in the sitemap's code
// lists nor backed by a Sanity document. Catches the case that bit us: five
// country pages lived only as code routes and never entered the sitemap.
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const STATIC_PATHS = ['', '/contact', '/portfolio', '/pricing', '/blog', '/about', '/media'];
const SERVICE_PATHS = ['services/seo','services/backlinks','services/wordpress-nextjs','services/e-commerce','services/android','services/content-writing','services/social-media'];

const src = readFileSync('lib/code-routes.ts', 'utf8');
const CODE_ONLY = [...src.matchAll(/'([^']+)'/g)].map((m) => m[1]);
const cs = readFileSync('lib/case-studies.ts', 'utf8');
const CASE_SLUGS = [...cs.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const routes = new Set();
function walk(dir, prefix) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p, prefix); continue; }
    if (name !== 'page.tsx') continue;
    const rel = relative(dir, p).replace(/page\.tsx$/, '').replace(/\/$/, '');
    let segs = relative(process.cwd(), dir).split('/').filter(Boolean);
    segs = segs.filter((s) => !(s.startsWith('(') && s.endsWith(')')));
    if (segs[0] === 'app') segs = segs.slice(1);
    let route = '/' + segs.join('/');
    route = route.replace(/\/$/, '') || '/';
    if (route.startsWith('/en')) route = route; else route = route === '/' ? '/' : route;
    if (/\[/.test(route)) continue;
    routes.add(route);
  }
}
walk('app', '');

const known = new Set();
for (const p of STATIC_PATHS) {
  const ar = p === '' ? '/' : (p.startsWith('/') ? p : '/' + p);
  known.add(ar); known.add(ar === '/' ? '/en' : '/en' + ar);
}
for (const p of SERVICE_PATHS) { known.add('/' + p); known.add('/en/' + p); }
known.add('/case-studies'); known.add('/en/case-studies');
for (const s of CASE_SLUGS) { known.add('/case-studies/' + s); known.add('/en/case-studies/' + s); }
for (const s of CODE_ONLY) { known.add('/' + s); known.add('/en/' + s); }
const seo = readFileSync('lib/seo.ts', 'utf8');
const ARABIC_ONLY = [...(seo.match(/ARABIC_ONLY_PAGES = new Set\(\[([^\]]*)\]\)/) || [null, ''])[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
for (const s of ARABIC_ONLY) known.add('/' + s);
// Sanity-backed pages: resolved at runtime by app/sitemap.ts; listed here so the
// check stays offline. Keep in sync if a Sanity page is added without a redeploy.
let sanitySlugs = [];
try {
  const q = encodeURIComponent('*[_type == "flexiblePage" && defined(slug.current)].slug.current');
  const res = await fetch(`https://ff1dwnu5.api.sanity.io/v2023-05-03/data/query/production?query=${q}`);
  sanitySlugs = (await res.json()).result ?? [];
} catch { console.warn('check-sitemap-routes: Sanity unreachable, skipping the Sanity half'); }
for (const s of sanitySlugs) {
  const clean = String(s).replace(/^\/+|\/+$/g, '');
  if (!clean) continue;
  known.add('/' + clean); known.add('/en/' + clean);
}

const missing = [...routes].filter((r) => !known.has(r)).sort();
if (missing.length) {
  console.error('These routes exist under app/ but are not in the sitemap:');
  for (const m of missing) console.error('  ' + m);
  console.error('Add them to lib/code-routes.ts (and app/sitemap.ts) or give them a Sanity document.');
  process.exit(1);
}
console.log(`check-sitemap-routes: ${routes.size} routes checked, all covered by the sitemap.`);
