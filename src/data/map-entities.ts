// Geo-coordinates and bilingual location labels for mapping People, Western
// Dialogues, geo-anchored Breakthroughs (Disciplines), and the additional Places
// from src/content/places/ alongside the curated POINTS in src/data/map-points.ts.

import type { MapLayerId } from '../lib/map-timeline';

export interface GeoAnchor {
  lat: number;
  lng: number;
  location: { en: string; es: string };
}

export interface ExtraPlaceMeta {
  layer: Extract<MapLayerId, 'mahabharata' | 'ramayana' | 'transmission' | 'knowledge'>;
  color: string;
  location: { en: string; es: string };
  tag: { en: string; es: string };
}

export const LAYER_COLORS: Record<MapLayerId, string> = {
  mahabharata: '#c8923a',
  ramayana: '#7a9e7e',
  transmission: '#8fa8c8',
  knowledge: '#c46b4d',
  people: '#e6be6c',
  dialogues: '#b39ddb',
  disciplines: '#e28b5b',
};

// The 11 places in src/content/places/ not listed in src/data/map-points.ts
// (their coordinates come directly from each place's markdown frontmatter).
export const EXTRA_PLACE_META: Record<string, ExtraPlaceMeta> = {
  'mohenjo-daro': {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Sindh, Pakistan (UNESCO)', es: 'Sindh, Pakistán (UNESCO)' },
    tag: { en: 'Knowledge · Indus-Sarasvatī', es: 'Saber · Indo-Sarasvatī' },
  },
  lothal: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Gujarat, India', es: 'Gujarat, India' },
    tag: { en: 'Knowledge · Maritime Engineering', es: 'Saber · Ingeniería marítima' },
  },
  sarasvati: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Haryana & Rajasthan, India', es: 'Haryana y Rajastán, India' },
    tag: { en: 'Knowledge · Vedic Geography', es: 'Saber · Geografía védica' },
  },
  ellora: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Maharashtra, India (UNESCO)', es: 'Maharashtra, India (UNESCO)' },
    tag: { en: 'Knowledge · Rock-Cut Architecture', es: 'Saber · Arquitectura rupestre' },
  },
  mahabalipuram: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Tamil Nadu, India (UNESCO)', es: 'Tamil Nadu, India (UNESCO)' },
    tag: { en: 'Knowledge · Pallava Sculpture', es: 'Saber · Escultura pallava' },
  },
  thanjavur: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Tamil Nadu, India (UNESCO)', es: 'Tamil Nadu, India (UNESCO)' },
    tag: { en: 'Knowledge · Chola Engineering', es: 'Saber · Ingeniería chola' },
  },
  khajuraho: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Madhya Pradesh, India (UNESCO)', es: 'Madhya Pradesh, India (UNESCO)' },
    tag: { en: 'Knowledge · Temple Geometry', es: 'Saber · Geometría templaria' },
  },
  'belur-halebidu': {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Karnataka, India (UNESCO)', es: 'Karnataka, India (UNESCO)' },
    tag: { en: 'Knowledge · Hoysala Craft', es: 'Saber · Arte hoysala' },
  },
  konark: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Odisha, India (UNESCO)', es: 'Odisha, India (UNESCO)' },
    tag: { en: 'Knowledge · Solar Astronomy', es: 'Saber · Astronomía solar' },
  },
  mysore: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Karnataka, India', es: 'Karnataka, India' },
    tag: { en: 'Knowledge · Royal Patronage', es: 'Saber · Mecenazgo real' },
  },
  tirupati: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Andhra Pradesh, India', es: 'Andhra Pradesh, India' },
    tag: { en: 'Knowledge · Living Tradition', es: 'Saber · Tradición viva' },
  },
  dholavira: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Kutch, Gujarat (UNESCO)', es: 'Kutch, Gujarat (UNESCO)' },
    tag: { en: 'Knowledge · Indus-Sarasvatī Hydraulics', es: 'Saber · Hidráulica del Indo-Sarasvatī' },
  },
  vrindavan: {
    layer: 'mahabharata',
    color: LAYER_COLORS.mahabharata,
    location: { en: 'Mathurā District, Uttar Pradesh', es: 'Distrito de Mathurā, Uttar Pradesh' },
    tag: { en: 'Mahābhārata · Braj Renaissance', es: 'Mahābhārata · Renacimiento de Braj' },
  },
  srirangam: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Tiruchirappalli, Tamil Nadu', es: 'Tiruchirappalli, Tamil Nadu' },
    tag: { en: 'Knowledge · Śrī Vaiṣṇava Seat', es: 'Saber · Sede śrī vaiṣṇava' },
  },
  kanchipuram: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Tamil Nadu, India', es: 'Tamil Nadu, India' },
    tag: { en: 'Knowledge · Pallava Ghaṭikā', es: 'Saber · Ghaṭikā pallava' },
  },
  navadvipa: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Nadia, West Bengal', es: 'Nadia, Bengala Occidental' },
    tag: { en: 'Knowledge · Navya-nyāya University', es: 'Saber · Universidad de Navya-nyāya' },
  },
  prayagraj: {
    layer: 'knowledge',
    color: LAYER_COLORS.knowledge,
    location: { en: 'Uttar Pradesh, India (Triveṇī Saṅgam)', es: 'Uttar Pradesh, India (Triveṇī Saṅgam)' },
    tag: { en: 'Knowledge · Kumbha Melā & Astronomy', es: 'Saber · Kumbha Melā y astronomía' },
  },
};

