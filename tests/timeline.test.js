// node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const tsSrc = readFileSync(join(root, 'src/data/timeline-dates.ts'), 'utf8');

const entries = {};
for (const m of tsSrc.matchAll(/'([a-z]+\/[a-z0-9-]+)':\s*\{\s*start:\s*(-?\d+),\s*end:\s*(-?\d+),\s*ongoing:\s*(true|false)\s*\}/g)) {
  entries[m[1]] = { start: Number(m[2]), end: Number(m[3]), ongoing: m[4] === 'true' };
}

test('every non-draft entry across all 4 collections has a timeline span', () => {
  const actual = [];
  for (const col of ['disciplines', 'places', 'people', 'dialogues']) {
    for (const f of readdirSync(join(root, 'src/content', col)).filter(x => x.endsWith('.md'))) {
      const txt = readFileSync(join(root, 'src/content', col, f), 'utf8');
      if (/^draft:\s*true/m.test(txt)) continue;
      const id = txt.match(/^id:\s*["']?([^"'\n]+)/m)[1].trim();
      actual.push(`${col}/${id}`);
    }
  }
  const missing = actual.filter(k => !entries[k]);
  const extra = Object.keys(entries).filter(k => !actual.includes(k));
  assert.deepStrictEqual(missing, [], `missing timeline spans: ${missing.join(', ')}`);
  assert.deepStrictEqual(extra, [], `extra timeline spans: ${extra.join(', ')}`);
});

test('all timeline spans have start <= end', () => {
  for (const [k, { start, end }] of Object.entries(entries)) {
    assert.ok(start <= end, `${k} has start ${start} > end ${end}`);
  }
});
