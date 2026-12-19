// Pure geo-temporal utilities for the interactive Map timeline slider.
// Shared between the browser map script and Node unit tests.

export type MapEntityKind = 'place' | 'person' | 'dialogue' | 'discipline';

export type MapLayerId =
  | 'mahabharata'
  | 'ramayana'
  | 'transmission'
  | 'knowledge'
  | 'people'
  | 'dialogues'
  | 'disciplines';

export interface MapTimelineItem {
  id: string;
  key: string; // e.g. 'places/varanasi', 'people/panini'
  kind: MapEntityKind;
  layer: MapLayerId;
  color: string;
  lat: number;
  lng: number;
  name: string;
  location: string;
  period: string;
  summary: string;
  detail: string;
  tag: string;
  href: string;
  start: number;
  end: number;
  ongoing: boolean;
}

export interface TimelineSegment {
  id: string;
  tStart: number; // 0..1000
  tEnd: number;   // 0..1000
  yearStart: number;
  yearEnd: number;
  label: { en: string; es: string };
  title: { en: string; es: string };
  jumpYear: number;
}

// Piecewise non-linear slider scale aligned with TIMELINE_BANDS so dense modern
// centuries get generous scrub room alongside the 4,000-year ancient arc.
export const SLIDER_MAX = 1000;

export const TIMELINE_SEGMENTS: TimelineSegment[] = [
  {
    id: 'vedic-origins',
    tStart: 0,
    tEnd: 180,
    yearStart: -3100,
    yearEnd: -1000,
    label: { en: '3100–1000 BCE', es: '3100–1000 a. e. c.' },
    title: {
      en: 'Origins, Indus-Sarasvatī & Epics',
      es: 'Orígenes, Indo-Sarasvatī y epopeyas',
    },
    jumpYear: -1500,
  },
  {
    id: 'sutras-classical',
    tStart: 180,
    tEnd: 360,
    yearStart: -1000,
    yearEnd: 0,
    label: { en: '1000–1 BCE', es: '1000–1 a. e. c.' },
    title: {
      en: 'Upaniṣads, Sūtras & Greek Parallels',
      es: 'Upaniṣads, sūtras y paralelos griegos',
    },
    jumpYear: -400,
  },
  {
    id: 'classical-synthesis',
    tStart: 360,
    tEnd: 580,
    yearStart: 0,
    yearEnd: 1200,
    label: { en: '1–1199 CE', es: '1–1199 d. e. c.' },
    title: {
      en: 'Classical Synthesis & Gupta Science',
      es: 'Síntesis clásica y ciencia gupta',
    },
    jumpYear: 500,
  },
  {
    id: 'renaissance',
    tStart: 580,
    tEnd: 760,
    yearStart: 1200,
    yearEnd: 1750,
    label: { en: '1200–1749', es: '1200–1749' },
    title: {
      en: 'Kerala Calculus & Vaiṣṇava Renaissance',
      es: 'Escuela de Kerala y Renacimiento vaiṣṇava',
    },
    jumpYear: 1500,
  },
  {
    id: 'modern-transmission',
    tStart: 760,
    tEnd: 1000,
    yearStart: 1750,
    yearEnd: 2026,
    label: { en: '1750–Now', es: '1750–Hoy' },
    title: {
      en: 'Global Transmission & Living Continuity',
      es: 'Transmisión global y continuidad viva',
    },
    jumpYear: 1893,
  },
];

export function sliderToYear(t: number): number {
  const clamped = Math.max(0, Math.min(SLIDER_MAX, t));
  for (const seg of TIMELINE_SEGMENTS) {
    if (clamped <= seg.tEnd) {
      const frac = (clamped - seg.tStart) / (seg.tEnd - seg.tStart);
      const raw = seg.yearStart + frac * (seg.yearEnd - seg.yearStart);
      const yr = Math.round(raw);
      return yr === 0 ? 1 : yr;
    }
  }
  return 2026;
}

export function yearToSlider(year: number): number {
  if (year <= TIMELINE_SEGMENTS[0].yearStart) return 0;
  const last = TIMELINE_SEGMENTS[TIMELINE_SEGMENTS.length - 1];
  if (year >= last.yearEnd) return SLIDER_MAX;
  for (const seg of TIMELINE_SEGMENTS) {
    if (year <= seg.yearEnd) {
      const frac = (year - seg.yearStart) / (seg.yearEnd - seg.yearStart);
      return Math.round(seg.tStart + frac * (seg.tEnd - seg.tStart));
    }
  }
  return SLIDER_MAX;
}

