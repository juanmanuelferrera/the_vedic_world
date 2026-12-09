# The Vedic World
### *5,000 Years to Now*

A professional editorial web project about Vedic civilization — from the oldest oral texts in human history to the global cultural presence of karma, yoga, kirtan, and avatar in everyday life today.

**Live:** `vedicworld.vedabase.cc` (Cloudflare Pages, in development)

---

## What This Is

The Vedic tradition is the oldest continuously active civilization on Earth. Its concepts permeate modern culture, its music is performed on five continents, and its philosophical questions were rediscovered by Schopenhauer, Emerson, and the Beatles without most people knowing where they came from.

This project presents that story — rigorously, editorially, without preaching — through six interconnected sections:

| Section | Format | Description |
|---|---|---|
| **The Map** | Interactive | Real geography of the Mahābhārata and Rāmāyaṇa, with archaeological notes |
| **The Story** | Audio + text | 11 episodes from the Vedas to 500 million books crossing an ocean |
| **Sonic Archaeology** | Audio-first | The only ancient civilization whose sound never went silent |
| **The Epics** | Text | Mahābhārata and Rāmāyaṇa as world literature |
| **The Transmission** | Text + timeline | How Vedic ideas reached the West, from Schopenhauer to Spotify |
| **You Already Know It** | Interactive | Sanskrit words in everyday English |

---

## Design Philosophy

- **Editorial, not academic.** BBC Civilisations and National Geographic, not Wikipedia.
- **Zero decorative effects.** Typography, spacing, and photography carry the design. No gradients, no glassmorphism, no vibecoded aesthetics.
- **Dark-first.** Warm black canvas (`#0d0c0a`), saffron accent (`#c8923a`) used sparingly.
- **Typography:** EB Garamond (serif) + Inter (sans). Fluid scale via `clamp()`.
- **Audio:** ElevenLabs AI voice for narrative episodes. Real recordings for Sonic Archaeology.

Reference projects studied: ORBIS (Stanford), *The History of Rome* podcast (Mike Duncan), Perseus Digital Library (Tufts), Atlas Obscura, The Pudding, Quiet Pages (structural patterns, MIT).

---

## Stack

- **Framework:** [Astro](https://astro.build) (static output)
- **Deploy:** Cloudflare Pages → `vedicworld.vedabase.cc`
- **Fonts:** EB Garamond + Inter (Google Fonts)
- **Map:** Leaflet.js (planned)
- **Audio:** ElevenLabs + native `<audio>` element

---

## Structure

```
src/
├── pages/
│   ├── index.astro         Home
│   ├── map.astro
│   ├── story/
│   │   └── [slug].astro    Dynamic episode pages
│   ├── sonic.astro
│   ├── epics.astro
│   ├── transmission.astro
│   └── words.astro
├── layouts/
│   └── Base.astro
├── components/
│   ├── AudioPlayer.astro   (planned)
│   ├── MapPanel.astro      (planned)
│   └── EpisodeCard.astro   (planned)
└── content/
    ├── episodes/           Markdown, one per episode
    ├── map-points/         Markdown, one per location
    └── words/              Markdown, one per Sanskrit word

public/
├── styles/global.css
└── audio/                  MP3s from ElevenLabs
plan/
├── master-reference.md     Full design and content decisions
├── editorial.md            All 11 episodes outlined
└── arquitectura.md         (planned)
```

---

## Content

All 11 episodes are outlined in `plan/editorial.md`. Primary sources come from [vedabase.cc](https://vedabase.cc).

### Episode list

1. Before Writing — the Vedas as living memory
2. The Questions That Never Aged — the Upaniṣads
3. The War That Contains Everything — Mahābhārata
4. The Dialogue on the Battlefield — Bhagavad-gītā
5. The Hero's Journey — Rāmāyaṇa
6. First Contact — Schopenhauer reads the Upaniṣads
7. Chicago, 1893 — Vivekananda
8. The Yogi Who Came West — Yogānanda
9. The Beatles in India — 1968
10. One Man, 500 Million Books — Prabhupāda
11. The Words That Stayed — karma, yoga, avatar today

---

## Development

```bash
npm install
npm run dev      # localhost:4321
npm run build    # static output → dist/
```

Deploy: `wrangler pages deploy dist --project-name vedicworld` (ask before running).

---

## Status

See `PROGRESS.md` for current state and next steps.
