// node --test tests/sort-order.test.js
const test = require('node:test');
const assert = require('node:assert');
const { readFileSync, readdirSync, existsSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');

function readFmField(txt, key) {
  const fm = txt.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) return undefined;
  const m = fm[1].match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)["']?\\s*$`, 'm'));
  return m ? m[1].trim() : undefined;
}

function loadCollection(col, lang = 'en') {
  const enDir = join(root, 'src/content', col);
  const esDir = join(root, 'src/content/es', col);
  const items = [];
  for (const f of readdirSync(enDir).filter(x => x.endsWith('.md'))) {
    const enTxt = readFileSync(join(enDir, f), 'utf8');
    if (/^draft:\s*true/m.test(enTxt)) continue;
    let name = readFmField(enTxt, 'name');
    let sort_name = readFmField(enTxt, 'sort_name');
    const id = readFmField(enTxt, 'id');
    if (lang === 'es' && existsSync(join(esDir, f))) {
      const esTxt = readFileSync(join(esDir, f), 'utf8');
      name = readFmField(esTxt, 'name') ?? name;
      sort_name = readFmField(esTxt, 'sort_name') ?? sort_name;
    }
    items.push({ id, name, sort_name: sort_name ?? name });
  }
  items.sort((a, b) => a.sort_name.localeCompare(b.sort_name, lang));
  return items;
}

test('People (EN & ES): A.C. Bhaktivedanta Swami stays first, others sort by surname', () => {
  for (const lang of ['en', 'es']) {
    const people = loadCollection('people', lang);
    const ids = people.map(p => p.id);
    assert.strictEqual(ids[0], 'bhaktivedanta-swami', `${lang}: expected bhaktivedanta-swami first, got ${ids[0]}`);
    assert.strictEqual(ids[1], 'abhinavagupta', `${lang}: expected abhinavagupta second, got ${ids[1]}`);

    const idx = id => ids.indexOf(id);
    // Surname placements
    assert.ok(idx('aryabhata') < idx('annie-besant') && idx('annie-besant') < idx('bhaktisiddhanta'), `${lang}: Besant under B`);
    assert.ok(idx('bhaskaracharya') < idx('jagadish-bose') && idx('jagadish-bose') < idx('brahmagupta'), `${lang}: Bose under B`);
    assert.ok(idx('caraka') < idx('ts-eliot') && idx('ts-eliot') < idx('william-jones'), `${lang}: Eliot under E`);
    assert.ok(idx('ts-eliot') < idx('william-jones') && idx('william-jones') < idx('kalidasa'), `${lang}: Jones under J`);
    assert.ok(idx('madhvacharya') < idx('max-muller') && idx('max-muller') < idx('oppenheimer'), `${lang}: Müller under M`);
    assert.ok(idx('max-muller') < idx('oppenheimer') && idx('oppenheimer') < idx('panini'), `${lang}: Oppenheimer under O`);
    assert.ok(idx('rupa-gosvami') < idx('adi-shankara') && idx('adi-shankara') < idx('sankaradeva'), `${lang}: Śaṅkara under S`);
    assert.ok(idx('sankaradeva') < idx('schrodinger') && idx('schrodinger') < idx('sushruta'), `${lang}: Schrödinger under S`);
    assert.ok(idx('sushruta') < idx('nikola-tesla') && idx('nikola-tesla') < idx('tyagaraja'), `${lang}: Tesla under T`);
  }
});

test('Dialogues (EN & ES): philosophers sort by surname / primary name', () => {
  const enIds = loadCollection('dialogues', 'en').map(d => d.id);
  const esIds = loadCollection('dialogues', 'es').map(d => d.id);

  assert.deepStrictEqual(enIds.slice(0, 5), [
    'samuel-alexander', 'thomas-aquinas', 'aristotle', 'augustine', 'francis-bacon',
  ]);
  assert.deepStrictEqual(esIds.slice(0, 5), [
    'augustine', 'samuel-alexander', 'thomas-aquinas', 'aristotle', 'francis-bacon',
  ]);

  for (const [lang, ids] of [['en', enIds], ['es', esIds]]) {
    const idx = id => ids.indexOf(id);
    assert.ok(idx('darwin') < idx('descartes') && idx('descartes') < idx('dewey'), `${lang}: D order`);
    assert.ok(idx('duns-scotus') < idx('emerson') && idx('emerson') < idx('fichte'), `${lang}: E/F order`);
    assert.ok(idx('fichte') < idx('freud') && idx('freud') < idx('hegel'), `${lang}: F/H order`);
    assert.ok(idx('hegel') < idx('thomas-hobbes') && idx('thomas-hobbes') < idx('hume'), `${lang}: H order`);
    assert.ok(idx('huxley') < idx('william-james') && idx('william-james') < idx('jung'), `${lang}: J order`);
    assert.ok(idx('jung') < idx('kant') && idx('kant') < idx('kierkegaard'), `${lang}: K order`);
    assert.ok(idx('sartre') < idx('schopenhauer') && idx('schopenhauer') < idx('socrates'), `${lang}: S order`);
    assert.ok(idx('socrates') < idx('spinoza'), `${lang}: Spinoza last`);
  }
});
