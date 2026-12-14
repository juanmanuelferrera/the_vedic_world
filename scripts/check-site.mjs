#!/usr/bin/env node
// Checks the built site in dist/: every internal link must reach a page or file,
// and a 404 page and a sitemap must exist. Run after `astro build`; exits 1 on failure.
// Usage: node scripts/check-site.mjs [distDir]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = process.argv[2] || 'dist';
const files = new Set();
const walk = d => {
  for (const name of readdirSync(d)) {
    const p = join(d, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.add('/' + relative(dist, p).split(sep).join('/'));
  }
};
walk(dist);

// Paths served by _redirects count as reachable.
const redirects = new Set();
if (existsSync(join(dist, '_redirects'))) {
  for (const line of readFileSync(join(dist, '_redirects'), 'utf8').split('\n')) {
    const from = line.trim().split(/\s+/)[0];
    if (from && !from.startsWith('#')) redirects.add(from);
  }
}

const reachable = raw => {
  const u = decodeURI(raw.split('#')[0].split('?')[0]);
  if (!u) return true;
  return files.has(u) || files.has(u.replace(/\/$/, '') + '/index.html')
    || files.has(u + '.html') || redirects.has(u);
};

const broken = new Map();
for (const f of files) {
  if (!f.endsWith('.html')) continue;
  const html = readFileSync(join(dist, f), 'utf8');
  for (const [, href] of html.matchAll(/\s(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
    if (!reachable(href)) broken.set(href, [...(broken.get(href) ?? []), f]);
  }
}

const problems = [];
for (const [href, from] of broken) problems.push(`broken link ${href}  (in ${from.length} page(s), e.g. ${from[0]})`);
if (!files.has('/404.html')) problems.push('missing /404.html');
if (![...files].some(f => /^\/sitemap(-index)?\.xml$/.test(f))) problems.push('missing sitemap');

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in ${dist}/`);
  process.exit(1);
}
console.log(`site check OK: ${files.size} files, no broken internal links, 404 and sitemap present`);
