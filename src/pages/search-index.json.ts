import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const [places, disciplines, people, dialogues] = await Promise.all([
    getCollection('places'),
    getCollection('disciplines'),
    getCollection('people'),
    getCollection('dialogues'),
  ]);

  const docs = [
    ...disciplines.filter(e => !e.data.draft).map(e => ({
      id: `discipline/${e.data.id}`,
      collection: 'discipline',
      name: e.data.name,
      tagline: e.data.tagline,
      body: (e.body ?? '').slice(0, 1200),
      url: `/discipline/${e.data.id}`,
      image: e.data.image ?? '',
      connCount: (e.data.connections ?? []).length,
    })),
    ...places.filter(e => !e.data.draft).map(e => ({
      id: `place/${e.data.id}`,
      collection: 'place',
      name: e.data.name,
      tagline: e.data.tagline,
      body: (e.body ?? '').slice(0, 1200),
      url: `/place/${e.data.id}`,
      image: e.data.image ?? '',
      connCount: (e.data.connections ?? []).length,
    })),
    ...people.filter(e => !e.data.draft).map(e => ({
      id: `person/${e.data.id}`,
      collection: 'person',
      name: e.data.name,
      tagline: e.data.tagline,
      body: (e.body ?? '').slice(0, 1200),
      url: `/person/${e.data.id}`,
      image: e.data.image ?? '',
      connCount: (e.data.connections ?? []).length,
    })),
    ...dialogues.filter(e => !e.data.draft).map(e => ({
      id: `dialogue/${e.data.id}`,
      collection: 'dialogue',
      name: e.data.name,
      tagline: e.data.tagline,
      body: (e.body ?? '').slice(0, 1200),
      url: `/dialogue/${e.data.id}`,
      image: e.data.image ?? '',
      connCount: (e.data.connections ?? []).length,
    })),
  ];

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
