// Journey: choose the next article from the full topic graph.
// Pure functions; loaded in the browser as window.vwJourney and in Node tests via require().
//
// graph: Map url -> { url, name, collection, neighbors: [url, ...] }
//   neighbors are ordered: the article's own links first, then backlinks.
// path: urls already visited, oldest first (without the /es prefix).
(function (root) {
  // Topics already read that `url` is linked to: how well it follows on from the journey so far.
  function overlap(graph, url, visited) {
    const node = graph.get(url);
    if (!node) return 0;
    let n = 0;
    for (const v of node.neighbors) if (visited.has(v)) n++;
    return n;
  }

  function nextTopic(graph, current, path) {
    const visited = new Set(path);
    visited.add(current);
    const here = graph.get(current);

    // 1. A direct neighbour of this article. Among them, prefer the one most tied to
    //    what has already been read; ties keep the article's own order of links.
    if (here) {
      let best = null, bestScore = -1;
      here.neighbors.forEach((url, i) => {
        if (visited.has(url) || !graph.has(url)) return;
        const score = overlap(graph, url, visited) * 1000 - i;
        if (score > bestScore) { best = url; bestScore = score; }
      });
      if (best) return { url: best, via: 'link' };
    }

    // 2. Dead end: the unread article sharing most links with the whole journey,
    //    not simply the most-linked article on the site.
    let best = null, bestScore = 0;
    for (const url of graph.keys()) {
      if (visited.has(url)) continue;
      const score = overlap(graph, url, visited);
      if (score > bestScore) { best = url; bestScore = score; }
    }
    return best ? { url: best, via: 'related' } : null;
  }

  // Compact JSON ([[url, name, collection, neighbors], ...]) -> Map
  function graphFromJSON(topics) {
    const g = new Map();
    for (const [url, name, collection, neighbors] of topics) g.set(url, { url, name, collection, neighbors });
    return g;
  }

  const api = { nextTopic, graphFromJSON, overlap };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.vwJourney = api;
})(typeof window !== 'undefined' ? window : globalThis);
