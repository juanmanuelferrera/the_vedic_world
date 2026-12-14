/* Fuzzy search shared by the home page and /explore (EN and ES).
   - Diacritics are folded: Śiva → siva, Kṛṣṇa → krsna, Ṛg → rg.
   - Common ASCII spellings of Sanskrit are folded the same way on both sides:
     sh → s (Shiva), ch → c (Chaitanya), ri → r (Krishna, Rig), aa → a.
   - Spaces and hyphens are optional: "rigveda" finds "Ṛg Veda".
   - Typos are tolerated: 1 edit for words of 4–6 letters, 2 for longer ones. */
(function (g) {
  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ᷀-᷿]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/sh/g, 's')
      .replace(/ch/g, 'c')
      .replace(/ri/g, 'r')
      .replace(/aa/g, 'a')
      .trim()
      .replace(/\s+/g, ' ');
  }

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let rowMin = i;
      for (let j = 1; j <= b.length; j++) {
        const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        cur.push(v);
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }

  /* Score of one query against one text: 0 = no match.
     Every query word must match (exact substring 1, fuzzy 0.6). */
  function score(query, text) {
    const q = normalize(query);
    if (!q) return 0;
    const t = normalize(text);
    const compact = t.replace(/ /g, '');
    if (compact.includes(q.replace(/ /g, ''))) return 1 + q.split(' ').length;
    const words = t.split(' ');
    let total = 0;
    for (const tok of q.split(' ')) {
      if (compact.includes(tok)) { total += 1; continue; }
      if (tok.length < 4) return 0;
      const max = tok.length >= 7 ? 2 : 1;
      let hit = false;
      for (const w of words) {
        // compare against the whole word and against its prefix (search-as-you-type)
        if (lev(tok, w, max) <= max || (w.length > tok.length && lev(tok, w.slice(0, tok.length), max) <= max)) {
          hit = true; break;
        }
      }
      if (!hit) return 0;
      total += 0.6;
    }
    return total;
  }

  const api = { normalize, score };
  g.vwFuzzy = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
