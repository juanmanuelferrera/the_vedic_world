export type TimelineCollection = 'disciplines' | 'places' | 'people' | 'dialogues';

export interface TimelineSpan {
  start: number;
  end: number;
  ongoing: boolean;
}

export type EraBandId =
  | 'vedic-origins'
  | 'sutras-classical'
  | 'classical-synthesis'
  | 'renaissance'
  | 'modern-transmission';

export interface EraBand {
  id: EraBandId;
  minYear: number;
  maxYear: number;
  range: { en: string; es: string };
  title: { en: string; es: string };
  anchor: { en: string; es: string };
}

export const TIMELINE_BANDS: EraBand[] = [
  {
    id: 'vedic-origins',
    minYear: -7000,
    maxYear: -1000,
    range: { en: '7000 – 1000 BCE', es: '7000 – 1000 a. e. c.' },
    title: {
      en: 'Origins, Indus-Sarasvatī & Early Vedic',
      es: 'Orígenes, Indo-Sarasvatī y período védico temprano',
    },
    anchor: {
      en: 'Contemporary with Old Kingdom Egypt, Sumerian city-states & Bronze Age Mesopotamia',
      es: 'Contemporáneo del Reino Antiguo egipcio, Sumeria y la Edad del Bronce mesopotámica',
    },
  },
  {
    id: 'sutras-classical',
    minYear: -999,
    maxYear: -1,
    range: { en: '999 – 1 BCE', es: '999 – 1 a. e. c.' },
    title: {
      en: 'Upaniṣads, Sūtras & Greek Parallels',
      es: 'Upaniṣads, sūtras y paralelos griegos',
    },
    anchor: {
      en: 'Pāṇini, Suśruta & Baudhāyana working alongside Socrates, Plato & Aristotle',
      es: 'Pāṇini, Suśruta y Baudhāyana contemporáneos de Sócrates, Platón y Aristóteles',
    },
  },
  {
    id: 'classical-synthesis',
    minYear: 1,
    maxYear: 1199,
    range: { en: '1 – 1199 CE', es: '1 – 1199 d. e. c.' },
    title: {
      en: 'Classical Synthesis & Gupta Mathematics',
      es: 'Síntesis clásica y ciencia gupta',
    },
    anchor: {
      en: 'Āryabhaṭa, Brahmagupta & Nālandā parallel to Augustine, Baghdad and Chola temple cities',
      es: 'Āryabhaṭa, Brahmagupta y Nālandā en paralelo con Agustín, Bagdad y los templos cholas',
    },
  },
  {
    id: 'renaissance',
    minYear: 1200,
    maxYear: 1749,
    range: { en: '1200 – 1749 CE', es: '1200 – 1749 d. e. c.' },
    title: {
      en: 'Kerala Calculus & Vaiṣṇava Renaissance',
      es: 'Escuela de Kerala y Renacimiento vaiṣṇava',
    },
    anchor: {
      en: 'Mādhava’s infinite series and Caitanya’s Navadvīpa alongside Aquinas, Descartes, Spinoza & Leibniz',
      es: 'Las series infinitas de Mādhava y la Navadvīpa de Caitanya junto a Tomás de Aquino, Descartes, Spinoza y Leibniz',
    },
  },
  {
    id: 'modern-transmission',
    minYear: 1750,
    maxYear: 2026,
    range: { en: '1750 CE – Present', es: '1750 d. e. c. – presente' },
    title: {
      en: 'Global Transmission & Living Continuity',
      es: 'Transmisión global y continuidad viva',
    },
    anchor: {
      en: 'From Calcutta (1786) and Schopenhauer to Schrödinger, Oppenheimer & modern yoga worldwide',
      es: 'Desde Calcuta (1786) y Schopenhauer hasta Schrödinger, Oppenheimer y la práctica actual',
    },
  },
];

export function bandForYear(year: number): EraBandId {
  if (year <= -1000) return 'vedic-origins';
  if (year < 0) return 'sutras-classical';
  if (year < 1200) return 'classical-synthesis';
  if (year < 1750) return 'renaissance';
  return 'modern-transmission';
}

