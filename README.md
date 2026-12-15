# The Vedic World
### *5,000 Years to Now*

An editorial web project documenting Vedic civilization — the oldest continuously active knowledge system on Earth, and one of the least studied.

**Live:** [vedicworld.vedabase.cc](https://vedicworld.vedabase.cc)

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

The site is a knowledge explorer: low friction, direct access to 176 documented articles and 114 philosophy questions.

### `/explore` — The Index
All topics in one searchable page (Browse, Discover constellation, and Journey modes). Five browseable categories:

- **Disciplines** (70): Āyurveda, Mathematics, Grammar, Yoga, Architecture, Cosmology, Ecology, Logic, Music, Chess, Oral Tradition, Political Philosophy, Consciousness, Karma, Education, Mahābhārata, Vāstu, Kerala School…
- **Places** (40): Vārāṇasī, Kurukṣetra, Nālandā, Takṣaśilā, Dvārakā, Mathurā, Ayodhyā, Mohenjo-daro, Hampi, Angkor Wat, and Western transmission points (Chicago, Concord, Frankfurt, Oxford, London/Calcutta, New York…)
- **People** (30): Cāṇakya, Pāṇini, Suśruta, Caraka, Āryabhaṭa, Bhāskarācārya, Rāmānujan, Kālidāsa, Ādi Śaṅkara, Abhinavagupta, Caitanya, Vivekananda, Schrödinger, Oppenheimer…
- **Dialogues** (36): Comparative essays pairing Western thinkers (Plato, Aristotle, Kant, Schopenhauer, Leibniz, Jung, Descartes, Sartre…) with Vedic concepts
- **Philosophy** (114 questions): Direct thematic Q&A entries in `src/data/philosophy-questions.json`

Client-side fuzzy search filters entries live as you type (diacritic-insensitive).

### `/discipline/[id]`, `/place/[id]`, `/person/[id]`, `/dialogue/[id]`
Each topic page renders its markdown content with:
- Editorial introduction and historical facts
- Primary source citations (Bhagavad-gītā, Śrīmad-Bhāgavatam, Upaniṣads, classical treatises) treated as primary historical documents
- Archaeological and scientific corroboration
- Connected topics and Journey navigation at the foot of the page

Spanish UI routes live under `/es/explore`, `/es/discipline/[id]`, `/es/place/[id]`, and `/es/person/[id]`.

### `/map`, `/words`, `/etymology`, `/story`
- **`/map`:** D3 + TopoJSON interactive map (`src/data/map-points.ts`, 29 points across 3 layers) with editorial panel per point.
- **`/words`:** Scrollytelling transmission chains for everyday English words of Sanskrit origin.
- **`/etymology`:** Scrollytelling breakdown of 15 Sanskrit *dhātu* verbal roots and European cognates.
- **`/story`:** Narrative overview connecting the chapters.

---

## Knowledge Base

Published content lives in `src/content/` (Astro Content Collections validated by `src/content.config.ts`), with background research notes in `knowledge/` and audit/editorial docs in `plan/`:

```
src/content/
  disciplines/   — 70 markdown articles
  places/        — 40 markdown articles
  people/        — 30 markdown articles
  dialogues/     — 36 markdown articles
src/content.config.ts   — Zod schemas for all four collections
src/data/
  map-points.ts         — 29 geographic points rendered on /map
  philosophy-questions.json — 114 Q&A entries
```

Article counts on Home and About are computed at build time via `src/lib/counts.ts` and `src/data/map-points.ts`.

---

## Adding an Article

Adding a new `.md` file under `src/content/` automatically wires it into `/explore`, the topic graph (`src/lib/topic-graph.ts`), `sitemap-0.xml`, and the downloadable PDF/EPUB book built in CI.

1. **Create the markdown file** under the matching collection (`disciplines`, `places`, `people`, or `dialogues`):
   `src/content/<collection>/<id>.md`
   The `id` field in frontmatter should match the filename slug and use lowercase kebab-case.
2. **Fill the frontmatter** according to `src/content.config.ts`:
   - Always include: `id`, `name`, `tagline`, `image`, `image_caption`, `connections` (or `places`/`disciplines` for people), `draft: false`.
   - Keep `tagline` **at or under 160 characters** (it serves as the HTML `<meta name="description">`).
   - Use valid IDs in `connections`, `origin_places`, `places`, and `disciplines` so the Journey graph links cleanly without dead ends.
3. **Add the hero image** in `public/images/topics/<id>.jpg` (prefer landscape orientation; if portrait, set `image_position: "center top"`).
   - Commit the high-resolution original (public domain or CC-licensed) and document subject, date, author, and license in `image_caption`.
   - Do **not** manually downscale for web compression: CI builds the book from originals first and runs `node scripts/optimize-images.mjs` afterward.
4. **Follow the body structure and editorial rules:**
   - Start the body with `# <Title> — <Subtitle>` (hidden on the web page by `src/components/ArticleBody.astro` and used as the chapter title in the PDF/EPUB).
   - Keep visible prose concise; place extended primary-source excerpts and deeper notes inside `<details><summary>Go deeper</summary>` (with `### In the texts`, `### Sources`, etc.).
   - Verify every Bhagavad-gītā, Śrīmad-Bhāgavatam, Caitanya-caritāmṛta, and Īśopaniṣad blockquote verbatim against first-edition texts (`~/git_projects/vedabase-original`, never `vedabase.io`), with exact `Book Chapter.Verse` attribution.
   - Never use `PIE` / `Proto-Indo-European`; never frame content devotionally or cite Prabhupāda as a religious authority.
5. **If adding a new `/map` location**, add its entry to `src/data/map-points.ts` with the matching `place` `id` (`tests/map-points.test.js` enforces that every map point has a `/place/<id>` article).
6. **Verify locally before pushing:**
   ```bash
   npm test
   python3 scripts/check_quotes.py          # if ~/git_projects/vedabase-original is available
   npm run build
   npm run check:site                       # requires public/downloads/{vedic-world.pdf,vedic-world.epub,book.json}
   ```
   (To regenerate the book locally, run `python3 scripts/build_book.py --install` — requires XeLaTeX, Pandoc 3, `rsvg-convert`, `poppler`, and `pyyaml`/`pillow`. On push to `main`, GitHub Actions automatically rebuilds the book whenever `src/content/**`, `public/images/**`, `scripts/build_book.py`, `assets/book/**`, or `assets/fonts/**` change.)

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

- **Framework:** [Astro](https://astro.build) 7 (static output + `@astrojs/sitemap`)
- **Content:** Astro Content Collections + Zod validation (`src/content.config.ts`)
- **Map:** D3 + `topojson-client` + `world-atlas` (Natural Earth public domain — no tile service, no API key)
- **Book:** `scripts/build_book.py` (Pandoc 3 + XeLaTeX with bundled fonts in `assets/fonts/`)
- **Deploy:** Cloudflare Pages via `.github/workflows/deploy.yml` (`ci/*` branches run tests, book build, image optimization, Astro build, and `check:site` without deploying)

---

## Development

```bash
npm install
npm run dev        # localhost:4321
npm test           # unit + map-point tests
npm run build      # static output → dist/
npm run check:site # verify links, 404, sitemap, and book downloads in dist/
```

Pushing to `main` builds the PDF/EPUB (cached by input hash), optimizes web JPEGs, runs tests and `check:site`, and deploys to Cloudflare Pages.

---

## Status

See `PROGRESS.md` for current state and next steps.
