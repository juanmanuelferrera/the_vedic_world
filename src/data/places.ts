export interface PlaceSection {
  heading?: string;
  text: string;
  image?: string;       // Wikimedia Commons URL
  image_credit?: string;
  image_alt?: string;
  stat?: string;        // big number / date to display large
  stat_label?: string;
}

export interface Place {
  id: string;
  layer: 'mahabharata' | 'ramayana' | 'transmission' | 'knowledge';
  color: string;
  lat: number;
  lng: number;
  name: string;
  location: string;
  period: string;
  summary: string;
  detail: string;
  tag: string;
  // ── Place page ───────────────────────────────────────────────
  hero_image?: string;
  hero_credit?: string;
  hero_alt?: string;
  sections?: PlaceSection[];
  connected?: string[];  // IDs of related places
}

export const PLACES: Place[] = [
  // ── MAHĀBHĀRATA ─────────────────────────────────────────────────────────────
  {
    id: 'hastinapura',
    layer: 'mahabharata',
    color: '#c8923a',
    lat: 29.1538, lng: 78.0217,
    name: 'Hastināpura',
    location: 'Near Meerut, Uttar Pradesh',
    period: 'c. 1500–900 BCE',
    summary: 'The capital of the Kuru dynasty — seat of the blind king Dhṛtarāṣṭra and origin of the inheritance dispute that leads to the war.',
    detail: 'Excavated by B.B. Lal and the Archaeological Survey of India in the 1950s. Finds include Painted Grey Ware pottery — the characteristic cultural marker of the period described in the epics — along with iron objects, copper artifacts, and terracotta figurines. The site confirms habitation from at least 1200 BCE through the medieval period, with multiple cultural layers corresponding to successive occupations described in the texts.',
    tag: 'Mahābhārata',
    hero_image: '',
    sections: [
      {
        stat: '1200 BCE',
        stat_label: 'Earliest confirmed habitation',
        text: 'The capital of the Kuru dynasty sat on the banks of the Gaṅgā, 100 kilometres northeast of what is now Delhi. The city where the Mahābhārata began.',
      },
      {
        heading: 'What the ground says',
        text: 'B.B. Lal\'s 1950s excavations for the Archaeological Survey of India found Painted Grey Ware pottery at the lowest stratigraphic levels — the characteristic ceramic of the period the epics describe. Iron tools, copper artifacts, terracotta figurines. The city in the text matches the material record.',
      },
      {
        heading: 'The dispute that ended an age',
        text: 'The Mahābhārata war began here: two branches of one family, the Kauravas and the Pāṇḍavas, unable to divide a kingdom. The epic\'s opening question is not about heroes. It is about what happens when legitimate competing claims cannot be resolved by negotiation.',
      },
    ],
    connected: ['kurukshetra', 'indraprastha', 'mathura'],
  },
  {
    id: 'kurukshetra',
    layer: 'mahabharata',
    color: '#c8923a',
    lat: 29.9695, lng: 76.8783,
    name: 'Kurukṣetra',
    location: 'Haryana, India',
    period: 'Epic battlefield',
    summary: 'The field where the eighteen-day Mahābhārata war was fought. The Bhagavad-gītā — the most translated text in the Sanskrit tradition — was spoken here.',
    detail: 'Kurukṣetra remains a living sacred site with Brahmasarovar, one of the largest sacred tanks in India, still central to pilgrimage. The name appears in Vedic texts predating the Mahābhārata, indicating the significance of this area centuries before the epic narrative was composed. The Bhagavad-gītā begins with a chariot positioned between two armies on this field — the setting is not incidental but the philosophical premise itself: a question about duty, action, and meaning posed at the moment of maximum crisis.',
    tag: 'Mahābhārata · Bhagavad-gītā',
    hero_image: '',
    sections: [
      {
        stat: '18',
        stat_label: 'Days the war lasted',
        text: 'Two armies. Eighteen days. The longest philosophical dialogue in world literature spoken between them — before the first arrow flew.',
      },
      {
        heading: 'The setting is the argument',
        text: 'The Bhagavad-gītā opens with Arjuna\'s chariot positioned between two armies on this field. His question is not strategic. It is: should I fight at all? The battlefield is not incidental. It is the only setting in which the question becomes truly unanswerable by ordinary logic.',
      },
      {
        heading: 'The most translated text in the Sanskrit tradition',
        text: 'The Bhagavad-gītā has been translated into every major language on Earth. Emerson read it at Walden. Thoreau called it "the first and noblest of books." Oppenheimer quoted it at the first nuclear test. The question posed on this field — what is the right action when every option has a cost? — has not aged.',
      },
    ],
    connected: ['hastinapura', 'indraprastha'],
  },
  {
    id: 'dwaraka',
    layer: 'mahabharata',
    color: '#c8923a',
    lat: 22.2394, lng: 68.9678,
    name: 'Dwārakā',
    location: 'Gujarat, India',
    period: 'c. 1500 BCE',
    summary: "Krishna's legendary capital, described in the Mahābhārata as submerged by the sea after his departure. Underwater archaeology has found ancient structures beneath the Gulf of Khambhat.",
    detail: 'Marine archaeologist S.R. Rao and the National Institute of Oceanography conducted underwater excavations from 1983 to 1990, discovering stone anchors, walls, and artifacts at depths of 5–12 metres near the modern coastal town of Dwarka. The finds include triangular stone anchors characteristic of the late Bronze Age, ceramic sherds, and carved stone pieces.',
    tag: 'Mahābhārata · Archaeology',
    hero_image: '',
    sections: [
      {
        stat: '−12 m',
        stat_label: 'Depth of submerged structures',
        text: 'The Mahābhārata describes Dwārakā as a city of unparalleled beauty that the sea reclaimed after Krishna left. Marine archaeology found structures beneath the Gulf of Khambhat.',
      },
      {
        heading: 'What divers found',
        text: 'S.R. Rao\'s 1983–1990 excavations recovered triangular stone anchors characteristic of the late Bronze Age, ceramic sherds, and carved stone pieces at depths of 5–12 metres. The dating of these finds and their connection to the textual Dwārakā is debated. The existence of ancient built structures underwater is not.',
      },
    ],
    connected: ['hastinapura', 'mathura'],
  },
  {
    id: 'indraprastha',
    layer: 'mahabharata',
    color: '#c8923a',
    lat: 28.6093, lng: 77.2425,
    name: 'Indraprastha',
    location: 'Old Fort (Purana Qila), Delhi',
    period: 'c. 1400–1000 BCE',
    summary: 'The capital built by the Pāṇḍavas on land gifted to them — the founding of the city that would become Delhi, one of the longest continuously inhabited places on Earth.',
    detail: 'Excavations beneath the Purana Qila in Delhi have yielded Painted Grey Ware pottery at the lowest stratigraphic levels. The continuity of occupation at this site through every subsequent historical period makes Delhi one of the world\'s oldest continuously inhabited cities.',
    tag: 'Mahābhārata · Delhi',
    hero_image: '',
    sections: [
      {
        stat: '3,000+',
        stat_label: 'Years of continuous habitation',
        text: 'The city the Pāṇḍavas built on a strip of land became Delhi — one of the longest continuously inhabited urban sites on Earth.',
      },
      {
        heading: 'The palace that caused a war',
        text: 'The epic describes the palace of Indraprastha as so perfectly constructed that water appeared to be floors and floors appeared to be water. When Duryodhana visited and stumbled — mistaking an illusion for solid ground — his humiliation planted the seed of everything that followed.',
      },
    ],
    connected: ['hastinapura', 'kurukshetra'],
  },
  {
    id: 'mathura',
    layer: 'mahabharata',
    color: '#c8923a',
    lat: 27.4924, lng: 77.6737,
    name: 'Mathurā',
    location: 'Uttar Pradesh, India',
    period: 'Active from c. 500 BCE',
    summary: "Krishna's birthplace and the center of one of the richest schools of ancient Indian art. The Mathurā school produced some of the finest sculpture of the ancient world.",
    detail: 'Mathurā operated as a major artistic center under the Kushana empire (1st–3rd century CE), producing a distinctive school of red sandstone sculpture that influenced Buddhist, Jain, and Hindu iconography across Asia.',
    tag: 'Mahābhārata · Art History',
    hero_image: '',
    sections: [
      {
        heading: 'Where art and legend meet',
        text: 'Mathurā\'s sculptors working in red sandstone between the 1st and 3rd centuries CE produced images that traveled to every corner of Asia. The British Museum holds them. The Metropolitan Museum holds them. They came from this city.',
      },
    ],
    connected: ['hastinapura', 'dwaraka', 'varanasi'],
  },
  {
    id: 'naimisharanya',
    layer: 'mahabharata',
    color: '#c8923a',
    lat: 26.98, lng: 80.14,
    name: 'Naimiṣāraṇya',
    location: 'Nimsar, Uttar Pradesh',
    period: 'Textual: beginning of Kali-yuga',
    summary: 'The sacred forest where thousands of sages assembled for a thousand-year sacrifice. The Śrīmad-Bhāgavatam opens here.',
    detail: 'The Śrīmad-Bhāgavatam (1.1.4) describes the sage Śaunaka heading a gathering of sages here who asked Sūta Gosvāmī to narrate the essence of all Vedic knowledge.',
    tag: 'Knowledge · Bhāgavatam',
    hero_image: '',
    sections: [
      {
        stat: '1,000',
        stat_label: 'Year sacrifice',
        text: '"Once, in a holy place in the forest of Naimiṣāraṇya, great sages headed by Śaunaka assembled to perform a great thousand-year sacrifice." — Śrīmad-Bhāgavatam 1.1.4',
      },
      {
        heading: 'The first word of the text',
        text: 'The Bhāgavatam opens in this forest. Thousands of sages. One question: what is the essence of all knowledge? The answer became twelve cantos, eighteen thousand verses — the text that the tradition considers the ripened fruit of all Vedic literature.',
      },
    ],
    connected: ['varanasi', 'badrikashrama'],
  },

  // ── RĀMĀYAṆA ────────────────────────────────────────────────────────────────
  {
    id: 'ayodhya',
    layer: 'ramayana',
    color: '#7a9e7e',
    lat: 26.7996, lng: 82.1985,
    name: 'Ayodhyā',
    location: 'Uttar Pradesh, India',
    period: 'Epic capital of Ikṣvāku dynasty',
    summary: "The capital of Rāma's kingdom and the city of his exile and return. One of the seven sacred cities of the Hindu tradition, inhabited continuously for over 2,500 years.",
    detail: "ASI excavations from 2002 to 2003 at the disputed site uncovered structural remains dating to the early medieval period and below, including pillar bases and architectural fragments consistent with a monumental structure predating the Mughal-era mosque.",
    tag: 'Rāmāyaṇa',
    hero_image: '',
    sections: [
      {
        heading: 'The city that never forgot',
        text: 'Ayodhyā appears in the Rāmāyaṇa\'s opening books with the specificity of a city someone has walked: twelve gates, well-paved roads, royal stables, marketplaces. That specificity, repeated across different manuscript traditions over millennia, points to a cultural memory of a real place.',
      },
    ],
    connected: ['chitrakoot', 'panchavati'],
  },
  {
    id: 'lanka',
    layer: 'ramayana',
    color: '#7a9e7e',
    lat: 7.8731, lng: 80.7718,
    name: 'Laṅkā',
    location: 'Sri Lanka (identification debated)',
    period: "Rāvaṇa's kingdom",
    summary: "The island kingdom of Rāvaṇa, described as a city of unparalleled wealth and architecture. Its identification with Sri Lanka is consistent with the Rāmāyaṇa's geography.",
    detail: "Rāvaṇa is one of Sanskrit literature's most complex figures: a master of the Vedas, a devoted practitioner, and a king capable of governing a prosperous realm. His defeat is framed not as simple good versus evil, but as dharmic order reasserting itself against unchecked power.",
    tag: 'Rāmāyaṇa · Identification debated',
    hero_image: '',
    sections: [
      {
        heading: 'The most complex antagonist in world literature',
        text: 'Rāvaṇa is not a simple villain. He is a master of the Vedas. A devoted practitioner. A king who governed a prosperous realm. His defeat is not framed as good defeating evil — it is dharmic order reasserting itself against a man who took what was not his.',
      },
    ],
    connected: ['ramesvaram', 'kishkindha'],
  },
  {
    id: 'kishkindha',
    layer: 'ramayana',
    color: '#7a9e7e',
    lat: 15.3350, lng: 76.4600,
    name: 'Kiṣkindhā',
    location: 'Hampi, Karnataka (UNESCO)',
    period: 'Kingdom of the Vānaras',
    summary: "The mountain kingdom where Rāma forged the alliance that made the rescue of Sītā possible. Hampi's boulder landscape matches the Rāmāyaṇa's description strikingly well.",
    detail: "The Vijayanagara Empire, which made Hampi its capital from the 14th to 16th centuries, explicitly identified the region with Kiṣkindhā and incorporated this identity into its founding mythology.",
    tag: 'Rāmāyaṇa · UNESCO',
    hero_image: '',
    sections: [
      {
        heading: 'The landscape that remembered',
        text: 'The Rāmāyaṇa describes Kiṣkindhā among boulder-strewn hills beside a river. Hampi — a UNESCO World Heritage Site — fits this description so precisely that the Vijayanagara Empire, which built its capital here in the 14th century, incorporated the identification into its founding mythology. The empire ruled from a place it believed Rāma had walked.',
      },
    ],
    connected: ['ayodhya', 'lanka', 'ramesvaram'],
  },
  {
    id: 'chitrakoot',
    layer: 'ramayana',
    color: '#7a9e7e',
    lat: 25.1898, lng: 80.8584,
    name: 'Chitrakoot',
    location: 'Madhya Pradesh / Uttar Pradesh',
    period: 'Site of exile',
    summary: "The forest retreat of Rāma's first exile. The most emotionally intense scenes of the epic occur here — including the confrontation between Rāma and his brother Bharata.",
    detail: "Bharata's plea asks Rāma to abandon the forest and rule; Rāma's refusal upholds a promise made to their dying father. The exchange is a philosophical dialogue about duty, grief, and the limits of personal desire in the face of obligation — with no easy answer.",
    tag: 'Rāmāyaṇa · Pilgrimage',
    hero_image: '',
    sections: [
      {
        heading: 'The unanswerable question',
        text: 'Bharata walks to the forest to beg his brother to come back and rule. Rāma refuses — not because he wants to stay in exile, but because a promise made to a dying father cannot be broken for convenience, however good the reason. The scene has no villain. Both brothers are right. The epic offers no resolution except this: Rāma puts his sandals on the throne, and Bharata rules in his name until he returns.',
      },
    ],
    connected: ['ayodhya', 'panchavati'],
  },
  {
    id: 'panchavati',
    layer: 'ramayana',
    color: '#7a9e7e',
    lat: 19.9975, lng: 73.7898,
    name: 'Pañcavaṭī',
    location: 'Nashik, Maharashtra',
    period: 'Site of abduction',
    summary: "The forest ashram where Rāvaṇa abducted Sītā — the epic's pivot point. The boundary Lakṣmaṇa drew before leaving became proverbial in Indian languages.",
    detail: "Rāvaṇa uses a supernatural golden deer as distraction, then exploits Sītā's compassion. The boundary that Lakṣmaṇa draws — the Lakṣmaṇa-rekhā — became proverbial for a line that cannot be crossed without consequence.",
    tag: 'Rāmāyaṇa',
    hero_image: '',
    sections: [
      {
        heading: 'The line that changed everything',
        text: 'Before leaving to find Rāma, Lakṣmaṇa draws a line in the earth and tells Sītā not to cross it. It is the boundary of safety. When Rāvaṇa appears as a wandering holy man and asks her to step across to give him food, she faces an impossible choice: refuse hospitality to a guest, or cross the line. She crosses. The abduction follows. The Lakṣmaṇa-rekhā became proverbial in Indian languages: a boundary that, once crossed, cannot be uncrossed.',
      },
    ],
    connected: ['chitrakoot', 'kishkindha'],
  },

  // ── TRANSMISSION WEST ───────────────────────────────────────────────────────
  {
    id: 'calcutta-jones',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 22.5726, lng: 88.3639,
    name: 'Calcutta, 1786',
    location: 'Kolkata, West Bengal',
    period: '1786',
    summary: 'Sir William Jones announces that Sanskrit, Greek, Latin, Gothic, and Celtic share a common ancestor. The birth of comparative linguistics.',
    detail: "On February 2, 1786, Jones delivered his Third Anniversary Discourse to the Asiatick Society of Bengal: \"The Sanscrit language, whatever be its antiquity, is of a wonderful structure; more perfect than the Greek, more copious than the Latin...\" This single observation launched the field of historical linguistics.",
    tag: 'Transmission · Linguistics',
    hero_image: '',
    sections: [
      {
        stat: '1786',
        stat_label: 'The year the ancient world got larger',
        text: 'On February 2nd, William Jones told an audience in Calcutta that Sanskrit, Greek, Latin, Gothic, and Celtic all descended from a common source. The ancient world, which Europeans had thought they understood, turned out to have a dimension they had not suspected.',
      },
      {
        heading: 'The sentence that launched a field',
        text: '"The Sanscrit language, whatever be its antiquity, is of a wonderful structure; more perfect than the Greek, more copious than the Latin, and more exquisitely refined than either; yet bearing to both of them a stronger affinity... than could possibly have been produced by accident." — William Jones, 1786',
      },
    ],
    connected: ['frankfurt-schopenhauer', 'oxford-muller'],
  },
  {
    id: 'frankfurt-schopenhauer',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 50.1109, lng: 8.6821,
    name: 'Frankfurt, c. 1814',
    location: 'Frankfurt am Main, Germany',
    period: 'c. 1814–1819',
    summary: 'Arthur Schopenhauer reads the Upaniṣads and calls them "the most rewarding and elevating reading possible." The Upaniṣads enter Western philosophy.',
    detail: "Schopenhauer encountered the Upaniṣads through a Latin translation of a Persian translation. He kept a copy on his desk until his death. His World as Will and Representation (1818) draws explicit parallels between his concept of the blind, universal Will and the Upaniṣadic Brahman.",
    tag: 'Transmission · Philosophy',
    hero_image: '',
    sections: [
      {
        heading: 'Three translations from the original',
        text: 'Schopenhauer read the Upaniṣads in a Latin translation of a Persian translation of a Sanskrit original. Three removes from the source — and still the ideas transmitted intact. He kept the book on his desk until he died.',
      },
      {
        heading: 'What he wrote',
        text: '"In the whole world there is no study so beneficial and so elevating as that of the Upanishads. It has been the solace of my life — it will be the solace of my death." — Arthur Schopenhauer',
      },
    ],
    connected: ['calcutta-jones', 'concord-emerson', 'oxford-muller'],
  },
  {
    id: 'concord-emerson',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 42.4604, lng: -71.3489,
    name: 'Concord, Massachusetts',
    location: 'Massachusetts, USA',
    period: '1840s–1860s',
    summary: 'Emerson and Thoreau read the Bhagavad-gītā at Walden Pond. The Vedic concept of the universal Self becomes central to American Transcendentalism.',
    detail: 'Thoreau writes in Walden (1854): "In the morning I bathe my intellect in the stupendous and cosmogonal philosophy of the Bhagavad-Geeta..." Emerson\'s poem Brahma (1857) is a direct poetic adaptation of Bhagavad-gītā verses.',
    tag: 'Transmission · Literature',
    hero_image: '',
    sections: [
      {
        heading: 'At Walden Pond',
        text: 'Henry David Thoreau built a cabin at Walden Pond in 1845 to live deliberately, and read the Bhagavad-gītā every morning. "In the morning I bathe my intellect in the stupendous and cosmogonal philosophy of the Bhagavad-Geeta, since whose composition years of the gods have elapsed, and in comparison with which our modern world and its literature seem puny and trivial."',
      },
    ],
    connected: ['frankfurt-schopenhauer', 'chicago-vivekananda'],
  },
  {
    id: 'chicago-vivekananda',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 41.8781, lng: -87.6298,
    name: 'Chicago, 1893',
    location: 'Chicago, Illinois, USA',
    period: 'September 11, 1893',
    summary: "Swami Vivekananda addresses the World Parliament of Religions. His opening — 'Sisters and brothers of America' — receives a two-minute standing ovation before he has said anything else.",
    detail: "Vivekananda's address introduced Vedānta to a mass Western audience for the first time, framing it not as a competing religion but as the universal philosophy underlying all religions.",
    tag: 'Transmission · 1893',
    hero_image: '',
    sections: [
      {
        stat: '1893',
        stat_label: 'Chicago, September 11th',
        text: 'He stood at the lectern and said: "Sisters and brothers of America." The audience — 7,000 people — stood and applauded for two minutes. He had said nothing yet.',
      },
      {
        heading: 'What the press wrote',
        text: '"Vivekananda is undoubtedly the greatest figure in the Parliament of Religions. After hearing him we feel how foolish it is to send missionaries to this learned nation." — New York Herald, 1893',
      },
    ],
    connected: ['concord-emerson', 'rishikesh-beatles', 'nyc-prabhupada'],
  },
  {
    id: 'rishikesh-beatles',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 30.0869, lng: 78.2676,
    name: 'Rishikesh, 1968',
    location: 'Uttarakhand, India',
    period: 'February–April 1968',
    summary: "The Beatles arrive at Maharishi Mahesh Yogi's ashram. The most famous band on Earth studying meditation makes it aspirational for millions.",
    detail: "The Beatles' stay in Rishikesh was extensively photographed and covered worldwide. Many of the songs written during the retreat appear on the White Album. George Harrison's sustained engagement with Vedic philosophy shaped his music and his relationship with Ravi Shankar.",
    tag: 'Transmission · Music · 1968',
    hero_image: '',
    sections: [
      {
        stat: '30+',
        stat_label: 'Songs written during six weeks',
        text: 'The most photographed band on Earth went to study meditation in the Himalayas in February 1968. Over thirty songs were written during six weeks. Most appeared on the White Album.',
      },
      {
        heading: 'The longer arc',
        text: 'George Harrison\'s engagement with Vedic philosophy began before Rishikesh and continued until his death. His friendship with Ravi Shankar had already introduced Indian classical music to Western rock audiences. The 1968 visit compressed a decade of cultural bridge-building into a single globally visible event.',
      },
    ],
    connected: ['chicago-vivekananda', 'nyc-prabhupada', 'badrikashrama'],
  },
  {
    id: 'nyc-prabhupada',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 40.7267, lng: -73.9797,
    name: 'Tompkins Square Park, 1966',
    location: 'New York City, USA',
    period: 'October 9, 1966',
    summary: "A.C. Bhaktivedanta Swami leads the first public kirtan in the West. Allen Ginsberg is in the crowd.",
    detail: "Between 1965 and his death in 1977, his movement distributed over 500 million copies of Vedic texts in multiple languages — the largest scale distribution of classical literature in history.",
    tag: 'Transmission · 1966',
    hero_image: '',
    sections: [
      {
        stat: '500M',
        stat_label: 'Copies of Vedic texts distributed',
        text: 'He arrived in New York in 1965 with minimal funds and a trunk of his own Sanskrit translations. A year later, he led a kirtan in a public park in Manhattan. Allen Ginsberg was in the crowd.',
      },
      {
        heading: 'The words that crossed over',
        text: 'Karma, dharma, guru, mantra — words used casually in English today entered Western daily vocabulary substantially through this transmission. The kirtan tradition he planted now produces recordings with hundreds of millions of Spotify streams.',
      },
    ],
    connected: ['chicago-vivekananda', 'rishikesh-beatles'],
  },
  {
    id: 'la-yogananda',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 34.0522, lng: -118.2437,
    name: 'Los Angeles, 1920',
    location: 'Los Angeles, California, USA',
    period: '1920 onwards',
    summary: "Paramahansa Yogānanda founds the Self-Realization Fellowship. His Autobiography of a Yogi becomes one of the most widely read spiritual texts of the 20th century — the book Steve Jobs re-read at the end of his life.",
    detail: "Yogānanda established the template for how Vedic philosophy would be transmitted to Western audiences: experiential, personal, philosophical rather than religious in the institutional sense.",
    tag: 'Transmission · California',
    hero_image: '',
    sections: [
      {
        heading: 'The book Steve Jobs gave away',
        text: 'Steve Jobs read the Autobiography of a Yogi as a teenager. He re-read it at the end of his life. He arranged for every attendee of his memorial service to receive a copy. The book, first published in 1946, remains continuously in print in multiple languages.',
      },
    ],
    connected: ['chicago-vivekananda', 'concord-emerson'],
  },
  {
    id: 'oxford-muller',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 51.7520, lng: -1.2577,
    name: 'Oxford, 1849–1900',
    location: 'Oxford, England',
    period: '1849–1900',
    summary: 'Friedrich Max Müller spends 26 years editing the Rig Veda and launches the Sacred Books of the East — the first time the Vedic corpus was available in English for Western scholarship.',
    detail: "Without Oxford's edition, Nietzsche had no access, Jung had no access, and the 20th-century Western encounter with Vedic philosophy would have been entirely indirect.",
    tag: 'Transmission · Academia',
    hero_image: '',
    sections: [
      {
        stat: '50',
        stat_label: 'Volumes of Sacred Books of the East',
        text: 'Max Müller spent 26 years editing the Rig Veda at Oxford. Then he edited 49 more volumes of primary texts from the Sanskrit, Pāli, Avestan, and Chinese traditions. The Sacred Books of the East made the ancient world readable.',
      },
      {
        heading: 'The gateway every 20th-century thinker walked through',
        text: 'Nietzsche, Jung, Huxley, Eliot, Yeats — every Western intellectual who engaged with Vedic ideas in the 20th century did so through texts that passed through Oxford first. Müller was the translator of the translation.',
      },
    ],
    connected: ['calcutta-jones', 'frankfurt-schopenhauer'],
  },
  {
    id: 'angkor-wat',
    layer: 'transmission',
    color: '#8fa8c8',
    lat: 13.4125, lng: 103.8669,
    name: 'Angkor Wat',
    location: 'Siem Reap, Cambodia',
    period: 'c. 1113–1150 CE',
    summary: 'The largest religious monument on Earth — 400 acres, dedicated to Vishnu. The Vedic tradition reached Southeast Asia not by conquest but by cultural transmission.',
    detail: "Angkor Wat's design is a physical mandala: the central tower represents Mount Meru. Its bas-reliefs depict scenes from the Mahābhārata and Rāmāyaṇa across nearly 800 metres of gallery wall — the largest continuous narrative relief in the world.",
    tag: 'Transmission · Southeast Asia',
    hero_image: '',
    sections: [
      {
        stat: '400',
        stat_label: 'Acres — the largest religious monument on Earth',
        text: 'The Khmer king Suryavarman II built it between 1113 and 1150 CE. It is dedicated to Vishnu. Its central tower represents Mount Meru — the axis of the universe in Vedic cosmology. It sits in Cambodia.',
      },
      {
        heading: 'The longest narrative relief in the world',
        text: 'The bas-reliefs that run around Angkor Wat\'s galleries depict scenes from the Mahābhārata and the Rāmāyaṇa. 800 metres of continuous carved stone. The same stories, the same cosmology — 4,000 kilometres from their origin.',
      },
      {
        heading: 'Nobody sent an army',
        text: 'The Vedic tradition reached Southeast Asia not through military conquest but through trade, scholarship, and the voluntary adoption of its cosmological framework by local rulers who found in it a language adequate to their aspirations. Sanskrit was the administrative and religious language of the Khmer Empire. They chose it.',
      },
    ],
    connected: ['nyc-prabhupada', 'chicago-vivekananda'],
  },

  // ── KNOWLEDGE CENTERS ───────────────────────────────────────────────────────
  {
    id: 'taxila',
    layer: 'knowledge',
    color: '#c46b4d',
    lat: 33.7446, lng: 72.8375,
    name: 'Takṣaśilā',
    location: 'Taxila, Pakistan (UNESCO)',
    period: 'c. 700 BCE – 500 CE',
    summary: 'One of the earliest universities in the world. Students came from across Asia to study the Vedas, Āyurveda, astronomy, law, and military science.',
    detail: "Chandragupta Maurya was educated here. Alexander the Great arrived in 326 BCE and found a city of scholars. Pāṇini, the grammarian who codified Sanskrit, is associated with this region.",
    tag: 'Knowledge · Ancient University',
    hero_image: '',
    sections: [
      {
        stat: '700 BCE',
        stat_label: 'One of the world\'s first universities',
        text: 'Students traveled months on foot from China, Babylonia, and Greece to study here. The subjects: the four Vedas, Āyurveda, astronomy, law, the arts. Alexander the Great arrived in 326 BCE and found a city of scholars.',
      },
      {
        heading: 'The grammarian who changed language',
        text: 'Pāṇini — the man who codified Sanskrit\'s grammar with a precision that modern linguists still use as a model for formal language theory — is associated with this region. His Aṣṭādhyāyī, written around 400 BCE, describes language as a generative system: rules, not lists. It was 2,000 years ahead of Chomsky.',
      },
    ],
    connected: ['nalanda', 'varanasi', 'badrikashrama'],
  },
  {
    id: 'nalanda',
    layer: 'knowledge',
    color: '#c46b4d',
    lat: 25.1366, lng: 85.4432,
    name: 'Nālandā',
    location: 'Bihar, India (UNESCO)',
    period: '5th century CE – 1193 CE',
    summary: 'The greatest university of the ancient world: 10,000 students, 2,000 teachers, millions of manuscripts. Burned to the ground in 1193 CE.',
    detail: "In 1193, Bakhtiyar Khilji attacked and burned the university and its library. Contemporary accounts describe the library burning for three months. Nālandā was designated a UNESCO World Heritage Site in 2016.",
    tag: 'Knowledge · Nālandā',
    hero_image: '',
    sections: [
      {
        stat: '10,000',
        stat_label: 'Students from across Asia',
        text: 'At its height, Nālandā housed 10,000 students and 2,000 teachers. They came from China, Korea, Japan, Central Asia, Persia. Every field of knowledge: logic, grammar, medicine, mathematics, astronomy, metaphysics.',
      },
      {
        heading: 'The Chinese monk who took notes',
        text: 'The monk Xuanzang spent years at Nālandā in the 7th century and left detailed accounts of everything he saw. He returned to China with 657 Sanskrit texts loaded on 20 horses. His journey became the basis for Journey to the West — one of the most beloved novels in Chinese literature.',
      },
      {
        stat: '3',
        stat_label: 'Months the library burned',
        text: 'In 1193, Bakhtiyar Khilji arrived with an army. Contemporary accounts describe the library — millions of manuscripts, centuries of accumulated scholarship — burning for three months. Much of what it contained has never been recovered.',
      },
    ],
    connected: ['taxila', 'varanasi', 'badrikashrama'],
  },
  {
    id: 'varanasi',
    layer: 'knowledge',
    color: '#c46b4d',
    lat: 25.3176, lng: 82.9739,
    name: 'Vārāṇasī',
    location: 'Uttar Pradesh, India',
    period: 'Continuously inhabited since at least 1200 BCE',
    summary: 'The oldest continuously inhabited city on Earth — older than Rome by a thousand years. The living center of Sanskrit scholarship today.',
    detail: 'Mark Twain wrote: "Benares is older than history, older than tradition, older even than legend." Traditional Sanskrit pāṭhaśālās still operate here, transmitting the same curriculum for millennia.',
    tag: 'Knowledge · Living Tradition',
    hero_image: '',
    sections: [
      {
        heading: 'Mark Twain came here in 1896',
        text: '"Benares is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together." — Mark Twain, Following the Equator, 1897',
      },
      {
        stat: '3,000+',
        stat_label: 'Years of unbroken habitation',
        text: 'Older than Rome by a thousand years. Older than Athens. Still functioning as a center of Sanskrit learning — the same curriculum, the same oral transmission methods, the same river.',
      },
      {
        heading: 'The city that refuses to stop',
        text: 'Vārāṇasī has been invaded, damaged, and partially destroyed multiple times across its history. It has never stopped functioning as a center of Sanskrit learning. The pāṭhaśālās — traditional schools — still teach. The ghats are still used for the same rituals they were used for in the first millennium BCE. The city\'s stubbornness is itself the argument.',
      },
    ],
    connected: ['nalanda', 'taxila', 'naimisharanya', 'mathura'],
  },
  {
    id: 'badrikashrama',
    layer: 'knowledge',
    color: '#c46b4d',
    lat: 30.7433, lng: 79.4938,
    name: 'Badarikāśrama',
    location: 'Badrinath, Uttarakhand, India',
    period: 'Since time immemorial',
    summary: "High in the Himalayas, where according to the Bhāgavatam, the highest knowledge has been practiced in unbroken penance since the beginning of the age. One of the four dhāmas.",
    detail: "At 3,133 metres in the Garhwal Himalayas. Śaṅkarācārya established one of his four maṭhas here in the 8th century CE.",
    tag: 'Knowledge · Four Dhāmas',
    hero_image: '',
    sections: [
      {
        heading: 'The Bhāgavatam speaks directly',
        text: '"There in Badarikāśrama the Personality of Godhead, in His incarnation as the sages Nara and Nārāyaṇa, has been undergoing great penance since time immemorial for the welfare of all amiable living entities." — Śrīmad-Bhāgavatam 3.4.22',
      },
      {
        heading: 'The four poles',
        text: 'The Indian subcontinent is organized around four dhāmas — four sacred poles that define its spiritual geography. Badarikāśrama in the north. Rāmeśvaram in the south. Dwārakā in the west. Purī in the east. The tradition mapped its own coordinates onto the land.',
      },
    ],
    connected: ['ramesvaram', 'naimisharanya', 'taxila'],
  },
  {
    id: 'ramesvaram',
    layer: 'knowledge',
    color: '#c46b4d',
    lat: 9.2885, lng: 79.3129,
    name: 'Rāmeśvaram',
    location: 'Tamil Nadu, India',
    period: 'Epic — and living pilgrimage since at least 3rd century BCE',
    summary: "The southernmost dhāma — where Rāma built the causeway to Lanka. The temple corridor here is the longest in India at 1.2 kilometres.",
    detail: "A chain of limestone shoals crossing the Palk Strait toward Sri Lanka — visible from satellite imagery — is known as Adam's Bridge or Rāma Setu.",
    tag: 'Knowledge · Four Dhāmas · Rāmāyaṇa',
    hero_image: '',
    sections: [
      {
        stat: '1,200 m',
        stat_label: 'The longest temple corridor in India',
        text: 'The Rāmanathasvāmy Temple at Rāmeśvaram has a corridor 1,200 metres long. It has been a pilgrimage destination for over two millennia. It sits at the tip of the Indian subcontinent, separated from Sri Lanka by the Palk Strait.',
      },
      {
        heading: 'The bridge that might still be there',
        text: 'A chain of limestone shoals crosses the Palk Strait toward Sri Lanka. Satellite imagery shows them clearly. Known as Adam\'s Bridge or Rāma Setu, they are dated by NASA to approximately 1.7 million years — which predates human construction. Whether they are natural or built, the Rāmāyaṇa\'s description of a bridge built here has been consistent with the geography for three thousand years of storytelling.',
      },
    ],
    connected: ['badrikashrama', 'lanka', 'kishkindha'],
  },
];

// Helper to get a place by ID
export function getPlace(id: string): Place | undefined {
  return PLACES.find(p => p.id === id);
}

// Map-compatible format (for D3)
export const MAP_POINTS = PLACES.map(({ id, layer, color, lat, lng, name, location, period, summary, detail, tag }) => ({
  id, layer, color, lat, lng, name, location, period, summary, detail, tag,
}));