export const TIMELINE_SPANS: Record<string, TimelineSpan> = {
  // Disciplines (70)
  'disciplines/agama-architecture': { start: -100, end: 2026, ongoing: true },
  'disciplines/agama': { start: 300, end: 2026, ongoing: true },
  'disciplines/architecture': { start: -1000, end: 2026, ongoing: true },
  'disciplines/arthashastra-text': { start: -300, end: -250, ongoing: false },
  'disciplines/astronomy': { start: -1500, end: 1500, ongoing: false },
  'disciplines/ayurveda': { start: -600, end: 2026, ongoing: true },
  'disciplines/bhagavad-gita': { start: -500, end: 2026, ongoing: true },
  'disciplines/binary-numbers': { start: -300, end: -200, ongoing: false },
  'disciplines/chandas': { start: -300, end: 2026, ongoing: true },
  'disciplines/chess': { start: 500, end: 2026, ongoing: true },
  'disciplines/citra-kavya': { start: -300, end: 2026, ongoing: true },
  'disciplines/citra-sastra': { start: 300, end: 2026, ongoing: true },
  'disciplines/consciousness': { start: -3000, end: 2026, ongoing: true },
  'disciplines/cosmology': { start: -1500, end: 2026, ongoing: true },
  'disciplines/cotton-textile': { start: -3000, end: 2026, ongoing: true },
  'disciplines/decimal-system': { start: 400, end: 2026, ongoing: true },
  'disciplines/devas': { start: -1500, end: 2026, ongoing: true },
  'disciplines/dhanurveda': { start: -1000, end: 1700, ongoing: false },
  'disciplines/ecology': { start: -1500, end: 2026, ongoing: true },
  'disciplines/education': { start: -1000, end: 1800, ongoing: false },
  'disciplines/grammar': { start: -400, end: -350, ongoing: false },
  'disciplines/haveli-sangit': { start: 1500, end: 2026, ongoing: true },
  'disciplines/infinity-mathematics': { start: -400, end: 1000, ongoing: false },
  'disciplines/jyotisa': { start: -1200, end: 2026, ongoing: true },
  'disciplines/kalaripayattu': { start: -300, end: 2026, ongoing: true },
  'disciplines/karma': { start: -800, end: 2026, ongoing: true },
  'disciplines/kavya': { start: -500, end: 2026, ongoing: true },
  'disciplines/kerala-school': { start: 1340, end: 1600, ongoing: false },
  'disciplines/krsi-sastra': { start: -7000, end: 2026, ongoing: true },
  'disciplines/logic': { start: -500, end: 1200, ongoing: false },
  'disciplines/mahabharata': { start: -3100, end: 400, ongoing: false },
  'disciplines/mathematics': { start: -800, end: 1400, ongoing: false },
  'disciplines/metallurgy': { start: -2500, end: 2026, ongoing: true },
  'disciplines/mimamsa': { start: -300, end: 2026, ongoing: true },
  'disciplines/moksha': { start: -800, end: 2026, ongoing: true },
  'disciplines/music': { start: -1000, end: 2026, ongoing: true },
  'disciplines/namaste': { start: -1500, end: 2026, ongoing: true },
  'disciplines/natyasastra': { start: -200, end: 2026, ongoing: true },
  'disciplines/navika-vidya': { start: -2500, end: 1700, ongoing: false },
  'disciplines/navya-nyaya': { start: 1300, end: 1800, ongoing: false },
  'disciplines/om': { start: -800, end: 2026, ongoing: true },
  'disciplines/oral-tradition': { start: -1500, end: 2026, ongoing: true },
  'disciplines/pancatantra': { start: -300, end: -200, ongoing: false },
  'disciplines/panchanga': { start: -1200, end: 2026, ongoing: true },
  'disciplines/paninian-linguistics': { start: -400, end: -350, ongoing: false },
  'disciplines/political-philosophy': { start: -321, end: -297, ongoing: false },
  'disciplines/raga-system': { start: -200, end: 2026, ongoing: true },
  'disciplines/rasa-sastra': { start: 700, end: 1600, ongoing: false },
  'disciplines/samkhya': { start: -700, end: 2026, ongoing: true },
  'disciplines/samsara': { start: -1500, end: 2026, ongoing: true },
  'disciplines/sanskrit-etymology': { start: -1500, end: 2026, ongoing: true },
  'disciplines/sanskrit-pronunciation': { start: -800, end: 2026, ongoing: true },
  'disciplines/siksa': { start: -1200, end: 2026, ongoing: true },
  'disciplines/stepwells': { start: -3000, end: 1500, ongoing: false },
  'disciplines/sulbasutras': { start: -800, end: -200, ongoing: false },
  'disciplines/sushruta-surgery': { start: -600, end: -500, ongoing: false },
  'disciplines/svastika': { start: -2600, end: 2026, ongoing: true },
  'disciplines/tulasi': { start: -600, end: 2026, ongoing: true },
  'disciplines/upanishads': { start: -800, end: -200, ongoing: false },
  'disciplines/vaisesika': { start: -600, end: 1000, ongoing: false },
  'disciplines/varna-system': { start: -3000, end: 2026, ongoing: true },
  'disciplines/vastu-city-planning': { start: -2600, end: 1200, ongoing: false },
  'disciplines/vedanta': { start: -800, end: 2026, ongoing: true },
  'disciplines/vedic-botany': { start: -400, end: 2026, ongoing: true },
  'disciplines/vedic-engineering': { start: -3000, end: 1200, ongoing: false },
  'disciplines/vedic-music-theory': { start: -1200, end: 2026, ongoing: true },
  'disciplines/wootz-steel': { start: -300, end: 1700, ongoing: false },
  'disciplines/yoga-nidra': { start: 100, end: 2026, ongoing: true },
  'disciplines/yoga-sutras': { start: -400, end: 2026, ongoing: true },
  'disciplines/yoga': { start: -500, end: 2026, ongoing: true },

  // Places (40)
  'places/angkor-wat': { start: 1113, end: 1150, ongoing: false },
  'places/ayodhya': { start: -1250, end: 2026, ongoing: true },
  'places/badrikashrama': { start: -3100, end: 2026, ongoing: true },
  'places/belur-halebidu': { start: 1100, end: 1300, ongoing: false },
  'places/calcutta-jones': { start: 1784, end: 1794, ongoing: false },
  'places/chicago-vivekananda': { start: 1893, end: 1893, ongoing: false },
  'places/chitrakoot': { start: -1500, end: -1000, ongoing: false },
  'places/concord-emerson': { start: 1840, end: 1882, ongoing: false },
  'places/dwaraka': { start: -1500, end: 2026, ongoing: true },
  'places/ellora': { start: 500, end: 1100, ongoing: false },
  'places/frankfurt-schopenhauer': { start: 1813, end: 1860, ongoing: false },
  'places/hampi': { start: 1336, end: 1565, ongoing: false },
  'places/hastinapura': { start: -1200, end: -800, ongoing: false },
  'places/indraprastha': { start: -1400, end: -1000, ongoing: false },
  'places/khajuraho': { start: 950, end: 1150, ongoing: false },
  'places/kishkindha': { start: -1500, end: -1000, ongoing: false },
  'places/konark': { start: 1238, end: 1264, ongoing: false },
  'places/kurukshetra': { start: -3100, end: 2026, ongoing: true },
  'places/la-yogananda': { start: 1920, end: 2026, ongoing: true },
  'places/lanka': { start: -1500, end: -1000, ongoing: false },
  'places/lothal': { start: -2400, end: -1900, ongoing: false },
  'places/madurai': { start: -300, end: 2026, ongoing: true },
  'places/mahabalipuram': { start: 600, end: 800, ongoing: false },
  'places/mathura': { start: -200, end: 2026, ongoing: true },
  'places/mohenjo-daro': { start: -2600, end: -1900, ongoing: false },
  'places/mysore': { start: 1399, end: 2026, ongoing: true },
  'places/naimisharanya': { start: -3100, end: 2026, ongoing: true },
  'places/nalanda': { start: 427, end: 1193, ongoing: false },
  'places/nyc-prabhupada': { start: 1965, end: 1966, ongoing: false },
  'places/oxford-muller': { start: 1849, end: 1910, ongoing: false },
  'places/panchavati': { start: -1500, end: -1000, ongoing: false },
  'places/puri': { start: 318, end: 2026, ongoing: true },
  'places/ramesvaram': { start: -1500, end: 2026, ongoing: true },
  'places/rishikesh-beatles': { start: 1968, end: 1968, ongoing: false },
  'places/sarasvati': { start: -3000, end: -1900, ongoing: false },
  'places/taxila': { start: -700, end: 500, ongoing: false },
  'places/thanjavur': { start: 850, end: 1300, ongoing: false },
  'places/tirupati': { start: -300, end: 2026, ongoing: true },
  'places/ujjain': { start: -600, end: 2026, ongoing: true },
  'places/varanasi': { start: -3000, end: 2026, ongoing: true },

  // People (30)
  'people/abhinavagupta': { start: 950, end: 1016, ongoing: false },
  'people/adi-shankara': { start: 788, end: 820, ongoing: false },
  'people/agastya': { start: -3000, end: -2500, ongoing: false },
  'people/annie-besant': { start: 1847, end: 1933, ongoing: false },
  'people/aryabhata': { start: 476, end: 550, ongoing: false },
  'people/bhaktisiddhanta': { start: 1874, end: 1937, ongoing: false },
  'people/bhaktivedanta-swami': { start: 1896, end: 1977, ongoing: false },
  'people/bhaskaracharya': { start: 1114, end: 1185, ongoing: false },
  'people/brahmagupta': { start: 598, end: 668, ongoing: false },
  'people/caitanya': { start: 1486, end: 1534, ongoing: false },
  'people/canakya': { start: -350, end: -283, ongoing: false },
  'people/caraka': { start: -200, end: 100, ongoing: false },
  'people/jagadish-bose': { start: 1858, end: 1937, ongoing: false },
  'people/kalidasa': { start: 375, end: 455, ongoing: false },
  'people/madhava': { start: 1340, end: 1425, ongoing: false },
  'people/max-muller': { start: 1823, end: 1900, ongoing: false },
  'people/nikola-tesla': { start: 1856, end: 1943, ongoing: false },
  'people/oppenheimer': { start: 1904, end: 1967, ongoing: false },
  'people/panini': { start: -450, end: -350, ongoing: false },
  'people/purandara-dasa': { start: 1484, end: 1564, ongoing: false },
  'people/ramanujan': { start: 1887, end: 1920, ongoing: false },
  'people/rupa-gosvami': { start: 1489, end: 1564, ongoing: false },
  'people/sankaradeva': { start: 1449, end: 1568, ongoing: false },
  'people/schrodinger': { start: 1887, end: 1961, ongoing: false },
  'people/sushruta': { start: -600, end: -500, ongoing: false },
  'people/ts-eliot': { start: 1888, end: 1965, ongoing: false },
  'people/tyagaraja': { start: 1767, end: 1847, ongoing: false },
  'people/vivekananda': { start: 1863, end: 1902, ongoing: false },
  'people/william-jones': { start: 1746, end: 1794, ongoing: false },
  'people/yogananda': { start: 1893, end: 1952, ongoing: false },

  // Dialogues (36)
  'dialogues/aristotle': { start: -384, end: -322, ongoing: false },
  'dialogues/augustine': { start: 354, end: 430, ongoing: false },
  'dialogues/bergson': { start: 1859, end: 1941, ongoing: false },
  'dialogues/berkeley': { start: 1685, end: 1753, ongoing: false },
  'dialogues/comte': { start: 1798, end: 1857, ongoing: false },
  'dialogues/darwin': { start: 1809, end: 1882, ongoing: false },
  'dialogues/descartes': { start: 1596, end: 1650, ongoing: false },
  'dialogues/dewey': { start: 1859, end: 1952, ongoing: false },
  'dialogues/duns-scotus': { start: 1266, end: 1308, ongoing: false },
  'dialogues/fichte': { start: 1762, end: 1814, ongoing: false },
  'dialogues/francis-bacon': { start: 1561, end: 1626, ongoing: false },
  'dialogues/freud': { start: 1856, end: 1939, ongoing: false },
  'dialogues/hegel': { start: 1770, end: 1831, ongoing: false },
  'dialogues/hume': { start: 1711, end: 1776, ongoing: false },
  'dialogues/huxley': { start: 1825, end: 1895, ongoing: false },
  'dialogues/jung': { start: 1875, end: 1961, ongoing: false },
  'dialogues/kant': { start: 1724, end: 1804, ongoing: false },
  'dialogues/kierkegaard': { start: 1813, end: 1855, ongoing: false },
  'dialogues/leibniz': { start: 1646, end: 1716, ongoing: false },
  'dialogues/locke': { start: 1632, end: 1704, ongoing: false },
  'dialogues/machiavelli': { start: 1469, end: 1527, ongoing: false },
  'dialogues/marx': { start: 1818, end: 1883, ongoing: false },
  'dialogues/mill': { start: 1806, end: 1873, ongoing: false },
  'dialogues/nietzsche': { start: 1844, end: 1900, ongoing: false },
  'dialogues/origen': { start: 184, end: 253, ongoing: false },
  'dialogues/pascal': { start: 1623, end: 1662, ongoing: false },
  'dialogues/plato': { start: -428, end: -348, ongoing: false },
  'dialogues/plotinus': { start: 204, end: 270, ongoing: false },
  'dialogues/samuel-alexander': { start: 1859, end: 1938, ongoing: false },
  'dialogues/sartre': { start: 1905, end: 1980, ongoing: false },
  'dialogues/schopenhauer': { start: 1788, end: 1860, ongoing: false },
  'dialogues/socrates': { start: -470, end: -399, ongoing: false },
  'dialogues/spinoza': { start: 1632, end: 1677, ongoing: false },
  'dialogues/thomas-aquinas': { start: 1225, end: 1274, ongoing: false },
  'dialogues/thomas-hobbes': { start: 1588, end: 1679, ongoing: false },
  'dialogues/william-james': { start: 1842, end: 1910, ongoing: false },
};
