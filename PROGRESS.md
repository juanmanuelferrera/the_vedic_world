# The Vedic World
*5,000 Years to Now*

Estado: 176 artículos en vivo (nuevo: Caitanya Mahāprabhu en People); Journey rehecho; cubierta nueva del libro (rueda de Konark sin virado); libro 176 entradas / 358 pp desplegado.
Siguiente: nada pendiente.

---

## Concepto editorial

Web profesional sobre la civilización védica como **sistema holístico de conocimiento**.
Tono BBC/NatGeo. Nunca sectario, nunca devocional. Para un público universitario occidental sin conocimiento previo.

**El gancho**: en la universidad te enseñaron Grecia, Roma, Egipto, Mesopotamia. Esta faltó en el programa. Es más antigua que todas ellas. Y nunca paró.

Modelos de referencia: The Pudding · Atlas Obscura · ORBIS Stanford · Perseus Digital Library

---

## Estructura narrativa (lineal, 4 capítulos)

Cada capítulo cierra con una pregunta que el siguiente responde. Nunca más de 150 palabras de prosa seguida. Ritmo variable: golpe → contexto → dato específico → puerta entreabierta.

| Cap | Sección | URL | Estado | Cliffhanger de salida |
|---|---|---|---|---|
| 1 | **You Already Know It** | /words | ✅ VIVO | "Estas palabras cruzaron el mundo. Aquí está de dónde vienen." → /map |
| 2 | **The Map** | /map | ✅ VIVO | "Estos lugares transmitieron algo. Sin escribir ni una palabra." → /sonic |
| 3 | **The Living Memory** | /sonic | ✅ VIVO | "¿Qué estaban transmitiendo con tanta precisión?" → /story |
| 4 | **The Story** | /story | ✅ VIVO | "La civilización nunca paró. Sigue aquí." → bridge a /map y /words |

---

## Estado de páginas

### /words — You Already Know It ✅
- 11 palabras: Sugar, Zero, Chess, Orange, Yoga, Avatar, Jungle, Thug, Shampoo, Zen, Karma
- Formato scrollytelling: cadena de transmisión con fechas + historia en 1-2 frases (aperitivo)
- Bridge narrativo al final → The Living Memory
- AUM **NO incluido** — no es una palabra cotidiana, pertenece a The Living Memory

### /map — The Map ✅
- D3 + TopoJSON + world-atlas (sin dependencias externas, sin API key)
- 17 puntos: 5 Mahābhārata, 5 Rāmāyaṇa, 7 Transmisión Oeste
- Bug corregido: CSS Astro scoping → colores D3 ahora inline
- Panel editorial por punto con summary + detail

### /sonic — The Living Memory ✳️ PENDIENTE
Contenido planificado:
- El mantra como protocolo de toda la vida (medicina, arquitectura, agricultura, nacimiento, muerte)
- AUM: el símbolo ॐ es un diagrama de estados de conciencia, no es decorativo ni occidental
- La escritura como regresión, no como progreso (memoria entrenada más precisa que el manuscrito)
- SB 1.4.17–25: Vyāsa escribe los Vedas porque la memoria humana se acorta en Kali-yuga
- La gramática sánscrita como ventana cultural:
  - Puruṣa: "yo" va en último lugar (uttama puruṣa, "el último/más elevado") — el ego no es el centro
  - √gam (ir) + ā- prefix = āgam (llegar) — el movimiento es siempre hacia una llegada
  - Hyas/śvas: la misma palabra para ayer y mañana — el tiempo es cíclico, no lineal
  - Gavishti (guerra) = "deseo de más vacas" — lo que las guerras eran realmente

### /story — The Story ✳️ PENDIENTE
Arco completo: cosmología védica, sistema de yugas, el conocimiento que tenían, cómo y por qué llegó hasta hoy.

---

## Proyecto pendiente: Raíces sánscritas (/roots)

Propuesto en sesión 2026-12-09. Tres componentes:

**1. Cómo funciona el sistema de raíces (dhātu)**
- ~2.000 raíces verbales en el dhātupāṭha de Pāṇini
- Sistema generativo: una raíz + prefijos/sufijos = cientos de palabras
- Sanskrit no toma prestado — crea desde dentro (reflejauna civilización que se considera completa)
- Ejemplo: √vid → veda, vidyā, avidyā + video, vision, wise, wit (en Occidente)
- Ejemplo: √man → manas, mantra + mind, mental, memory, mens (latín), menos (griego)
- Ejemplo: √yuj → yoga, yuj + yoke, junction, join

**2. Lista descargable de raíces**
- Fuente: Monier-Williams Sanskrit-English Dictionary (dominio público, disponible en XML)
- Formato: CSV/JSON con raíz, significado, palabras derivadas en sánscrito, cognados europeos
- Servir como asset estático en /data/roots.json

**3. Visualización interactiva de etimologías** ← PRÓXIMA SESIÓN
- Formato aperitivo: 20-30 raíces seleccionadas, igual que /words (una raíz por scroll)
- Cada raíz: significado + árbol de derivados en sánscrito + cognados en 4-5 lenguas
- Descarga del dataset completo (CSV/JSON) para el lector curioso
- Fuentes de datos:
  - **Monier-Williams** Sanskrit-English Dictionary (XML, dominio público, 186.000 entradas) ← fuente principal
  - **veda.harekrsna.cz** (CC-BY-SA 3.0) — 9 entradas ya extraídas en scratchpad:
    `etymology_harekrsna.json` — gnosis=jñāna, veda=√vid, karma, dharma, avatar, prana, passion/vasana, gotra, ṛc
  ⚠️ No usar estilo ni marco editorial del sitio — solo los datos verificables
- Entradas prioritarias (más impactantes para audiencia occidental):
  - gnosis (Greek) = jñāna (Sanskrit) ← la más sorprendente
  - veda = √vid = video, vision, wise, wit
  - √man → manas, mantra + mind, mental, memory, mens (Latin), menos (Greek)
  - √stha → sthāna + stand, state, stable, status (Latin), histēmi (Greek)
  - √dā → dāna + donate, data, dose (Latin), didōmi (Greek)
  - prana vs Latin anima → animation
  - dharma = √dhri (no equivalent in Western languages)
  - √yuj → yoga + yoke, junction, join

---

## Principios editoriales fijos

- **Tono**: BBC Civilisations / NatGeo / Atlas Obscura
- **PIE prohibido**: Proto-Indo-European es hipótesis sin textos atestiguados. Sanskrit es el idioma más antiguo documentado. Nunca "raíz PIE".
- **Prabhupāda**: fuente de trabajo (cubre el territorio con amplitud, referencia textos primarios). No citado por nombre en el sitio. No superlativo.
- **Verificación**: dato arqueológico | texto primario verbatim | etimología con cadena documentada
- **Nunca más de 150 palabras de prosa seguida** sin corte visual

---

## Técnico

- Stack: Astro (static) + Cloudflare Pages (proyecto `vedicworld`)
- CI/CD: GitHub Actions → wrangler pages deploy, rama main
- Mapa: D3 + topojson-client + world-atlas (Natural Earth 110m, public domain)
- MapLibre GL + PMTiles instalados, pendiente (necesita API key o R2 con archivo .pmtiles)
- Repo: github.com/juanmanuelferrera/the_vedic_world (público), rama main

---

## Log

