// node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = join(__dirname, '..');

function loadTsModule(relPath) {
  const src = readFileSync(join(root, relPath), 'utf8');
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  const fn = vm.runInNewContext(`(function(exports, require, module) {\n${outputText}\n})`);
  fn(mod.exports, require, mod);
  return mod.exports;
}

const timeline = loadTsModule('src/lib/map-timeline.ts');
const entities = loadTsModule('src/data/map-entities.ts');

function nonDraftIds(collection) {
  return readdirSync(join(root, 'src/content', collection))
    .filter(f => f.endsWith('.md'))
    .map(f => readFileSync(join(root, 'src/content', collection, f), 'utf8'))
    .filter(txt => !/^draft:\s*true/m.test(txt))
    .map(txt => txt.match(/^id:\s*["']?([^"'\n]+)/m)[1].trim())
    .sort();
}

const curatedPlaceIds = new Set(
  [...readFileSync(join(root, 'src/data/map-points.ts'), 'utf8').matchAll(/^ {4}id: '([^']+)'/gm)].map(m => m[1]),
);

test('every non-draft place, person, and dialogue has a valid map location', () => {
  const places = nonDraftIds('places');
  const people = nonDraftIds('people');
  const dialogues = nonDraftIds('dialogues');
  const disciplines = new Set(nonDraftIds('disciplines'));

  const missingPlaces = places.filter(id => !curatedPlaceIds.has(id) && !entities.EXTRA_PLACE_META[id]);
  assert.deepStrictEqual(missingPlaces, [], `places missing map metadata: ${missingPlaces.join(', ')}`);

  const missingPeople = people.filter(id => !entities.PEOPLE_COORDS[id]);
  const extraPeople = Object.keys(entities.PEOPLE_COORDS).filter(id => !people.includes(id));
  assert.deepStrictEqual(missingPeople, [], `people missing coordinates: ${missingPeople.join(', ')}`);
  assert.deepStrictEqual(extraPeople, [], `unknown people coordinates: ${extraPeople.join(', ')}`);

  const missingDialogues = dialogues.filter(id => !entities.DIALOGUE_COORDS[id]);
  const extraDialogues = Object.keys(entities.DIALOGUE_COORDS).filter(id => !dialogues.includes(id));
  assert.deepStrictEqual(missingDialogues, [], `dialogues missing coordinates: ${missingDialogues.join(', ')}`);
  assert.deepStrictEqual(extraDialogues, [], `unknown dialogue coordinates: ${extraDialogues.join(', ')}`);

  const badDisciplines = Object.keys(entities.DISCIPLINE_COORDS).filter(id => !disciplines.has(id));
  assert.deepStrictEqual(badDisciplines, [], `unknown discipline coordinates: ${badDisciplines.join(', ')}`);
});

test('all geo-anchored coordinates are within valid lat/lng bounds', () => {
  const all = [
    ...Object.entries(entities.PEOPLE_COORDS),
    ...Object.entries(entities.DIALOGUE_COORDS),
    ...Object.entries(entities.DISCIPLINE_COORDS),
  ];
  assert.ok(all.length >= 80, 'expected at least 80 geo-anchored entities');
  for (const [id, anchor] of all) {
    assert.ok(anchor.lat >= -90 && anchor.lat <= 90, `${id} invalid lat ${anchor.lat}`);
    assert.ok(anchor.lng >= -180 && anchor.lng <= 180, `${id} invalid lng ${anchor.lng}`);
    assert.ok(anchor.location.en.length > 0 && anchor.location.es.length > 0, `${id} missing bilingual location`);
  }
});

test('piecewise sliderToYear is strictly non-decreasing and roundtrips cleanly', () => {
  let prev = -Infinity;
  for (let t = 0; t <= timeline.SLIDER_MAX; t++) {
    const yr = timeline.sliderToYear(t);
    assert.ok(yr >= prev, `sliderToYear(${t})=${yr} < prev ${prev}`);
    assert.notStrictEqual(yr, 0, 'year 0 does not exist');
    prev = yr;
  }
  assert.strictEqual(timeline.sliderToYear(0), -3100);
  assert.strictEqual(timeline.sliderToYear(timeline.SLIDER_MAX), 2026);

  for (const sample of [-3100, -1500, -400, 500, 1500, 1786, 1893, 1968, 2026]) {
    const t = timeline.yearToSlider(sample);
    const back = timeline.sliderToYear(t);
    assert.ok(Math.abs(back - sample) <= 12, `roundtrip drift for ${sample}: got ${back}`);
  }
});

test('entityStateAtYear handles emerging, active, enduring, and short events', () => {
  // Single-year modern event (Chicago 1893) stays visible for scrubbing
  const chicago = { start: 1893, end: 1893, ongoing: false };
  assert.strictEqual(timeline.entityStateAtYear(chicago, 1890), 'hidden');
  assert.strictEqual(timeline.entityStateAtYear(chicago, 1893), 'emerging');
  assert.strictEqual(timeline.entityStateAtYear(chicago, 1900), 'emerging');
  assert.strictEqual(timeline.entityStateAtYear(chicago, 1915), 'active');
  assert.strictEqual(timeline.entityStateAtYear(chicago, 1940), 'hidden');

  // Ongoing ancient city (Varanasi) glows early, then endures to 2026
  const varanasi = { start: -3000, end: 2026, ongoing: true };
  assert.strictEqual(timeline.entityStateAtYear(varanasi, -3050), 'hidden');
  assert.strictEqual(timeline.entityStateAtYear(varanasi, -2950), 'emerging');
  assert.strictEqual(timeline.entityStateAtYear(varanasi, 1968), 'enduring');

  // Pre-3100 origin (Krṣi-śāstra at -7000) appears right at timeline start
  const krsi = { start: -7000, end: 2026, ongoing: true };
  assert.strictEqual(timeline.entityStateAtYear(krsi, -3100), 'emerging');
});

test('declutterCoordinates separates co-located markers so none stack invisibly', () => {
  const athens = [
    { id: 'socrates', kind: 'dialogue', lat: 37.9838, lng: 23.7275 },
    { id: 'plato', kind: 'dialogue', lat: 37.9838, lng: 23.7275 },
    { id: 'aristotle', kind: 'dialogue', lat: 37.9838, lng: 23.7275 },
  ];
  const spread = timeline.declutterCoordinates(athens);
  for (let i = 0; i < spread.length; i++) {
    for (let j = i + 1; j < spread.length; j++) {
      const dist = Math.hypot(spread[i].plotLat - spread[j].plotLat, spread[i].plotLng - spread[j].plotLng);
      assert.ok(dist > 0.35, `co-located markers ${spread[i].id} and ${spread[j].id} too close: ${dist}`);
    }
  }
});

test('formatYear formats BCE, CE, and modern years in EN and ES', () => {
  assert.strictEqual(timeline.formatYear(-400, 'en'), '400 BCE');
  assert.strictEqual(timeline.formatYear(-400, 'es'), '400 a. e. c.');
  assert.strictEqual(timeline.formatYear(499, 'en'), '499 CE');
  assert.strictEqual(timeline.formatYear(499, 'es'), '499 d. e. c.');
  assert.strictEqual(timeline.formatYear(1893, 'en'), '1893');
  assert.strictEqual(timeline.formatYear(1893, 'es'), '1893');
});

test('MapView links floating labels, emerging chips, and panel title to articles', () => {
  const mapView = readFileSync(join(root, 'src/components/MapView.astro'), 'utf8');
  assert.match(mapView, /selectAll\('a\.vw-label-link'\)/, 'floating map labels must be SVG <a> links');
  assert.match(mapView, /\.attr\('href',\s*\(d: PlottedItem\) => d\.href\)/, 'SVG label links must bind item.href');
  assert.match(mapView, /<a class="em-chip" href="\$\{c\.href\}"/, 'emerging chips must be <a> links to article href');
  assert.match(mapView, /<h2 class="panel-title"><a href="\$\{item\.href\}">\$\{item\.name\}<\/a><\/h2>/, 'panel title must link to article');
});