// Primary historical locations for all 37 personalities in src/content/people/
export const PEOPLE_COORDS: Record<string, GeoAnchor> = {
  vyasa: {
    lat: 30.7433, lng: 79.4938,
    location: { en: 'Badarikāśrama, Uttarakhand', es: 'Badarikāśrama, Uttarakhand' },
  },
  valmiki: {
    lat: 26.5500, lng: 80.2700,
    location: { en: 'Tamasā River & Bithoor, Uttar Pradesh', es: 'Río Tamasā y Bithoor, Uttar Pradesh' },
  },
  agastya: {
    lat: 8.6139, lng: 77.2495,
    location: { en: 'Podhigai Hills, Tamil Nadu', es: 'Montes Podhigai, Tamil Nadu' },
  },
  sushruta: {
    lat: 25.3176, lng: 82.9739,
    location: { en: 'Vārāṇasī, Uttar Pradesh', es: 'Vārāṇasī, Uttar Pradesh' },
  },
  panini: {
    lat: 34.02, lng: 72.46,
    location: { en: 'Śalātura (near Takṣaśilā), Gandhāra', es: 'Śalātura (cerca de Takṣaśilā), Gandhāra' },
  },
  canakya: {
    lat: 25.5941, lng: 85.1376,
    location: { en: 'Pāṭaliputra (Patna) & Takṣaśilā', es: 'Pāṭaliputra (Patna) y Takṣaśilā' },
  },
  caraka: {
    lat: 33.7446, lng: 72.8375,
    location: { en: 'Kashmir / Takṣaśilā tradition', es: 'Tradición de Cachemira / Takṣaśilā' },
  },
  patanjali: {
    lat: 26.7922, lng: 82.1998,
    location: { en: 'Gonarda / Gangetic North India', es: 'Gonarda / norte del Ganges' },
  },
  kalidasa: {
    lat: 23.1765, lng: 75.7849,
    location: { en: 'Ujjain, Gupta Empire', es: 'Ujjain, Imperio gupta' },
  },
  bhartrhari: {
    lat: 23.1820, lng: 75.7772,
    location: { en: 'Ujjain & Malwa, Central India', es: 'Ujjain y Malwa, India central' },
  },
  aryabhata: {
    lat: 25.5941, lng: 85.1376,
    location: { en: 'Kusumapura (Pāṭaliputra), Bihar', es: 'Kusumapura (Pāṭaliputra), Bihar' },
  },
  varahamihira: {
    lat: 23.1765, lng: 75.7849,
    location: { en: 'Kapitthaka & Ujjain, Madhya Pradesh', es: 'Kapitthaka y Ujjain, Madhya Pradesh' },
  },
  brahmagupta: {
    lat: 25.0044, lng: 72.2636,
    location: { en: 'Bhinmal, Rajasthan (Ujjain observatory)', es: 'Bhinmal, Rajastán (observatorio de Ujjain)' },
  },
  'adi-shankara': {
    lat: 10.1682, lng: 76.4388,
    location: { en: 'Kalady, Kerala (pan-Indian)', es: 'Kalady, Kerala (toda la India)' },
  },
  abhinavagupta: {
    lat: 34.0837, lng: 74.7973,
    location: { en: 'Srinagar, Kashmir', es: 'Srinagar, Cachemira' },
  },
  ramanuja: {
    lat: 10.8626, lng: 78.6897,
    location: { en: 'Śrīperumbūdūr, Kāñcīpuram & Śrīraṅgam', es: 'Śrīperumbūdūr, Kāñcīpuram y Śrīraṅgam' },
  },
  bhaskaracharya: {
    lat: 16.8302, lng: 75.7100,
    location: { en: 'Bijapur, Karnataka & Ujjain', es: 'Bijapur, Karnataka y Ujjain' },
  },
  madhvacharya: {
    lat: 13.3409, lng: 74.7421,
    location: { en: 'Udupi, Coastal Karnataka', es: 'Udupi, costa de Karnataka' },
  },
  madhava: {
    lat: 10.33, lng: 76.21,
    location: { en: 'Saṅgamagrāma (Irinjalakuda), Kerala', es: 'Saṅgamagrāma (Irinjalakuda), Kerala' },
  },
  sankaradeva: {
    lat: 26.39, lng: 92.58,
    location: { en: 'Bardowa, Assam', es: 'Bardowa, Assam' },
  },
  'purandara-dasa': {
    lat: 15.3350, lng: 76.4600,
    location: { en: 'Vijayanagara (Hampi), Karnataka', es: 'Vijayanagara (Hampi), Karnataka' },
  },
  caitanya: {
    lat: 23.4088, lng: 88.3657,
    location: { en: 'Navadvīpa, Bengal & Purī', es: 'Navadvīpa, Bengala y Purī' },
  },
  'rupa-gosvami': {
    lat: 27.5806, lng: 77.7006,
    location: { en: 'Vṛndāvana, Uttar Pradesh', es: 'Vṛndāvana, Uttar Pradesh' },
  },
  'william-jones': {
    lat: 22.5726, lng: 88.3639,
    location: { en: 'Calcutta, Bengal', es: 'Calcuta, Bengala' },
  },
  tyagaraja: {
    lat: 10.8800, lng: 79.1047,
    location: { en: 'Tiruvaiyaru, Tamil Nadu', es: 'Tiruvaiyaru, Tamil Nadu' },
  },
  'max-muller': {
    lat: 51.7520, lng: -1.2577,
    location: { en: 'Oxford, England', es: 'Oxford, Inglaterra' },
  },
  'annie-besant': {
    lat: 13.0067, lng: 80.2570,
    location: { en: 'Adyar (Chennai) & Vārāṇasī', es: 'Adyar (Chennai) y Vārāṇasī' },
  },
  'nikola-tesla': {
    lat: 40.7505, lng: -73.9934,
    location: { en: 'New York City, USA', es: 'Nueva York, EE. UU.' },
  },
  'jagadish-bose': {
    lat: 22.5726, lng: 88.3639,
    location: { en: 'Calcutta, Bengal', es: 'Calcuta, Bengala' },
  },
  vivekananda: {
    lat: 41.8781, lng: -87.6298,
    location: { en: 'Calcutta & Chicago (1893)', es: 'Calcuta y Chicago (1893)' },
  },
  bhaktisiddhanta: {
    lat: 23.4232, lng: 88.3881,
    location: { en: 'Māyāpur & Calcutta, Bengal', es: 'Māyāpur y Calcuta, Bengala' },
  },
  ramanujan: {
    lat: 10.9602, lng: 79.3845,
    location: { en: 'Kumbakonam, Tamil Nadu & Cambridge', es: 'Kumbakonam, Tamil Nadu y Cambridge' },
  },
  schrodinger: {
    lat: 48.2082, lng: 16.3738,
    location: { en: 'Vienna & Dublin', es: 'Viena y Dublín' },
  },
  'ts-eliot': {
    lat: 51.5074, lng: -0.1278,
    location: { en: 'London, England', es: 'Londres, Inglaterra' },
  },
  yogananda: {
    lat: 34.0522, lng: -118.2437,
    location: { en: 'Los Angeles, California', es: 'Los Ángeles, California' },
  },
  'bhaktivedanta-swami': {
    lat: 40.7267, lng: -73.9797,
    location: { en: 'New York City & Vṛndāvana', es: 'Nueva York y Vṛndāvana' },
  },
  oppenheimer: {
    lat: 35.8800, lng: -106.3031,
    location: { en: 'Los Alamos, New Mexico & Berkeley', es: 'Los Álamos, Nuevo México y Berkeley' },
  },
};

