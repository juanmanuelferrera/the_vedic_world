const test = require('node:test');
const assert = require('node:assert');
const { nextTopic, graphFromJSON } = require('../public/js/journey.js');

// a person page with no `connections`, only typed links (resolved into neighbors)
const g = graphFromJSON([
  ['/person/aryabhata', 'Āryabhaṭa', 'person', ['/discipline/astronomy', '/discipline/mathematics', '/place/varanasi']],
  ['/discipline/astronomy', 'Astronomy', 'discipline', ['/discipline/mathematics', '/discipline/jyotisa', '/person/aryabhata']],
  ['/discipline/mathematics', 'Mathematics', 'discipline', ['/discipline/astronomy', '/person/aryabhata', '/discipline/grammar']],
  ['/discipline/jyotisa', 'Jyotiṣa', 'discipline', ['/discipline/astronomy']],
  ['/place/varanasi', 'Vārāṇasī', 'place', ['/person/aryabhata']],
  ['/discipline/grammar', 'Grammar', 'discipline', ['/discipline/mathematics', '/discipline/oral-tradition', '/discipline/sanskrit']],
  ['/discipline/oral-tradition', 'Oral tradition', 'discipline', ['/discipline/grammar']],
  ['/discipline/sanskrit', 'Sanskrit', 'discipline', ['/discipline/grammar']],
  ['/dialogue/plato', 'Plato', 'dialogue', []],
]);

test('a person page is no longer a dead end', () => {
  assert.equal(nextTopic(g, '/person/aryabhata', []).url, '/discipline/astronomy');
});

test('skips visited neighbours', () => {
  assert.equal(nextTopic(g, '/person/aryabhata', ['/discipline/astronomy']).url, '/discipline/mathematics');
});

test('prefers the neighbour most tied to what was already read', () => {
  // from Astronomy: Mathematics is linked to the visited Āryabhaṭa, Jyotiṣa is not
  assert.equal(nextTopic(g, '/discipline/astronomy', ['/person/aryabhata']).url, '/discipline/mathematics');
});

test('dead-end fallback picks the topic related to the journey, not the biggest hub', () => {
  // Jyotiṣa's only neighbour is visited; the related unread topic is Mathematics (2 links to the path),
  // not Grammar (3 neighbours, the bigger hub, but 0 links to the path).
  const r = nextTopic(g, '/discipline/jyotisa', ['/discipline/astronomy', '/person/aryabhata']);
  assert.deepEqual(r, { url: '/discipline/mathematics', via: 'related' });
});

test('returns null when nothing unread is related', () => {
  assert.equal(nextTopic(g, '/dialogue/plato', []), null);
});
