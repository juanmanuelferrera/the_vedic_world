import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getEsMap, mergeEsData } from '../../lib/es-content';

export const GET: APIRoute = async () => {
  const [places, disciplines, people, dialogues, pEs, dEs, peEs, diEs] = await Promise.all([
    getCollection('places'),
    getCollection('disciplines'),
    getCollection('people'),
    getCollection('dialogues'),
    getEsMap('places_es'),
    getEsMap('disciplines_es'),
    getEsMap('people_es'),
    getEsMap('dialogues_es'),
  ]);

  const mapEntry = (kind: string, e: any, esEntry?: any) => {
    const data = mergeEsData(e.data, esEntry?.data);
    const body = esEntry?.body ?? e.body ?? '';
    return {
      id: `${kind}/${e.data.id}`,
      collection: kind,
      name: data.name,
      tagline: data.tagline_es ?? data.tagline,
      body: body.slice(0, 1200),
      url: `/es/${kind}/${e.data.id}`,
      image: e.data.image ?? '',
      connCount: (e.data.connections ?? []).length,
    };
  };

  const docs = [
    ...disciplines.filter(e => !e.data.draft).map(e => mapEntry('discipline', e, dEs.get(e.data.id))),
    ...places.filter(e => !e.data.draft).map(e => mapEntry('place', e, pEs.get(e.data.id))),
    ...people.filter(e => !e.data.draft).map(e => mapEntry('person', e, peEs.get(e.data.id))),
    ...dialogues.filter(e => !e.data.draft).map(e => mapEntry('dialogue', e, diEs.get(e.data.id))),
  ];

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
