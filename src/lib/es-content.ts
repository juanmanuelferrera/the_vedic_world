import { getCollection, type CollectionEntry } from 'astro:content';

export type EsMirrorCol = 'places_es' | 'disciplines_es' | 'people_es' | 'dialogues_es';

export async function getEsMap<C extends EsMirrorCol>(col: C): Promise<Map<string, CollectionEntry<C>>> {
  const map = new Map<string, CollectionEntry<C>>();
  for (const e of await getCollection(col)) {
    const slug = e.id.replace(/\.md$/, '').split('/').pop()!;
    map.set(slug, e);
  }
  return map;
}

export function mergeEsData<T extends Record<string, any>>(enData: T, esData?: Record<string, any>): T {
  if (!esData) return enData;
  const merged: Record<string, any> = { ...enData };
  for (const [k, v] of Object.entries(esData)) {
    if (v !== undefined) merged[k] = v;
  }
  return merged as T;
}
