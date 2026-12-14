// node --test tests/
// The map panel links each point to /place/<id>, built in the browser, so the
// built-site link check cannot see it: every point needs a place article.
const test = require('node:test');
const assert = require('node:assert');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const points = [...readFileSync(join(root, 'src/data/map-points.ts'), 'utf8').matchAll(/^ {4}id: '([^']+)'/gm)].map(m => m[1]);
const places = new Set(readdirSync(join(root, 'src/content/places')).map(f => {
  const m = readFileSync(join(root, 'src/content/places', f), 'utf8').match(/^id:\s*["']?([^"'\n]+)/m);
  return m && m[1].trim();
}));

test('the map has points', () => {
  assert.ok(points.length > 0);
});

test('every map point has a place article', () => {
  const missing = points.filter(id => !places.has(id));
  assert.deepStrictEqual(missing, [], `map points without /place/<id>: ${missing.join(', ')}`);
});
