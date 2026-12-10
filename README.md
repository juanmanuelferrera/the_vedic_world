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

## Architecture: A World to Explore

The site is organized around the **map as the entry point**. Each geographic point opens a full city experience — an immersive, Pudding-style scrollytelling page that explores every dimension of that place.

### The Map
25 points across 4 layers: Mahābhārata sites, Rāmāyaṇa sites, Transmission West, and Knowledge Centers. Each dot on the map is a door.

### City Experiences
Each city page is a full narrative — not a summary. Sections reveal:

- **History** — the archaeological and textual record
- **Knowledge** — what was produced or transmitted here (texts, grammar, medicine, mathematics)
- **Music** — the living musical tradition of the place
- **Food** — the cuisine and its āyurvedic roots  
- **Medicine** — Āyurveda as it was and is practiced locally
- **The living tradition** — what still functions today

Connected places are linked at the bottom of each city — the reader navigates the network naturally.

### Thematic Sections
- **You Already Know It** (`/words`) — 11 English words that are Sanskrit
- **Sanskrit Roots** (`/etymology`) — the generative root system behind the shared vocabulary of civilization
- **The Living Memory** (`/sonic`) — the mantra tradition, oral transmission, AUM
- **The Story** (`/story`) — the full arc: cosmology, yugas, transmission

---

## Editorial Principles

**Three valid sources — everything else is cut:**
1. Verifiable archaeological data (excavation, institution, date, specific find)
2. Primary text cited verbatim (book, canto, verse — exact reference)
3. Verifiable cultural or linguistic data (etymology with documented chain, historical record with date)

**Tone:** BBC Civilisations · National Geographic · Atlas Obscura · The Pudding. Rigorous and specific — built for a reader with no prior knowledge of the tradition and no patience for vagueness.

**The scope:** Vedic civilization as a holistic knowledge system — cosmology, mathematics, medicine, grammar, music, architecture, moral philosophy, the epics, the food culture, the transmission to the modern West.

**Images:** Public domain and CC-licensed material from Wikimedia Commons, the Metropolitan Museum of Art (CC0), the Smithsonian Open Access collection.

**Prohibited:** Proto-Indo-European (unproven hypothesis with no attested texts — Sanskrit is the oldest documented member of its language family). Devotional or sectarian framing. Prabhupāda cited by name in site content.

---

## Design

- **Dark canvas:** near-black `#07090f` · accent colors by layer (amber, green, blue, terracotta)
- **Typography:** EB Garamond (serif) + Inter (sans) · fluid scale via `clamp()`
- **Scrollytelling:** full-viewport sections, sticky backgrounds, Intersection Observer reveals — no external library
- **Map:** D3 + TopoJSON + Natural Earth data (public domain) — no tile service, no API key

Reference projects: The Pudding · Atlas Obscura · ORBIS (Stanford) · Perseus Digital Library · Radio Garden

---

## Stack

- **Framework:** [Astro](https://astro.build) (static output)
- **Deploy:** Cloudflare Pages via GitHub Actions CI/CD
- **Map:** D3 + topojson-client + world-atlas
- **Place data:** `src/data/places.ts` — shared between map and city pages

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
