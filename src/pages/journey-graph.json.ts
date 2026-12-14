import type { APIRoute } from 'astro';
import { buildTopicGraph, BUILD_ID } from '../lib/topic-graph';

// Compact graph for the Journey bar: { build, topics: [[url, name, collection, [neighbor urls]]] }
export const GET: APIRoute = async () => {
  const graph = await buildTopicGraph();
  const topics = [...graph.values()].map(t => [t.url, t.name, t.collection, t.neighbors]);
  return new Response(JSON.stringify({ build: BUILD_ID, topics }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
