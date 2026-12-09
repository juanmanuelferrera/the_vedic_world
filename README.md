# The Vedic World
### *5,000 Years to Now*

A professional editorial web project about Vedic civilization — from the oldest continuously transmitted oral texts in human history to the words karma, yoga, avatar and sugar in everyday use today.

**Live:** [vedicworld.vedabase.cc](https://vedicworld.vedabase.cc) · In development

---

## What This Is

The Vedic tradition is the oldest continuously active knowledge system on Earth. Its cosmology calculated time in billions of years before Western science did. Its mathematicians invented the zero. Its medical tradition — Āyurveda — predates Hippocrates. Its oral transmission preserved more text, with more precision, than any written culture.

This project presents that story — rigorously, editorially, without preaching — for anyone who is curious and has no prior knowledge of the tradition.

Tone: BBC Civilisations. National Geographic. Not a temple website.

---

## Sections

| Section | Status | Description |
|---|---|---|
| **The Map** | ✅ Live | Interactive D3 globe — 17 locations across 3 layers: Mahābhārata sites, Rāmāyaṇa sites, and Transmission West (Calcutta 1786 → New York 1966). Click any point for archaeological and historical detail. |
| **The Story** | Planned | The arc: what this civilization knew, how it organized time, why it matters now. Cosmology, yugas, the epics, the transmission. |
| **The Living Memory** | Planned | The only ancient civilization whose sound never went silent. 5,000 years of oral transmission without losing a syllable — and why that required no writing. |
| **You Already Know It** | Planned | Karma, yoga, avatar, guru, sugar, chess, zero, orange — the Sanskrit words already in your language and culture. |

---

## Editorial Principles

**Three valid sources — everything else is cut:**
1. Verifiable archaeological data (excavation, institution, date, specific find)
2. Primary text cited verbatim (book, canto, verse — exact reference)
3. Verifiable cultural or linguistic data (etymology with documented chain, historical record with date)

**The scope:** Vedic civilization as a holistic knowledge system — cosmology, mathematics, medicine, grammar, music, architecture, moral philosophy, the epics, the transmission to the modern West. Not a site about any single religious tradition.

**The model:** Schopenhauer reading the Upaniṣads, Thoreau reading the Gītā at Walden Pond, William Jones announcing the common ancestor of Sanskrit and Latin — the encounter between this civilization and the modern Western mind, documented with primary sources.

---

## Design

- **Dark canvas:** `#0d0c0a` warm black · saffron accent `#c8923a` used sparingly
- **Typography:** EB Garamond (serif) + Inter (sans) · fluid scale via `clamp()`
- **Zero decorative effects:** no gradients, no glassmorphism, no vibecoded aesthetics
- **Map:** D3 + TopoJSON + Natural Earth data (public domain) — no external tile service, no API key

Reference projects: ORBIS (Stanford) · Atlas Obscura · The Pudding · Perseus Digital Library

---

## Stack

- **Framework:** [Astro](https://astro.build) (static output)
- **Deploy:** Cloudflare Pages via GitHub Actions CI/CD
- **Map:** D3 + topojson-client + world-atlas
- **Planned:** MapLibre GL + Protomaps for detail views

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
