import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const [disciplines, places, people, dialogues] = await Promise.all([
    getCollection('disciplines'),
    getCollection('places'),
    getCollection('people'),
    getCollection('dialogues'),
  ]);

  const topics = [
    ...disciplines.filter(d => !d.data.draft).map(d => ({
      id: `discipline-${d.data.id}`,
      slug: d.data.id,
      name: d.data.name,
      tagline: d.data.tagline,
      collection: 'disciplines',
      url: `https://vedicworld.vedabase.cc/discipline/${d.data.id}`,
      connections: d.data.connections ?? [],
    })),
    ...places.filter(p => !p.data.draft).map(p => ({
      id: `place-${p.data.id}`,
      slug: p.data.id,
      name: p.data.name,
      tagline: p.data.tagline,
      collection: 'places',
      url: `https://vedicworld.vedabase.cc/place/${p.data.id}`,
      connections: p.data.connections ?? [],
    })),
    ...people.filter(p => !p.data.draft).map(p => ({
      id: `person-${p.data.id}`,
      slug: p.data.id,
      name: p.data.name,
      tagline: p.data.tagline,
      collection: 'people',
      url: `https://vedicworld.vedabase.cc/person/${p.data.id}`,
      connections: p.data.connections ?? [],
    })),
    ...dialogues.filter(d => !d.data.draft).map(d => ({
      id: `dialogue-${d.data.id}`,
      slug: d.data.id,
      name: d.data.name,
      tagline: d.data.tagline,
      collection: 'dialogues',
      url: `https://vedicworld.vedabase.cc/dialogue/${d.data.id}`,
      connections: d.data.connections ?? [],
    })),
  ];

  return new Response(JSON.stringify({ topics, total: topics.length, updated: new Date().toISOString() }), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