// Primary historical locations for all 39 Western thinkers in src/content/dialogues/
export const DIALOGUE_COORDS: Record<string, GeoAnchor> = {
  pythagoras: {
    lat: 37.7548, lng: 26.9778,
    location: { en: 'Samos, Greece & Croton, Southern Italy', es: 'Samos, Grecia y Crotona, sur de Italia' },
  },
  socrates: {
    lat: 37.9838, lng: 23.7275,
    location: { en: 'Athens, Greece', es: 'Atenas, Grecia' },
  },
  plato: {
    lat: 37.9838, lng: 23.7275,
    location: { en: 'Athens, Greece', es: 'Atenas, Grecia' },
  },
  aristotle: {
    lat: 37.9838, lng: 23.7275,
    location: { en: 'Athens & Stagira, Greece', es: 'Atenas y Estagira, Grecia' },
  },
  pyrrho: {
    lat: 37.8919, lng: 21.3752,
    location: { en: 'Elis, Greece (traveled to Takṣaśilā, 326 BCE)', es: 'Élide, Grecia (viajó a Takṣaśilā, 326 a. e. c.)' },
  },
  origen: {
    lat: 31.2001, lng: 29.9187,
    location: { en: 'Alexandria, Egypt', es: 'Alejandría, Egipto' },
  },
  plotinus: {
    lat: 41.9028, lng: 12.4964,
    location: { en: 'Rome, Italy', es: 'Roma, Italia' },
  },
  augustine: {
    lat: 36.9000, lng: 7.7667,
    location: { en: 'Hippo Regius (Annaba), North Africa', es: 'Hipona (Annaba), Norte de África' },
  },
  'thomas-aquinas': {
    lat: 40.8518, lng: 14.2681,
    location: { en: 'Naples & Paris', es: 'Nápoles y París' },
  },
  'duns-scotus': {
    lat: 55.78, lng: -2.34,
    location: { en: 'Scotland, Oxford & Paris', es: 'Escocia, Oxford y París' },
  },
  machiavelli: {
    lat: 43.7696, lng: 11.2558,
    location: { en: 'Florence, Italy', es: 'Florencia, Italia' },
  },
  'francis-bacon': {
    lat: 51.5074, lng: -0.1278,
    location: { en: 'London, England', es: 'Londres, Inglaterra' },
  },
  'thomas-hobbes': {
    lat: 51.5074, lng: -0.1278,
    location: { en: 'London & Malmesbury, England', es: 'Londres y Malmesbury, Inglaterra' },
  },
  descartes: {
    lat: 52.3676, lng: 4.9041,
    location: { en: 'Amsterdam & France', es: 'Ámsterdam y Francia' },
  },
  pascal: {
    lat: 48.8566, lng: 2.3522,
    location: { en: 'Paris, France', es: 'París, Francia' },
  },
  spinoza: {
    lat: 52.3676, lng: 4.9041,
    location: { en: 'Amsterdam & The Hague, Netherlands', es: 'Ámsterdam y La Haya, Países Bajos' },
  },
  locke: {
    lat: 51.7520, lng: -1.2577,
    location: { en: 'Oxford & London, England', es: 'Oxford y Londres, Inglaterra' },
  },
  leibniz: {
    lat: 52.3759, lng: 9.7320,
    location: { en: 'Hanover & Leipzig, Germany', es: 'Hannover y Leipzig, Alemania' },
  },
  berkeley: {
    lat: 53.3498, lng: -6.2603,
    location: { en: 'Dublin & Cloyne, Ireland', es: 'Dublín y Cloyne, Irlanda' },
  },
  hume: {
    lat: 55.9533, lng: -3.1883,
    location: { en: 'Edinburgh, Scotland', es: 'Edimburgo, Escocia' },
  },
  kant: {
    lat: 54.7104, lng: 20.4522,
    location: { en: 'Königsberg, Prussia', es: 'Königsberg, Prusia' },
  },
  fichte: {
    lat: 50.9271, lng: 11.5892,
    location: { en: 'Jena & Berlin, Germany', es: 'Jena y Berlín, Alemania' },
  },
  hegel: {
    lat: 52.5200, lng: 13.4050,
    location: { en: 'Berlin & Jena, Germany', es: 'Berlín y Jena, Alemania' },
  },
  schopenhauer: {
    lat: 50.1109, lng: 8.6821,
    location: { en: 'Frankfurt am Main, Germany', es: 'Fráncfort del Meno, Alemania' },
  },
  comte: {
    lat: 48.8566, lng: 2.3522,
    location: { en: 'Paris, France', es: 'París, Francia' },
  },
  emerson: {
    lat: 42.4604, lng: -71.3489,
    location: { en: 'Concord, Massachusetts, USA', es: 'Concord, Massachusetts, EE. UU.' },
  },
  mill: {
    lat: 51.5074, lng: -0.1278,
    location: { en: 'London, England', es: 'Londres, Inglaterra' },
  },
  darwin: {
    lat: 51.3315, lng: 0.0528,
    location: { en: 'Down House, Kent, England', es: 'Down House, Kent, Inglaterra' },
  },
  kierkegaard: {
    lat: 55.6761, lng: 12.5683,
    location: { en: 'Copenhagen, Denmark', es: 'Copenhague, Dinamarca' },
  },
  marx: {
    lat: 49.7499, lng: 6.6371,
    location: { en: 'Trier, Germany & London', es: 'Tréveris, Alemania y Londres' },
  },
  huxley: {
    lat: 51.5074, lng: -0.1278,
    location: { en: 'London, England', es: 'Londres, Inglaterra' },
  },
  'william-james': {
    lat: 42.3736, lng: -71.1097,
    location: { en: 'Cambridge, Massachusetts, USA', es: 'Cambridge, Massachusetts, EE. UU.' },
  },
  nietzsche: {
    lat: 47.5596, lng: 7.5886,
    location: { en: 'Basel & Sils Maria, Switzerland', es: 'Basilea y Sils Maria, Suiza' },
  },
  freud: {
    lat: 48.2082, lng: 16.3738,
    location: { en: 'Vienna, Austria', es: 'Viena, Austria' },
  },
  bergson: {
    lat: 48.8566, lng: 2.3522,
    location: { en: 'Paris, France', es: 'París, Francia' },
  },
  dewey: {
    lat: 41.7897, lng: -87.5997,
    location: { en: 'Chicago & New York, USA', es: 'Chicago y Nueva York, EE. UU.' },
  },
  'samuel-alexander': {
    lat: 53.4808, lng: -2.2426,
    location: { en: 'Manchester, England', es: 'Mánchester, Inglaterra' },
  },
  jung: {
    lat: 47.3769, lng: 8.5417,
    location: { en: 'Zurich, Switzerland', es: 'Zúrich, Suiza' },
  },
  sartre: {
    lat: 48.8566, lng: 2.3522,
    location: { en: 'Paris, France', es: 'París, Francia' },
  },
};

