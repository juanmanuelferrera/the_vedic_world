// node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { score } = require(process.env.FUZZY_IMPL || '../public/js/fuzzy.js');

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
