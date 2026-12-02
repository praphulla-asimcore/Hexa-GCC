// Writes lib/lastmod.json: the date each public route's content last changed, from git.
// Run before committing a content change: npm run lastmod
// A route's date is the latest change to its page file, its page template and the
// content files it imports directly (shared config like lib/site.ts is left out, as it
// would mark every page changed). Uncommitted edits count as today.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const seo = fs.readFileSync(path.join(root, 'lib/seo.ts'), 'utf8');
const routes = [...seo.split('export const publicRoutes = [')[1].split('];')[0].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const shared = new Set(['lib/site.ts', 'lib/seo.ts', 'lib/utils.ts', 'lib/analytics.ts', 'lib/countries.ts', 'lib/db.ts']);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trimEnd();
const today = new Date().toISOString().slice(0, 10);
const dirty = new Set(git('status', '--porcelain', '--', 'app', 'components', 'lib').split('\n').filter(Boolean).map((l) => l.slice(3)));

function sources(file) {
  const out = new Set([file]);
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  for (const [, spec] of text.matchAll(/from '@\/((?:lib|components)\/[\w-]+)'/g)) {
    const rel = `${spec}.ts${spec.startsWith('components/') ? 'x' : ''}`;
    if (shared.has(rel) || !fs.existsSync(path.join(root, rel))) continue;
    if (spec.startsWith('components/') && !/-page$/.test(spec)) continue; // only page templates
    out.add(rel);
  }
  return [...out];
}

function lastChanged(file) {
  if (dirty.has(file)) return today;
  return git('log', '-1', '--format=%cs', '--', file).trim() || today;
}

const result = {};
for (const route of routes) {
  const page = route.startsWith('/insights/') ? 'lib/insights.ts' : `app${route === '/' ? '' : route}/page.tsx`;
  result[route] = sources(page).map(lastChanged).sort().at(-1);
}
fs.writeFileSync(path.join(root, 'lib/lastmod.json'), JSON.stringify(result, null, 2) + '\n');
console.log(`lib/lastmod.json: ${routes.length} routes`);
