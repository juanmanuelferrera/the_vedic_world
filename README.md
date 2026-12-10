# The Vedic World
### *5,000 Years to Now*

An editorial web project documenting Vedic civilization — the oldest continuously active knowledge system on Earth, and one of the least studied.

**Live:** [vedicworld.vedabase.cc](https://vedicworld.vedabase.cc) · In development

---

## The Gap

Western education teaches civilizations in roughly this order: Greece, Rome, Egypt, Mesopotamia. These are presented as the foundations of science, philosophy, mathematics, law, and culture.

Vedic civilization is not in that list. It is studied, when studied at all, through the narrow lens of religion — as mythology or devotion, not as a knowledge system.

That is a significant omission. This civilization:

- Calculated the age of the universe in billions of years before Western science had the concept
- Developed the number zero and the decimal system — without which modern mathematics, computing, and physics are impossible
- Produced the world's oldest continuously transmitted texts, preserved orally with a precision that required no writing
- Generated a medical tradition predating Hippocrates, a grammatical system still considered one of the most sophisticated ever constructed, and an astronomical framework that tracked planetary cycles with documented accuracy
- Left its mark on every European language — in words as common as sugar, orange, chess, yoga, karma, and zero

This project documents that story with primary sources, archaeological data, and verifiable historical evidence.

---

## Architecture

The site is a knowledge explorer: low friction, direct access to hundreds of well-documented topics.

### `/explore` — The Index
All topics in one searchable page. Three collections:

- **Disciplines** (20+): Āyurveda, Mathematics, Grammar, Yoga, Architecture, Cosmology, Ecology, Logic, Music, Chess, Oral Tradition, Political Philosophy, Consciousness, Karma, Education, Mahābhārata, Vāstu, Varna System, Paramparā, Yuga-Cosmology, Vedic Mathematics, Īśopaniṣad…
- **Places** (18): Vārāṇasī, Kurukṣetra, Nālandā, Takṣaśilā, Dvārakā, Mathurā, Ayodhyā, Naimiṣāraṇya, Hastināpura, Badrīkāśrama, Rāmeśvaram, Sarasvatī, Angkor Wat, and four western transmission points (Chicago, Concord, Frankfurt, Oxford)
- **People** (4+): Cāṇakya, Pāṇini, Suśruta, Caraka

Client-side search filters all cards live as you type.

### `/place/[id]`, `/discipline/[id]`, `/person/[id]`
Each topic page renders its markdown content with:
- Editorial introduction and historical facts
- Primary source citations (Bhagavad-gītā, Śrīmad-Bhāgavatam, Upaniṣads) treated as primary documents — same as citing Aristotle or Homer
- Archaeological and scientific corroboration
- Connected topics at the foot of the page

### `/map`
D3 + TopoJSON interactive map. 18 geographic points, 3 layers, editorial panel per point.

---

## Knowledge Base

All content lives in `knowledge/` (research notes) and `src/content/` (Astro Content Collections with Zod schemas).

```
knowledge/
  disciplines/   — 24 research files
  places/        — 18 research files
  people/        — 4 research files
  editorial/     — tone examples, search strategy
  concepts/      — sacred geography, cross-cutting concepts

src/content/
  disciplines/   — 20 typed markdown files (frontmatter + prose)
  places/        — 18 typed markdown files
  people/        — 4 typed markdown files
  config.ts      — Zod schemas for all three collections
```

Each content file has structured frontmatter: `id`, `name`, `era`, `type`, `connections[]`, `vedabase_refs[]`, `tagline`, `world_first` (where applicable), `draft`.

---

## Editorial Principles

**Three valid sources — everything else is cut:**
1. Verifiable archaeological data (excavation, institution, date, specific find)
2. Primary text cited verbatim (book, canto, verse — exact reference)
3. Verifiable cultural or linguistic data (etymology with documented chain, historical record with date)

**Tone:** BBC Civilisations · National Geographic · Atlas Obscura. Rigorous and specific — built for a reader with no prior knowledge of the tradition and no patience for vagueness.

**Primary sources used:** Bhagavad-gītā, Śrīmad-Bhāgavatam, Upaniṣads, Mahābhārata — cited as historical documents, not religious texts. Same treatment as Homer or Herodotus.

**External corroboration used:** Marine Archaeology Centre (Dvārakā), ASI, ISRO, NASA/ESA, William Jones 1786, Noam Chomsky on Pāṇini, Carl Sagan on Vedic cosmology, 1794 *Gentleman's Magazine* (rhinoplasty), Ibn Sīnā's *Canon of Medicine*.

**Images:** Public domain and CC-licensed — Wikimedia Commons, Metropolitan Museum (CC0), Smithsonian Open Access.

**Prohibited:** Proto-Indo-European (no attested texts — Sanskrit is the oldest documented member of its language family). Devotional or sectarian framing. Prabhupāda cited by name in site content.

---

## Design

- **Dark canvas:** `#0d0c0a` warm black · accent saffron `#c8923a`
- **Typography:** EB Garamond (serif headings + quotes) + Inter (sans body) · fluid scale via `clamp()`
- **No cinematic effects** — content-first, low friction
- **Map:** D3 + TopoJSON + Natural Earth (public domain) — no tile service, no API key

---

## Stack

- **Framework:** [Astro](https://astro.build) 5 (static output)
- **Content:** Astro Content Collections + Zod validation
- **Deploy:** Cloudflare Pages via GitHub Actions CI/CD
- **Map:** D3 + topojson-client + world-atlas

---

## Development

```bash
npm install
npm run dev      # localhost:4321
npm run build    # static output → dist/
```

Deploys automatically on push to `main` via GitHub Actions → Cloudflare Pages.

---

## Status

See `PROGRESS.md` for current state and next steps.
