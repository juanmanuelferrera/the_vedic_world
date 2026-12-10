export type Lang = 'en' | 'es';

export const ui = {
  en: {
    'nav.explore': 'Explore',
    'nav.map': 'The Map',
    'explore.title': 'Explore',
    'explore.search': 'Search topics…',
    'explore.stats.topics': 'topics',
    'explore.stats.places': 'places',
    'explore.stats.disciplines': 'disciplines',
    'explore.stats.people': 'people',
    'section.disciplines': 'Disciplines',
    'section.places': 'Places',
    'section.people': 'People',
    'article.breadcrumb.explore': '← Explore',
    'article.connections': 'Connected topics',
    'article.world_first': 'First in world history',
    'article.also_known_as': 'Also known as',
    'article.works': 'Key works',
    'article.dates': 'Dates',
    'article.vedic_sources': 'Vedic sources',
    'article.section.disciplines': 'discipline',
    'article.section.places': 'place',
    'article.section.people': 'person',
    'badge.first_history': 'First in history',
    'lang.switch': 'ES',
    'filter.all': 'All',
    'filter.world_firsts': '★ World Firsts',
    'filter.no_results': 'No topics found.',
    'filter.match': 'match',
    'filter.of': 'of',
  },
  es: {
    'nav.explore': 'Explorar',
    'nav.map': 'El Mapa',
    'explore.title': 'Explorar',
    'explore.search': 'Buscar temas…',
    'explore.stats.topics': 'temas',
    'explore.stats.places': 'lugares',
    'explore.stats.disciplines': 'disciplinas',
    'explore.stats.people': 'personas',
    'section.disciplines': 'Disciplinas',
    'section.places': 'Lugares',
    'section.people': 'Personas',
    'article.breadcrumb.explore': '← Explorar',
    'article.connections': 'Temas relacionados',
    'article.world_first': 'Primera vez en la historia',
    'article.also_known_as': 'También conocido como',
    'article.works': 'Obras principales',
    'article.dates': 'Fechas',
    'article.vedic_sources': 'Fuentes védicas',
    'article.section.disciplines': 'disciplina',
    'article.section.places': 'lugar',
    'article.section.people': 'persona',
    'badge.first_history': 'Primero en la historia',
    'lang.switch': 'EN',
    'filter.all': 'Todos',
    'filter.world_firsts': '★ Primeros en la historia',
    'filter.no_results': 'No se encontraron temas.',
    'filter.match': 'coinciden',
    'filter.of': 'de',
  },
} as const;

export function t(lang: Lang, key: keyof typeof ui.en): string {
  return ui[lang][key] ?? ui.en[key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first === 'es') return 'es';
  return 'en';
}

export function localePath(lang: Lang, path: string): string {
  if (lang === 'es') return `/es${path}`;
  return path;
}