// 18 geographically anchored Vedic disciplines & breakthroughs
export const DISCIPLINE_COORDS: Record<string, GeoAnchor> = {
  'krsi-sastra': {
    lat: 29.3833, lng: 67.6167,
    location: { en: 'Mehrgarh, Indus-Sarasvatī basin', es: 'Mehrgarh, cuenca del Indo-Sarasvatī' },
  },
  'cotton-textile': {
    lat: 27.33, lng: 68.14,
    location: { en: 'Indus Valley (Mohenjo-daro & Mehrgarh)', es: 'Valle del Indo (Mohenjo-daro y Mehrgarh)' },
  },
  stepwells: {
    lat: 23.8861, lng: 70.2131,
    location: { en: 'Dholavira & Gujarat, India', es: 'Dholavira y Gujarat, India' },
  },
  'vastu-city-planning': {
    lat: 29.28, lng: 76.11,
    location: { en: 'Rakhigarhi & Indus-Sarasvatī cities', es: 'Rakhigarhi y ciudades del Indo-Sarasvatī' },
  },
  metallurgy: {
    lat: 28.5245, lng: 77.1855,
    location: { en: 'Delhi Iron Pillar & Rajasthan', es: 'Pilar de hierro de Delhi y Rajastán' },
  },
  sulbasutras: {
    lat: 29.15, lng: 77.70,
    location: { en: 'Kuru-Pañcāla, Upper Gangetic plain', es: 'Kuru-Pañcāla, alta llanura del Ganges' },
  },
  'sushruta-surgery': {
    lat: 25.3176, lng: 82.9739,
    location: { en: 'Vārāṇasī, Uttar Pradesh', es: 'Vārāṇasī, Uttar Pradesh' },
  },
  'paninian-linguistics': {
    lat: 33.7446, lng: 72.8375,
    location: { en: 'Gandhāra / Takṣaśilā', es: 'Gandhāra / Takṣaśilā' },
  },
  'binary-numbers': {
    lat: 28.60, lng: 77.20,
    location: { en: 'Northern India (Piṅgala’s Chandaḥśāstra)', es: 'Norte de la India (Chandaḥśāstra de Piṅgala)' },
  },
  'arthashastra-text': {
    lat: 25.5941, lng: 85.1376,
    location: { en: 'Pāṭaliputra, Maurya Empire', es: 'Pāṭaliputra, Imperio maurya' },
  },
  'wootz-steel': {
    lat: 17.97, lng: 79.59,
    location: { en: 'Telangana & Tamil Nadu, South India', es: 'Telangana y Tamil Nadu, sur de la India' },
  },
  kalaripayattu: {
    lat: 11.2588, lng: 75.7804,
    location: { en: 'Malabar Coast, Kerala', es: 'Costa de Malabar, Kerala' },
  },
  natyasastra: {
    lat: 26.85, lng: 80.95,
    location: { en: 'Northern India (Bharata Muni)', es: 'Norte de la India (Bharata Muni)' },
  },
  'decimal-system': {
    lat: 23.1765, lng: 75.7849,
    location: { en: 'Ujjain & Pāṭaliputra, Gupta India', es: 'Ujjain y Pāṭaliputra, India gupta' },
  },
  chess: {
    lat: 27.0552, lng: 79.9181,
    location: { en: 'Kannauj, Gupta Empire', es: 'Kannauj, Imperio gupta' },
  },
  'navya-nyaya': {
    lat: 26.15, lng: 85.90,
    location: { en: 'Mithilā (Bihar) & Navadvīpa (Bengal)', es: 'Mithilā (Bihar) y Navadvīpa (Bengala)' },
  },
  'kerala-school': {
    lat: 10.52, lng: 76.21,
    location: { en: 'Nila River basin, Kerala', es: 'Cuenca del río Nila, Kerala' },
  },
  'haveli-sangit': {
    lat: 24.93, lng: 73.82,
    location: { en: 'Nathdwara (Rajasthan) & Braj', es: 'Nathdwara (Rajastán) y Braj' },
  },
};
