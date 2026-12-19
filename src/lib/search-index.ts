import { getCollection } from 'astro:content';
import { getEsMap, mergeEsData } from './es-content';
import philosophyQuestionsEn from '../data/philosophy-questions.json';
import philosophyQuestionsEs from '../data/philosophy-questions-es.json';
import philosophyPerspectivesEn from '../data/philosophy-perspectives.json';
import philosophyPerspectivesEs from '../data/philosophy-perspectives-es.json';

export interface SearchDoc {
  id: string;
  cardId: string;
  collection: 'discipline' | 'place' | 'person' | 'dialogue' | 'question';
  name: string;
  aliases: string;
  tagline: string;
  body: string;
  url: string;
  image: string;
  connCount: number;
}

export function stripMarkdown(md: string | undefined): string {
  if (!md) return '';
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/[*_`~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripHtml(html: string | undefined): string {
  if (!html) return '';
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function collectAliases(data: any): string {
  const parts: string[] = [];
  if (data.transliteration) parts.push(String(data.transliteration));
  if (Array.isArray(data.also_known_as)) parts.push(...data.also_known_as.map(String));
  if (data.tradition) parts.push(String(data.tradition));
  if (data.central_question) parts.push(String(data.central_question));
  if (data.vedic_concept) parts.push(String(data.vedic_concept));
  if (data.world_first) parts.push(String(data.world_first));
  if (Array.isArray(data.works)) {
    for (const w of data.works) {
      parts.push(typeof w === 'string' ? w : w?.title ? String(w.title) : '');
    }
  }
  return parts.filter(Boolean).join(' · ');
}

export async function buildSearchIndex(lang: 'en' | 'es'): Promise<SearchDoc[]> {
  const isEs = lang === 'es';
  const prefix = isEs ? '/es' : '';

  const [places, disciplines, people, dialogues] = await Promise.all([
    getCollection('places'),
    getCollection('disciplines'),
    getCollection('people'),
    getCollection('dialogues'),
  ]);

  const [pEs, dEs, peEs, diEs] = isEs
    ? await Promise.all([
        getEsMap('places_es'),
        getEsMap('disciplines_es'),
        getEsMap('people_es'),
        getEsMap('dialogues_es'),
      ])
    : [new Map(), new Map(), new Map(), new Map()];

  const mapEntry = (
    kind: 'discipline' | 'place' | 'person' | 'dialogue',
    e: any,
    esEntry?: any,
  ): SearchDoc => {
    const data = isEs ? mergeEsData(e.data, esEntry?.data) : e.data;
    const rawBody = isEs ? (esEntry?.body ?? e.body ?? '') : (e.body ?? '');
    const tagline = isEs ? (data.tagline_es ?? data.tagline ?? '') : (data.tagline ?? '');
    const conns = Array.isArray((e.data as any).connections) ? (e.data as any).connections.length : 0;
    return {
      id: `${kind}/${e.data.id}`,
      cardId: `${kind}-${e.data.id}`,
      collection: kind,
      name: data.name,
      aliases: collectAliases(data),
      tagline,
      body: stripMarkdown(rawBody),
      url: `${prefix}/${kind}/${e.data.id}`,
      image: e.data.image ?? '',
      connCount: conns,
    };
  };

  const questions = (isEs ? philosophyQuestionsEs : philosophyQuestionsEn) as Array<{
    id: string;
    q: string;
    plain: string;
    section: string;
  }>;
  const perspectives = (isEs ? philosophyPerspectivesEs : philosophyPerspectivesEn) as Record<
    string,
    Record<string, string>
  >;

  const questionDocs: SearchDoc[] = questions.map(q => {
    const persp = perspectives[q.id];
    const perspText = persp
      ? Object.values(persp)
          .map(v => stripHtml(v))
          .join(' ')
      : '';
    return {
      id: `question/${q.id}`,
      cardId: `question-${q.id}`,
      collection: 'question',
      name: q.q,
      aliases: q.section,
      tagline: q.plain.slice(0, 140),
      body: `${q.plain} ${perspText}`.trim(),
      url: `${prefix}/philosophy/${q.id}`,
      image: '',
      connCount: 0,
    };
  });

  return [
    ...disciplines.filter(e => !e.data.draft).map(e => mapEntry('discipline', e, dEs.get(e.data.id))),
    ...places.filter(e => !e.data.draft).map(e => mapEntry('place', e, pEs.get(e.data.id))),
    ...people.filter(e => !e.data.draft).map(e => mapEntry('person', e, peEs.get(e.data.id))),
    ...dialogues.filter(e => !e.data.draft).map(e => mapEntry('dialogue', e, diEs.get(e.data.id))),
    ...questionDocs,
  ];
}
