export type Lang = 'en' | 'es';

export const ui = {
  en: {
    'nav.explore': 'Explore',
    'nav.timeline': 'Timeline',
    'nav.map': 'The Map',
    'nav.home_aria': 'The Vedic World — Home',
    'nav.skip': 'Skip to content',
    'footer.about': 'About',
    'footer.published_by': 'Published by',
    'journey.label': 'Journey',
    'journey.continue': 'Continue →',
    'journey.end': 'End',
    'support.headline': 'Get the site in PDF & ePub.\nSupport if it was useful.',
    'support.sub': 'Pay what you like.',
    'support.buy': 'Get the download →',
    'support.dismiss': 'Not now',
    'support.close': 'Close',
    'explore.title': 'Explore',
    'explore.search': 'Search topics…',
    'explore.stats.topics': 'topics',
    'explore.stats.places': 'places',
    'explore.stats.disciplines': 'disciplines',
    'explore.stats.people': 'people',
    'section.disciplines': 'Disciplines',
    'section.places': 'Places',
    'section.people': 'People',
    'section.dialogues': 'Dialogues',
    'section.philosophy': 'Philosophy',
    'article.breadcrumb.explore': '← Explore',
    'article.connections': 'Connected topics',
    'article.world_first': 'First in world history',
    'article.also_known_as': 'Also known as',
    'article.works': 'Key works',
    'article.dates': 'Dates',
    'article.vedic_sources': 'Vedic sources',
    'article.vedic_concept': 'Vedic concept',
    'article.section.disciplines': 'discipline',
    'article.section.places': 'place',
    'article.section.people': 'person',
    'article.section.dialogues': 'dialogue',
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
    'nav.timeline': 'Cronología',
    'nav.map': 'El Mapa',
    'nav.home_aria': 'The Vedic World — Inicio',
    'nav.skip': 'Ir al contenido',
    'footer.about': 'Acerca de',
    'footer.published_by': 'Publicado por',
    'journey.label': 'Recorrido',
    'journey.continue': 'Continuar →',
    'journey.end': 'Salir',
    'support.headline': 'Descarga el sitio en PDF y ePub.\nApoya si te resultó útil.',
    'support.sub': 'Aporta lo que quieras.',
    'support.buy': 'Descargar edición →',
    'support.dismiss': 'Ahora no',
    'support.close': 'Cerrar',
    'explore.title': 'Explorar',
    'explore.search': 'Buscar temas…',
    'explore.stats.topics': 'temas',
    'explore.stats.places': 'lugares',
    'explore.stats.disciplines': 'disciplinas',
    'explore.stats.people': 'personas',
    'section.disciplines': 'Disciplinas',
    'section.places': 'Lugares',
    'section.people': 'Personas',
    'section.dialogues': 'Diálogos',
    'section.philosophy': 'Filosofía',
    'article.breadcrumb.explore': '← Explorar',
    'article.connections': 'Temas relacionados',
    'article.world_first': 'Primera vez en la historia',
    'article.also_known_as': 'También conocido como',
    'article.works': 'Obras principales',
    'article.dates': 'Fechas',
    'article.vedic_sources': 'Fuentes védicas',
    'article.vedic_concept': 'Concepto védico',
    'article.section.disciplines': 'disciplina',
    'article.section.places': 'lugar',
    'article.section.people': 'persona',
    'article.section.dialogues': 'diálogo',
    'badge.first_history': 'Primero en la historia',
    'lang.switch': 'EN',
    'filter.all': 'Todos',
    'filter.world_firsts': '★ Primeros en la historia',
    'filter.no_results': 'No se encontraron temas.',
    'filter.match': 'coinciden',
    'filter.of': 'de',
  },
} as const;

export const ES_LABELS: Record<string, string> = {
  // Discipline types
  science: 'ciencia',
  art: 'arte',
  philosophy: 'filosofía',
  language: 'lengua',
  'social-system': 'sistema social',
  mathematics: 'matemáticas',
  cosmology: 'cosmología',
  // Place types
  'sacred-city': 'ciudad sagrada',
  university: 'universidad',
  battlefield: 'campo de batalla',
  capital: 'capital',
  'transmission-point': 'punto de transmisión',
  'transmission-site': 'lugar de transmisión',
  archaeological: 'yacimiento arqueológico',
  ashrama: 'āśrama',
  'epic-site': 'lugar épico',
  'epic-city': 'ciudad épica',
  // Regions
  india: 'India',
  'southeast-asia': 'Sudeste Asiático',
  west: 'Occidente',
};

export function labelEs(key: string): string {
  return ES_LABELS[key] ?? key.replace(/-/g, ' ');
}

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
