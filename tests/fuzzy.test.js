// node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { score, scoreBody, extractSnippet, searchDocs } = require(process.env.FUZZY_IMPL || '../public/js/fuzzy.js');

const finds = (q, text) => assert.ok(score(q, text) > 0, `"${q}" should find "${text}"`);
const misses = (q, text) => assert.strictEqual(score(q, text), 0, `"${q}" should not find "${text}"`);

test('plain ASCII finds Sanskrit with diacritics', () => {
  finds('siva', 'Śiva');
  finds('shiva', 'Śiva');
  finds('krishna', 'Kṛṣṇa');
  finds('krsna', 'Kṛṣṇa');
  finds('rig veda', 'Ṛg Veda');
  finds('rigveda', 'Ṛg Veda');
  finds('chaitanya', 'Caitanya Mahāprabhu');
  finds('arthasastra', 'Arthaśāstra');
  finds('arthashastra', 'Arthaśāstra');
  finds('ayurveda', 'Āyurveda');
  finds('panini', 'Pāṇini');
  finds('jyotisa', 'Jyotiṣa');
  finds('kurukshetra', 'Kurukṣetra');
  finds('varanasi', 'Vārāṇasī');
  finds('vastu', 'Vāstu City Planning');
  finds('vastu', 'Vāṣṭu');
});

test('typing with diacritics also works', () => {
  finds('Āyurveda', 'Ayurveda — the science of life');
  finds('śiva', 'Shiva temple');
});

test('typos are tolerated', () => {
  finds('ayurvda', 'Āyurveda');
  finds('varanassi', 'Vārāṇasī');
  finds('bhagavad gitta', 'Bhagavad-gītā');
  finds('mahabarata', 'Mahābhārata');
});

test('partial words while typing', () => {
  finds('ayur', 'Āyurveda');
  finds('bhaga', 'Bhagavad-gītā');
});

test('unrelated words do not match', () => {
  misses('chess', 'Āyurveda');
  misses('zero', 'Kṛṣṇa');
  misses('xyz', 'Vārāṇasī');
});

test('Sanskrit transliteration variants (w/v, ee/i, oo/u, Ravana)', () => {
  finds('ravana', 'Rāvaṇa');
  finds('dwaraka', 'Dvārakā');
  finds('swami', 'Svāmī');
  finds('swastika', 'Svastika');
  finds('geeta', 'Bhagavad-gītā');
  finds('sootra', 'Yoga Sūtra');
});

test('scoreBody finds Ravana in body without substring noise like rama in drama', () => {
  const lankaBody = 'The island kingdom of Rāvaṇa, described in the Rāmāyaṇa as a golden citadel. Rāvaṇa was a master of the Vedas.';
  const dramaBody = 'Classical Sanskrit drama and grammar follow systematic rules.';
  assert.ok(scoreBody('ravana', lankaBody) > 1.5, 'ravana must match Rāvaṇa in body');
  assert.strictEqual(scoreBody('rama', dramaBody), 0, 'rama must not falsely match drama or grammar');
  assert.ok(scoreBody('rigveda', 'Hymns of the Ṛg Veda preserved orally.') > 0, 'rigveda must match Ṛg Veda');
});

test('extractSnippet highlights matched diacritic term and escapes HTML', () => {
  const snip = extractSnippet('ravana', 'The island kingdom of Rāvaṇa & his fortress in Laṅkā.');
  assert.ok(snip.includes('<mark>Rāvaṇa</mark>'), `expected highlighted Rāvaṇa, got: ${snip}`);
  assert.ok(snip.includes('&amp;'), 'snippet must escape HTML');
});

test('searchDocs ranks frequent/title hits above incidental body mentions', () => {
  const docs = [
    { id: '1', name: 'Logic', tagline: 'Formal reasoning', aliases: '', body: 'Even Rāvaṇa appears once in a debate example.' },
    { id: '2', name: 'Laṅkā', tagline: 'The island kingdom', aliases: '', body: 'Rāvaṇa ruled Laṅkā. Rāvaṇa abducted Sītā. Rāvaṇa mastered the Vedas.' },
  ];
  const hits = searchDocs(docs, 'ravana');
  assert.strictEqual(hits.length, 2);
  assert.strictEqual(hits[0].document.id, '2');
  assert.ok(hits[0].snippet.includes('<mark>Rāvaṇa</mark>'));
});