export function segmentForYear(year: number): TimelineSegment {
  for (const seg of TIMELINE_SEGMENTS) {
    if (year <= seg.yearEnd) return seg;
  }
  return TIMELINE_SEGMENTS[TIMELINE_SEGMENTS.length - 1];
}

export function formatYear(year: number, lang: 'en' | 'es'): string {
  const rounded = Math.round(year);
  if (rounded < 0) {
    const abs = Math.abs(rounded);
    return lang === 'es' ? `${abs} a. e. c.` : `${abs} BCE`;
  }
  if (rounded < 1700) {
    return lang === 'es' ? `${rounded} d. e. c.` : `${rounded} CE`;
  }
  return String(rounded);
}

// Minimum visibility & emergence windows scaled by era pace so single-year events
// (e.g. Calcutta 1786, Chicago 1893, Rishikesh 1968) stay visible and clickable
// while scrubbing smoothly across the track.
export function eraWindow(year: number): { minActive: number; emerge: number } {
  if (year < -1000) return { minActive: 280, emerge: 160 };
  if (year < 0)     return { minActive: 140, emerge: 85 };
  if (year < 1200)  return { minActive: 110, emerge: 70 };
  if (year < 1750)  return { minActive: 75,  emerge: 45 };
  return { minActive: 28, emerge: 16 };
}

export type VisibilityState = 'hidden' | 'emerging' | 'active' | 'enduring';

export function entityStateAtYear(
  item: Pick<MapTimelineItem, 'start' | 'end' | 'ongoing'>,
  year: number,
): VisibilityState {
  // Clamp pre-3100 origins (like Krṣi-śāstra at -7000) to the opening anchor so
  // they appear immediately at the start of the timeline.
  const effectiveStart = Math.max(-3100, item.start);
  if (year < effectiveStart) return 'hidden';

  const { minActive, emerge } = eraWindow(effectiveStart);

  if (year <= effectiveStart + emerge) {
    return 'emerging';
  }

  if (item.ongoing) {
    // Ongoing cities/traditions glow strongly during their formative era, then
    // remain softly lit to illustrate living continuity.
    if (year <= effectiveStart + Math.round(minActive * 1.4)) {
      return 'active';
    }
    return 'enduring';
  }

  const effectiveEnd = Math.max(item.end, effectiveStart + minActive);
  if (year <= effectiveEnd) {
    return 'active';
  }
  return 'hidden';
}

// Deterministically spread markers that share identical or nearly-identical
// coordinates (e.g. Varanasi + Sushruta, Athens: Socrates + Plato + Aristotle)
// so every entity remains individually clickable and visible.
export function declutterCoordinates<T extends { lat: number; lng: number; kind: MapEntityKind }>(
  items: T[],
): Array<T & { plotLat: number; plotLng: number }> {
  // Keep places anchored at their exact coordinates first, then orbit co-located
  // people, dialogues, and breakthroughs gently around them.
  const order: Record<MapEntityKind, number> = {
    place: 0,
    discipline: 1,
    person: 2,
    dialogue: 3,
  };
  const indexed = items.map((item, idx) => ({ item, idx }));
  indexed.sort((a, b) => order[a.item.kind] - order[b.item.kind] || a.idx - b.idx);

  const placed: Array<{ lat: number; lng: number }> = [];
  const results = new Array<T & { plotLat: number; plotLng: number }>(items.length);

  const goldenAngle = 2.399963229728653; // ~137.5°

  for (const { item, idx } of indexed) {
    let plotLat = item.lat;
    let plotLng = item.lng;

    let step = 0;
    while (step < 18) {
      const collides = placed.some(p => {
        const dLat = p.lat - plotLat;
        const dLng = (p.lng - plotLng) * Math.cos((plotLat * Math.PI) / 180);
        return Math.hypot(dLat, dLng) < 0.42;
      });
      if (!collides) break;
      step++;
      const radius = 0.46 + 0.14 * Math.floor((step - 1) / 5);
      const angle = step * goldenAngle;
      plotLat = item.lat + Math.sin(angle) * radius;
      plotLng = item.lng + (Math.cos(angle) * radius) / Math.max(0.35, Math.cos((item.lat * Math.PI) / 180));
    }

    placed.push({ lat: plotLat, lng: plotLng });
    results[idx] = { ...item, plotLat, plotLng };
  }

  return results;
}
