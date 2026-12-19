/* Fuzzy full-text search shared by Home and /explore (EN and ES).
   - Diacritics & accents are folded: Śiva → siva, Kṛṣṇa → krsna, Rāvaṇa → ravana, Ṛg → rg.
   - Common ASCII spellings of Sanskrit are folded identically on both sides:
     sh → s (Shiva/Upanishad), ch → c (Chaitanya/Chanakya), ri → r (Krishna/Rig),
     aa → a, ee → i (Geeta), oo → u (Sootra), w → v (Dwarka/Swami/Swastika).
   - Spaces and hyphens are optional in titles/compounds: "rigveda" finds "Ṛg Veda".
   - Typos are tolerated: 1 edit for 4–6 letters, 2 for 7+ letters.
   - Full-body scoring ranks exact/frequent/phrase matches cleanly without substring noise,
     and extracts a highlighted context snippet preserving original spelling & diacritics. */
(function (g) {
  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f\u1dc0-\u1dff]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/sh/g, 's')
      .replace(/ch/g, 'c')
      .replace(/ri/g, 'r')
      .replace(/aa/g, 'a')
      .replace(/ee/g, 'i')
      .replace(/oo/g, 'u')
      .replace(/w/g, 'v')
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

  /* Score of one query against a short text (title, tagline, aliases): 0 = no match.
     Every query word must match (exact substring/word 1+, fuzzy 0.6). */
  function score(query, text) {
    const q = normalize(query);
    if (!q) return 0;
    const t = normalize(text);
    if (!t) return 0;
    const qCompact = q.replace(/ /g, '');
    const tCompact = t.replace(/ /g, '');
    const qTokens = q.split(' ');
    if (t === q) return 4 + qTokens.length;
    if (tCompact.includes(qCompact)) {
      // Slightly prefer word-boundary matches over mid-word hits
      const boundary = (' ' + t + ' ').includes(' ' + q + ' ') || t.startsWith(q);
      return (boundary ? 2.2 : 1.1) + qTokens.length;
    }
    const words = t.split(' ');
    let total = 0;
    for (const tok of qTokens) {
      if (tCompact.includes(tok)) { total += 1; continue; }
      if (tok.length < 4) return 0;
      const max = tok.length >= 7 ? 2 : 1;
      let hit = false;
      for (const w of words) {
        if (lev(tok, w, max) <= max || (w.length > tok.length && lev(tok, w.slice(0, tok.length), max) <= max)) {
          hit = true; break;
        }
      }
      if (!hit) return 0;
      total += 0.6;
    }
    return total;
  }

  /* Score a query against a long article body without false mid-word noise
     (e.g. "rama" must not match "drama" or "grammar"). Uses word/prefix/adjacent-pair
     matching plus typo tolerance, boosted by occurrence count and phrase proximity. */
  function scoreBody(query, bodyText) {
    const q = normalize(query);
    if (!q) return 0;
    const t = normalize(bodyText);
    if (!t) return 0;

    const qTokens = q.split(' ');
    const words = t.split(' ');
    let total = 0;

    // Exact phrase bonus for multi-word queries
    if (qTokens.length > 1 && (' ' + t + ' ').includes(' ' + q + ' ')) {
      total += 2.5;
    }

    for (const tok of qTokens) {
      let exactCount = 0;
      let prefixCount = 0;
      let fuzzyHit = false;
      const max = tok.length >= 7 ? 2 : 1;

      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (w === tok) {
          exactCount++;
        } else if (tok.length >= 3 && w.startsWith(tok)) {
          prefixCount++;
        } else if (tok.length >= 6 && i + 1 < words.length && (w + words[i + 1]).startsWith(tok)) {
          // Compound without space in query: "rigveda" → "rg" + "veda"
          exactCount++;
        } else if (!fuzzyHit && exactCount === 0 && prefixCount === 0 && tok.length >= 5) {
          if (lev(tok, w, max) <= max) {
            fuzzyHit = true;
          }
        }
      }

      if (exactCount > 0) {
        total += 1.4 + Math.min(exactCount - 1, 5) * 0.28;
      } else if (prefixCount > 0) {
        total += 0.95 + Math.min(prefixCount - 1, 3) * 0.15;
      } else if (fuzzyHit) {
        total += 0.45;
      } else {
        return 0;
      }
    }

    return total;
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Extract a concise HTML snippet from rawText around the best match for query,
     highlighting the matched word(s) with <mark> while preserving original diacritics. */
  function extractSnippet(query, rawText, maxLen) {
    const limit = maxLen || 155;
    const q = normalize(query);
    if (!q || !rawText) return '';
    const qTokens = q.split(' ').filter(Boolean);
    if (!qTokens.length) return '';

    // Tokenize rawText with character offsets so we can map normalized hits back to raw text
    const rawTokens = [];
    const re = /[A-Za-zÀ-ÖØ-öø-ÿĀ-žḀ-ỿ0-9]+/g;
    let m;
    while ((m = re.exec(rawText)) !== null) {
      rawTokens.push({ raw: m[0], norm: normalize(m[0]), start: m.index, end: m.index + m[0].length });
    }
    if (!rawTokens.length) return '';

    // Find best anchor token in rawText (prefer exact, then prefix, then fuzzy)
    let bestIdx = -1;
    let bestRank = 0;
    for (let i = 0; i < rawTokens.length; i++) {
      const w = rawTokens[i].norm;
      if (!w) continue;
      for (const tok of qTokens) {
        if (w === tok) {
          if (3 > bestRank) { bestRank = 3; bestIdx = i; }
        } else if (tok.length >= 3 && w.startsWith(tok)) {
          if (2 > bestRank) { bestRank = 2; bestIdx = i; }
        } else if (tok.length >= 5 && bestRank < 1) {
          const max = tok.length >= 7 ? 2 : 1;
          if (lev(tok, w, max) <= max) { bestRank = 1; bestIdx = i; }
        }
      }
      if (bestRank === 3) break;
    }

    if (bestIdx === -1) return '';

    const anchor = rawTokens[bestIdx];
    const half = Math.floor(limit / 2);
    let winStart = Math.max(0, anchor.start - half);
    let winEnd = Math.min(rawText.length, anchor.end + half);

    // Snap window to clean word boundaries
    if (winStart > 0) {
      const sp = rawText.indexOf(' ', winStart);
      if (sp !== -1 && sp < anchor.start) winStart = sp + 1;
    }
    if (winEnd < rawText.length) {
      const sp = rawText.lastIndexOf(' ', winEnd);
      if (sp > anchor.end) winEnd = sp;
    }

    // Build highlighted HTML across tokens inside [winStart, winEnd]
    let out = winStart > 0 ? '…' : '';
    let cursor = winStart;
    for (const rt of rawTokens) {
      if (rt.end <= winStart) continue;
      if (rt.start >= winEnd) break;
      const segStart = Math.max(cursor, rt.start);
      if (segStart > cursor) out += escapeHtml(rawText.slice(cursor, segStart));
      const piece = rawText.slice(segStart, Math.min(rt.end, winEnd));
      const matched = qTokens.some(tok => {
        if (!rt.norm) return false;
        if (rt.norm === tok) return true;
        if (tok.length >= 3 && rt.norm.startsWith(tok)) return true;
        if (tok.length >= 5) {
          const max = tok.length >= 7 ? 2 : 1;
          return lev(tok, rt.norm, max) <= max;
        }
        return false;
      });
      out += matched ? `<mark>${escapeHtml(piece)}</mark>` : escapeHtml(piece);
      cursor = Math.min(rt.end, winEnd);
    }
    if (cursor < winEnd) out += escapeHtml(rawText.slice(cursor, winEnd));
    if (winEnd < rawText.length) out += '…';
    return out;
  }

  /* Unified multi-field scorer for search-index.json documents */
  function scoreDoc(doc, query) {
    const sName = score(query, doc.name || '');
    const sAlias = doc.aliases ? score(query, doc.aliases) : 0;
    const sTag = score(query, doc.tagline || '');
    const sBody = doc.body ? scoreBody(query, doc.body) : 0;
    const total = 6 * sName + 4.5 * sAlias + 3 * sTag + 1.2 * sBody;
    return { total, inBodyOnly: total > 0 && sName === 0 && sTag === 0 };
  }

  function searchDocs(all, query, limit) {
    const hits = [];
    for (const doc of all) {
      const { total, inBodyOnly } = scoreDoc(doc, query);
      if (total > 0) {
        hits.push({
          document: doc,
          s: total,
          snippet: inBodyOnly || (doc.body && scoreBody(query, doc.body) > 0)
            ? extractSnippet(query, doc.body || doc.tagline || '', 150)
            : '',
        });
      }
    }
    hits.sort((a, b) => b.s - a.s);
    return typeof limit === 'number' ? hits.slice(0, limit) : hits;
  }

  const api = { normalize, score, scoreBody, extractSnippet, scoreDoc, searchDocs };
  g.vwFuzzy = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
