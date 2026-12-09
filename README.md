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

## Structure: A Guided Experience

The site is designed as a **linear narrative** — four chapters that carry the reader through the story without exhaustion. Each chapter ends with a question the next chapter answers.

| Chapter | Section | Status | Hook out |
|---|---|---|---|
| 1 | **You Already Know It** | ✅ Live | "Every word lost something in transit. How did they preserve the original?" |
| 2 | **The Living Memory** | In development | "What were they carrying with such precision?" |
| 3 | **The Map** | ✅ Live | "These places are real. So is the knowledge that came from them." |
| 4 | **The Story** | In development | The full arc — cosmology, yugas, medicine, mathematics, transmission |

Editorial principle: **never more than 150 words of continuous prose without a visual break**. The site respects the reader's attention at every unit. No section exhausts. Every section leaves a door open.

---

## Editorial Principles

**Three valid sources — everything else is cut:**
1. Verifiable archaeological data (excavation, institution, date, specific find)
2. Primary text cited verbatim (book, canto, verse — exact reference)
3. Verifiable cultural or linguistic data (etymology with documented chain, historical record with date)

**Tone:** BBC Civilisations · National Geographic · Atlas Obscura. Rigorous and specific — built for a reader with no prior knowledge of the tradition and no patience for vagueness.

**The scope:** Vedic civilization as a holistic knowledge system — cosmology, mathematics, medicine, grammar, music, architecture, moral philosophy, the epics, the transmission to the modern West.

**Prohibited concepts:** Proto-Indo-European (an unproven hypothesis with no attested texts — Sanskrit is the oldest documented member of its language family, not a descendant of a hypothetical ancestor).

---

## Design

- **Dark canvas:** `#0d0c0a` warm black · saffron accent `#c8923a` used sparingly
- **Typography:** EB Garamond (serif) + Inter (sans) · fluid scale via `clamp()`
- **Zero decorative effects:** no gradients, no glassmorphism, no vibecoded aesthetics
- **Map:** D3 + TopoJSON + Natural Earth data (public domain) — no external tile service, no API key
- **Scrollytelling:** Intersection Observer, no external library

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
