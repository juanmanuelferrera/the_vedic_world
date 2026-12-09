# The Vedic World
*5,000 Years to Now*

Estado: Mapa en vivo (D3+TopoJSON), CI/CD funcionando. Contenido editorial en investigación.
Siguiente: Investigación vedabase por secciones (ver plan en memoria del proyecto).

## Concepto

Web profesional sobre la civilización védica — desde los Vedas hasta la presencia
global hoy — sin tono religioso ni sectario. Cultura, historia, transmisión.

Modelos de referencia:
- ORBIS (Stanford) — mapa interactivo como gancho viral
- The Pudding — datos editoriales visuales, D3, sin vibecoding
- Atlas Obscura — tono cultural, sin evangelismo

Diferenciador único: la tradición védica es la única civilización antigua cuyo
sonido sobrevivió intacto. Sección «Sonic Archaeology».

Voz narrativa: ElevenLabs (no graba el usuario).
Idioma principal: inglés.
Subtitle: *5,000 Years to Now*

## Secciones (nav actual + propuesta)

1. **The Map** ✅ EN VIVO — D3+TopoJSON, 17 puntos, 3 capas, panel editorial
2. **The Story** — narrativa episódica, origen hasta hoy
3. **Sonic Archaeology** — tradición oral, escritura como regresión, mantras como tecnología
4. **The Epics** — Mahābhārata y Rāmāyaṇa como historia real
5. **The Long View** *(propuesta)* — sistema de yugas, dónde estamos en el ciclo
6. **The Transmission** — cómo llegó a Occidente
7. **You Already Know It** — karma, yoga, avatar, guru en la cultura global

## Técnico

- Stack: Astro + Cloudflare Pages (proyecto `vedicworld`)
- Dominio: vedicworld.vedabase.cc
- CI/CD: GitHub Actions → Cloudflare Pages (npm install → build → wrangler)
- Mapa: D3 + topojson-client + world-atlas (Natural Earth 110m, public domain)
- Protomaps/MapLibre: paquetes instalados, pendiente API key o R2
- Repo: github.com/juanmanuelferrera/the_vedic_world, rama main

## Investigación editorial

Plan completo en memoria del proyecto (Claude memory):
`project_vedicworld_research.md` — referencias vedabase confirmadas + búsquedas pendientes por sección.

Sesiones de investigación a hacer (una por sección):
- [ ] The Long View: SB 12.2.1–16 síntomas Kali-yuga, SB 3.11 duración yugas
- [ ] Sonic Archaeology: SB 1.4.17–25 (Vyāsa escribe por memoria acortada en Kali)
- [ ] The Story: Bhārata-varṣa, origen civilización védica, teoría aria invertida
- [ ] The Epics: datos arqueológicos (confirmados: Hastināpura, Dwārakā, Indraprastha)
- [ ] You Already Know It: palabras sánscritas en inglés/español, raíces PIE

## Log

- 2026-12-09: Repo creado. Nombre y subtitle confirmados.
- 2026-12-09: CI/CD configurado (GitHub Actions → Cloudflare Pages).
- 2026-12-09: Mapa Leaflet → D3+TopoJSON. Zero dependencias externas.
  17 puntos: 5 Mahābhārata, 5 Rāmāyaṇa, 7 Transmisión. Panel editorial por punto.
- 2026-12-09: Plan editorial completo en memoria. Protomaps pendiente.
