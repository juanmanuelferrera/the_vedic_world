// Topic graph for the Journey: every relation an article declares, in one place.
//
// An article can point to others through several frontmatter fields:
//   connections (any collection), disciplines, people, places,
//   origin_places, key_figures (typed).
// The journey used to read `connections` only, which left people and most
// places as dead ends and kept each collection an island. Here all fields are
// resolved to URLs and every edge is also followed backwards, so an article
// that nobody lists in `connections` can still be reached from the articles
// it points to.
import { getCollection } from 'astro:content';

export type TopicNode = {
  url: string;
  name: string;
  collection: 'discipline' | 'place' | 'person' | 'dialogue';
  neighbors: string[]; // ordered: own connections, own typed links, then backlinks
};

// Changes on every build, so cached copies in the browser are refreshed.
export const BUILD_ID = Date.now().toString(36);

const COLLECTIONS = [
  ['disciplines', 'discipline'],
  ['places', 'place'],
  ['people', 'person'],
  ['dialogues', 'dialogue'],
] as const;

type Kind = (typeof COLLECTIONS)[number][1];

let cache: Map<string, TopicNode> | null = null;

export async function buildTopicGraph(): Promise<Map<string, TopicNode>> {
  if (cache) return cache;

  const entries: { id: string; kind: Kind; data: any }[] = [];
  for (const [col, kind] of COLLECTIONS) {
    for (const e of await getCollection(col)) {
      if (!e.data.draft) entries.push({ id: e.data.id, kind, data: e.data });
    }
  }

  const byKind = new Map<string, string>(); // `${kind}:${id}` -> url
  const anyKind = new Map<string, string[]>(); // id -> urls
  for (const e of entries) {
    const url = `/${e.kind}/${e.id}`;
    byKind.set(`${e.kind}:${e.id}`, url);
    anyKind.set(e.id, [...(anyKind.get(e.id) ?? []), url]);
  }
  const typed = (kind: Kind, ids: unknown) =>
    (Array.isArray(ids) ? ids : [])
      .map(id => byKind.get(`${kind}:${String(id)}`))
      .filter((u): u is string => !!u);
  const untyped = (own: Kind, ids: unknown) =>
    (Array.isArray(ids) ? ids : [])
      .map(id => byKind.get(`${own}:${String(id)}`) ?? anyKind.get(String(id))?.[0])
      .filter((u): u is string => !!u);

  // key_figures holds display names ("Ādi Śaṅkarācārya", "Bhāskara II"), not ids:
  // match them to people by name or also_known_as, ignoring diacritics and case.
  const fold = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const personByName = new Map<string, string>();
  for (const e of entries) {
    if (e.kind !== 'person') continue;
    for (const n of [e.data.name, ...(e.data.also_known_as ?? [])]) personByName.set(fold(String(n)), `/person/${e.id}`);
  }
  const figures = (names: unknown) =>
    (Array.isArray(names) ? names : [])
      .map(n => byKind.get(`person:${String(n)}`) ?? personByName.get(fold(String(n))))
      .filter((u): u is string => !!u);

  const forward = new Map<string, string[]>();
  for (const e of entries) {
    const d = e.data;
    forward.set(`/${e.kind}/${e.id}`, [
      ...untyped(e.kind, d.connections),
      ...typed('discipline', d.disciplines),
      ...figures(d.key_figures),
      ...typed('person', d.people),
      ...typed('place', d.origin_places),
      ...typed('place', d.places),
    ]);
  }

  const back = new Map<string, string[]>();
  for (const [from, tos] of forward) {
    for (const to of tos) back.set(to, [...(back.get(to) ?? []), from]);
  }

  const graph = new Map<string, TopicNode>();
  for (const e of entries) {
    const url = `/${e.kind}/${e.id}`;
    const neighbors = [...new Set([...(forward.get(url) ?? []), ...(back.get(url) ?? [])])]
      .filter(u => u !== url);
    graph.set(url, { url, name: e.data.name, collection: e.kind, neighbors });
  }
  cache = graph;
  return graph;
}