- 2026-12-09: Repo público. CI/CD. Mapa Leaflet → D3+TopoJSON. 17 puntos.
- 2026-12-09: /words en vivo. 11 palabras scrollytelling. Bridge narrativo a /sonic.
- 2026-12-09: Bug mapa corregido (Astro CSS scoping → D3 inline styles).
- 2026-12-09: Nav reducida a 4. Homepage con gancho universitario.
- 2026-12-09: PIE eliminado de todo el sitio (hipótesis no probada).
- 2026-12-09: AUM removido de /words — pertenece a /sonic (The Living Memory).
- 2026-12-09: Proyecto /roots planificado — Monier-Williams como fuente de datos.
- 2026-12-10: /etymology construido — 12 raíces dhātu, mismo patrón scrollytelling que /words. Pendiente push.
- 2026-12-12: Audit de imágenes portrait→landscape completado. 66 iniciales → 32 restantes (todos con image_position: center top). ~34 reemplazadas.
- 2026-12-12: Artículo kavya.md creado (kāvya, rasa, alaṃkāra, dhvani, Kālidāsa). Img: manuscrito hoja de palma Abhijñānaśākuntalam Nepal s.XII (1280×372).
- 2026-12-12: 8 artículos de personas añadidos: adi-shankara, abhinavagupta, agastya, rupa-gosvami, yogananda, sankaradeva, tyagaraja, bhaktisiddhanta. Todos con foto landscape.


---

## Bloque 2026-12-14 — 6 artículos a partir de *Why Do We…?* (H. Shah)

El libro (Pushṭi-mārga, iVaishnav, ©) NO se usa como fuente: solo como lista de temas.
Cada artículo se documenta con fuentes independientes (arqueología, texto primario verbatim, registro lingüístico).

| id | tema | estado |
|----|------|--------|
| svastika | símbolo, etimología, Indo, viaje a Occidente | publicado (revisado: citas verbatim comprobadas en escaneos) |
| haveli-sangit | música dhrupad de templo, rāga por hora y estación | publicado (revisado: citas verbatim comprobadas en escaneos) |
| om | praṇava, Māṇḍūkya Upaniṣad | publicado (revisado: citas verbatim comprobadas en escaneos) |
| namaste | namaḥ te, añjali | publicado (revisado: citas verbatim comprobadas en escaneos) |
| panchanga | calendario lunisolar, tithi, ekādaśī | publicado (revisado: citas verbatim comprobadas en escaneos) |
| tulasi | Ocimum tenuiflorum, botánica y Āyurveda | publicado (revisado: citas verbatim comprobadas en escaneos) |

Revisión: citas comprobadas contra Griffith (Wikisource), Hume y Telang (archive.org), Burgess y Kuppanna Sastry (archive.org), Bhishagratna (wisdomlib). Quitado lo no verificable (fecha MW 1948, Wu Zetian, cita Jamison-Brereton de 2ª mano).

## Journey (14-dic-2026)

Antes: solo leía `connections`; 2/420 enlaces cruzaban secciones; 42 callejones; 65 artículos inalcanzables; salto de emergencia al tema más enlazado.
Ahora (`src/lib/topic-graph.ts`, `/journey-graph.json`, `public/js/journey.js`): todas las relaciones + retroenlaces; key_figures resueltos por nombre;
1440 enlaces, 722 entre secciones, 0 aislados, 0 callejones, 0 inalcanzables; salto de emergencia = tema más ligado a lo ya leído; caché por build.
Datos: 4 ids rotos + autoenlace + ids rotos en people/places (parampara, philosophy, vedic-astronomy…); 10 aislados conectados; Āyurveda; entradas a los 6 nuevos;
diálogos puenteados según `vedic_concept`. Tests: `node --test tests/*.test.js` (10/10). Verificado en Chrome headless (EN, ES, diálogo).

### Puentes de los diálogos revisados (14-dic-2026)
Tabla de los 36 diálogos: concepto védico → puentes; los 20 ids de destino existen y encajan. Añadidos 12 enlaces a artículos que ya nombran al filósofo en su texto:
leibniz → binary-numbers, kerala-school · pascal → chandas · schopenhauer → max-muller, concord-emerson · william-james → chicago-vivekananda, yoga-sutras ·
aristotle → logic, natyasastra · jung → consciousness · nietzsche, freud → frankfurt-schopenhauer. Descartados: menciones de pasada, falsos positivos (R. E. Hume, UC Berkeley).
Verificado: tests 10/10, build 442 páginas, grafo 176 nodos, 738 enlaces únicos (379 entre secciones), 0 aislados, 0 inalcanzables; los 12 presentes en ambos sentidos.
