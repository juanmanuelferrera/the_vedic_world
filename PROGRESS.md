# The Vedic World
*5,000 Years to Now*

Estado: Web `vedicworld.vedabase.cc` (`202` artículos EN+ES + `114` preguntas, orden por apellido con *A.C. Bhaktivedanta Swami* 1.º) desplegada en `829eb6e` (CI `50652506231`); en local corregida la tipografía de citas (sánscrito *cursiva* + traducción en redondo `9.5 pt`) en `scripts/build_book.py` (descargas EN `444 p.` / ES `456 p.`) y en el paquete Amazon KDP Inglés (`7" × 10"`, **`400 p.`** exactas + cubierta `22,88 mm` + Kindle eBook `19,15 MB`) en `~/Desktop/` (`0` violaciones `bbox`, `0` missing chars, `0` overfulls > 15 pt, `0` Type 3).
Siguiente: Confirmar `git push` para llevar el arreglo de citas en PDF/EPUB a producción; subir a Amazon KDP los 4 archivos de `~/Desktop/` (`vedic-world-kdp-interior-7x10.pdf` `400 p.`, `vedic-world-kdp-cover-7x10-400p.pdf`, `vedic-world-kdp-ebook.epub`, `vedic-world-kdp-cover.jpg`); bloque opcional: edición Amazon KDP en español (`7" × 10"`).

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

## Lista para producción (plan, 14-dic-2026)

Encargo: dejar la web lista para añadir artículos sin trabajo manual, con PDF y EPUB rehechos por el workflow,
y auditar móvil, rendimiento, accesibilidad, sitemap, SEO, navegadores y artículos.

Hallazgos de partida:
- No hay 404: toda URL inexistente devuelve 200 con la portada (soft 404).
- El botón ES lleva a rutas /es/… inexistentes en diálogos, filosofía, about, words, map, sonic, story, etymology (157 enlaces).
- Enlace roto `samkhya-cosmology` en `src/pages/philosophy/[id].astro:20`.
- About: «150+ articles» y «17 cities» escritos a mano.
- No hay sitemap.
- Libro: `scripts/build_book.py` solo corre en local (Mac). En CI faltan TeX Live, pandoc 3, rsvg y poppler,
  y la fuente Devanagari MT (de macOS, sin licencia para redistribuir). Además, PDF y EPUB (18,8 y 17,2 MB)
  se suben a git en cada reconstrucción (.git ya pesa 346 MB). Cloudflare Pages limita cada archivo a 25 MiB.
- `public/downloads/vedic-world.md` lleva sin actualizarse desde el 11-dic y nada lo enlaza.

Bloques:
- A. Arreglos: 404, botón ES, enlace roto, cifras de About calculadas, sitemap.
- B. Libro en CI: fuentes en el repo, job que reconstruye PDF y EPUB (caché por hash del contenido), aviso si un archivo pasa de 24 MB.
- C. Auditoría técnica: Lighthouse móvil y escritorio (rendimiento, accesibilidad, SEO), metaetiquetas, Chrome, Firefox y WebKit.
- D. Revisión de artículos: comprobaciones automáticas + revisión editorial por lotes (solo informe, sin tocar texto).
- E. Guía «cómo añadir un artículo» (en README).
- F. Arreglar lo que salga en C y D, tras aprobación.

Decisiones (14-dic): Noto Serif Devanagari en local y en CI · PDF/EPUB fuera de git, generados en CI con caché por hash ·
revisión de artículos con citas verbatim (varias sesiones) · A y B en esta sesión; C–F en sesiones nuevas.
Prioridad del usuario: que el libro se rehaga solo al insertar artículos nuevos.

### Bloque A ✅ (14-dic)
- `scripts/check-site.mjs` (`npm run check:site`), paso del workflow tras el build: falla con enlaces internos rotos, sin 404 o sin sitemap.
  Sobre el build anterior: 160 problemas (158 enlaces, 404, sitemap). Ahora: OK, 664 archivos.
- 404.astro · botón ES solo donde hay versión española (/, explore, discipline, person, place) · `samkhya-cosmology` quitado.
- Puntos del mapa en `src/data/map-points.ts`; About y Story cuentan solos (29 puntos, no 17) · artículos: `src/lib/counts.ts` (176).
- Sitemap (@astrojs/sitemap, 441 URLs, sin thank-you ni 404) + robots.txt.
- Workflow: `npm test` antes del build. Tests 10/10.
- Pendiente para C: `astro check` da 48 errores ya existentes (38 en scripts de map.astro, 6 en Base), los mismos antes y después.
- Pendiente para D: Story dice «a door to 100 more etymologies»; /etymology tiene 15 raíces.

### Bloque B (14-dic) — hecho en local, falta probarlo en CI
- Fuentes en `assets/fonts/` (EB Garamond de TeX Live + Noto Serif Devanagari, ambas OFL, licencias incluidas).
- `build_book.py`: fuentes del repo; sale con error si fallan xelatex o pandoc, o si un archivo pasa de 24 MiB;
  `--install` escribe `public/downloads/book.json` (páginas, tamaños, entradas). Local: 1 min 19 s, 176 entradas, 358 pp.
- PDF y EPUB fuera de git (.gitignore); los genera el workflow, con caché por hash de contenido, imágenes, script, assets y fuentes.
- thank-you lee tamaños y páginas de book.json («19 MB · 358 illustrated pages»).
- check-site exige PDF, EPUB y book.json (probado: falla sin book.json).
- Ramas `ci/*`: todo el workflow sin deploy y con el libro como artefacto descargable.
- Aviso: los 10 diagramas SVG piden Georgia/sans-serif; en Ubuntu salen en DejaVu. Comparar en el PDF de CI.
- `public/downloads/vedic-world.md` (11-dic) sigue en git, desactualizado y sin enlaces: decidir si se borra.
- ✅ Probado en CI (rama ci/book, run 49264058735): toolchain 57 s, libro 45 s, 176 entradas, 358 pp, check OK, deploy omitido.
  PDF de CI frente al local: solo 8 páginas difieren (los diagramas, en DejaVu); el devanāgarī sale bien en Noto.
- Pendiente para F (ya existía): en «Sources» del libro, las URL largas se salen del margen derecho (p. ej. p. 123, Svastika).
- ✅ En vivo (run 49266695425, 14-dic): 404 real, sitemap, robots, PDF 18,5 MB y EPUB 17,2 MB servidos desde el build de CI,
  thank-you «18 MB · 358 illustrated pages», About 29 puntos / 176 artículos, botón ES oculto en diálogos. Comprobado con caché anulada.

### Bloque C (14-dic) ✅ en vivo
Medición sobre el sitio en vivo antes de arreglar:
- Lighthouse, 9 páginas: escritorio perf 99–100, SEO 100, accesibilidad 91–96. Móvil: perf 71–100 (Kant 71, LCP 5,6 s; Yoga 81).
  Buenas prácticas 77 en todas, por el script antibots de Cloudflare (`/cdn-cgi/challenge-platform`): se quita en el panel de
  Cloudflare (Bot Fight Mode / JS detections), no en el código.
- Navegadores (Playwright: Chromium, Firefox, WebKit; móvil 390 px y escritorio; 16 páginas = 96 cargas): 0 errores JS,
  0 peticiones fallidas, 0 desbordes horizontales. Solo fallaban los h1.
Arreglos:
- Contraste: --muted #7a7060 → #8b7f6d (4,99:1); la pista de scroll de Story/Words ya no parpadea a 60 % de opacidad.
- h1: el «# Nombre — …» del cuerpo se quita en la web (`src/components/ArticleBody.astro`; el libro lo sigue usando);
  h1 oculto para lectores de pantalla en Explore y Map; el h1 del modo Journey pasa a h2. Ahora: 1 h1 por página.
- Imagen principal en móvil: el texto ya no tapa el pie de foto (grid en vez de capa absoluta).
- Panel del mapa: `inert` mientras está cerrado (aria-hidden-focus); probado en los 3 motores.
- SEO: canonical en todas, hreflang EN/ES en los pares, og:image por defecto (`public/images/og-default.jpg`, rueda de Konark),
  og:image también en las páginas ES, twitter:card grande, JSON-LD (Article / WebSite) en 317 páginas.
- /es/: la página meta-refresh se sustituye por 301 en `_redirects`.
- Imágenes: `scripts/optimize-images.mjs` en el workflow (después del libro): 60,4 → 30,2 MB, kant.jpg 665 → 103 KB; sin pérdida visible.
- fetchpriority=high en la imagen principal. Test nuevo: cada punto del mapa tiene artículo (12 tests).
- `astro check`: 48 errores, los mismos que antes.
Pendiente (no hecho):
- Google Fonts bloquea el render (autoalojar las fuentes mejoraría el LCP móvil).
- 39 descripciones de más de 160 caracteres (Google las corta).
- Las páginas ES de artículos no muestran la imagen principal.
- Para D: el pie de foto de Yoga habla del sello de Paśupati y la foto es de gente haciendo yoga hoy; revisar pies de foto en todos.
- ✅ En vivo (run 49276816039, 14-dic). Comprobado con caché anulada: /es/ da 301 a /es/explore/; Yoga con canonical,
  hreflang en/es/x-default, og:image, JSON-LD y 1 h1; kant.jpg servido a 103 KB con fetchpriority=high; og-default.jpg 200;
  vedic-world.md 404; --muted #8b7f6d.
- Lighthouse en vivo después de C, las mismas 9 páginas (antes → después):
  accesibilidad 91–96 → 100 en todas menos Explore (96, igual que antes) y /es/ (66 → 96); SEO 100 en todas (/es/ móvil 58 → 100);
  Kant móvil 71 → 94 (LCP 5,6 → 1,9 s); buenas prácticas 77 → 78–79 (el resto es el script de Cloudflare).
  Yoga móvil dio 75 en la tanda, pero en 3 pasadas más da 92 (TBT 260 ms, LCP 2,4 s): era ruido de la medición.
- Pendiente para F: Explore tiene 6 fallos de contraste (color-contrast).

### Bloque D (14-dic) — parte 1: comprobación automática de citas
- Script `check_quotes.py`: cada cita en bloque (`>`) de los 176 artículos se compara con `~/git_projects/vedabase-original`
  (BG, SB, CC, Kṛṣṇa Book; caché JSONL de 20 401 archivos, porque el disco tarda 10 min en leerlos). Normaliza diacríticos
  (ṃ→ṁ), puntuación y Markdown; trocea cada cita por líneas, cursivas, « / » y elipsis.
- 206 citas: OK 77 · PARTIAL 14 · NOT_FOUND 14 · NO_FILE 2 · EXTERNAL 31 · fuera del corpus 12 · sin atribución 56
  (24 de ellas localizadas en el corpus).
- Hallazgos graves: logic.md:67 y panini.md:39 citan como CC Ādi 16.31–32 un texto que no está en ningún libro del corpus;
  SB 10.50.50 (vastu-city-planning) y SB 11.3.21 (education) no existen en la primera edición; referencias cambiadas:
  consciousness.md:51 (BG 2.20 → es 2.23), karma.md:48 (BG 4.17 → es 4.16). Los diálogos traducen el sánscrito con paráfrasis
  propias (aristotle, jung, plato, socrates, sartre…), no con la traducción de la primera edición.
- Prabhupāda aparece por nombre en 7 artículos, siempre como figura histórica (permitido). Ningún «PIE».
- Pies de foto: 138 de 176 artículos sin `image_caption` (diálogos 36/36, disciplinas 53/70, personas 17/30, lugares 32/40).
- Informe y script en el scratchpad de la sesión (se pierde al reiniciar): pendiente de decidir si van al repo.
- Límite: la Īśopaniṣad y las demás Upaniṣads no están en el caché; «OK» de una cita sin atribución solo dice que el texto existe en el corpus.

### Bloque D (15-dic) — parte 2: auditoría manual de citas y pies de foto ✅ (solo informe)
- Reconstruido `check_quotes.py` (incluyendo `isopanisad` y `git grep` sobre `~/git_projects/vedabase-original`) y verificadas manualmente las citas señaladas y pies de foto; informe en artefacto de sesión (`block_d_audit_report.md`).
- **Citas:** 81 OK exactas (incluidas 2 en Īśopaniṣad) + 3 en ficheros agrupados de SB (`1.16.26–30`, `7.14.30-33`, `1.14.28–29`).
- **Errores graves nuevos además de `CC Ādi 16.31–32` (`logic.md:67`, `panini.md:39`) y `BG 2.20`/`4.17`:**
  - `mahabharata.md:43` atribuye a `SB 1.9.5` una frase inexistente en el corpus.
  - `panini.md:42` atribuye a `SB 3.12.47` una frase sobre Brahmā que no corresponde a ese verso.
  - `vastu-city-planning.md:119` mezcla `SB 1.11.12` y `SB 1.11.14` bajo una sola cita `SB 1.11.12`; `vastu-city-planning.md:122` (`SB 10.50.50` → Kṛṣṇa Book cap. 68), `education.md:165` (`SB 11.3.21`), `nyc-prabhupada.md:64` (`SB 12.3.52`) y `pascal.md:27-29` (`SB 11.19.17`, solo sánscrito con errata `anpāyinī`) quedan fuera de la 1.ª edición de Prabhupāda.
  - `sanskrit-etymology.md:28,76,86-97` mantiene `Proto-Germanic`, raíces `*trei-` con asterisco y atribuye el verso *ātmārāma* a `CC Ādi 16.31-32` (es Madhya 24).
  - En los 36 diálogos (`39` citas): paráfrasis propias (`bergson`, `plotinus`, `socrates`, `william-james`, `jung`, `mill`, `freud`, `hegel:27` sin cita) y diferencias respecto a 1972 (`aristotle`, `augustine`, `dewey`, `duns-scotus`, `hegel:39`, `machiavelli`, `plato`, `sartre`, `schopenhauer`).
- **Pies de foto (`image_caption`):** los 176 archivos de imagen existen; 138 sin pie (`53/70` disciplinas, `32/40` lugares, `17/30` personas, `36/36` diálogos) y **8 desajustes visuales entre los 38 existentes**: `yoga.md` (sello Paśupati vs práctica al aire libre), `kerala-school.md` (gráfico de linaje vs templo), `pancatantra.md` (manuscrito vs relieve en piedra), `tyagaraja.md` (auditorio vs retrato), `abhinavagupta.md` (relieve Śiva-Pārvatī vs pintura), `adi-shankara.md` (monasterio Śṛṅgerī vs pintura con discípulos), `vivekananda.md` (monumento Chicago vs retrato 1893) y `william-jones.md` (no indica que la foto es su obelisco funerario en Calcuta).
- **Descripciones (`tagline`) > 160 car.:** 16 artículos (`32` páginas EN/ES) + `story.astro` (`175` car.) = 33 páginas.

### Bloque E (15-dic) — Guía «cómo añadir un artículo» y actualización de `README.md` ✅
- Guardados `scripts/check_quotes.py` y `plan/block-d-audit.md` en el repo.
- Actualizado `README.md` con cifras reales (`70` disciplinas, `40` lugares, `30` personas, `36` diálogos, `114` preguntas de filosofía, `29` puntos de mapa, Astro 7) y añadida la sección **Adding an Article** (esquema `src/content.config.ts`, límite de `tagline`, imagen original + `image_caption`, verificación verbatim contra `vedabase-original`, `src/data/map-points.ts`, `npm test` / `check:site` y reconstrucción automática del libro en CI).

### Bloque F (15-dic) — Arreglos técnicos y editoriales de C y D ✅
- **Accesibilidad y contraste:** `.chip-count`, `.topic-card.is-read`, `.constel-hint-overlay` y `.jr-sub` en `src/pages/explore/index.astro` ajustados (sin `opacity: 0.6` ni transparencias bajas); `.about-legal` en `src/pages/about.astro` pasa a `var(--muted)`.
- **Plantillas y SEO:**
  - `src/pages/discipline/[id].astro`: `world_first` movido fuera del condicional sin imagen para que se muestre en las 70 disciplinas.
  - `src/pages/es/{discipline,person,place}/[id].astro`: añadida la imagen principal con superposición y `<figcaption>` igual que en EN.
  - Fuentes autoalojadas (`EB Garamond` e `Inter` latin + latin-ext en `public/fonts/*.woff2`, `@font-face` en `public/styles/global.css`), quitando la petición bloqueante a Google Fonts de `src/layouts/Base.astro`.
  - `astro.config.mjs` excluye `/sonic/` del sitemap; `Base.astro`, `404.astro` y `thank-you.astro` añaden `<meta name="robots" content="noindex">`.
  - Acortados a `<= 160` caracteres los 16 `tagline` largos y la descripción de `src/pages/story.astro`, más ajuste de texto en `story.astro` (`15 Sanskrit roots`) y `words.astro` (`Eleven words`, quitada referencia a `OM`).
- **Libro (`scripts/build_book.py`):** añadido `+autolink_bare_uris` en `pandoc_latex()` para que las URLs de «Sources» se envuelvan con `\url{...}` y `xurl`. Reconstruido en local (`176` entradas, `358 pp.`, `18,8 MB` PDF / `17,2 MB` EPUB) sin desbordes de URLs en «Sources».
- **Citas y pies de foto (Bloque D):**
  - Corregidas citas rotas o intercambiadas en `logic.md` (`BG 10.32`), `panini.md` (`CC Ādi 16.32` + `SB 3.12.47`), `mahabharata.md` (`SB 1.4.25`), `consciousness.md` (`BG 2.23`), `karma.md` (`BG 4.16`), `vastu-city-planning.md` (`SB 1.11.12` + `1.11.14` + `Kṛṣṇa Book 68`), `vaisesika.md`, `nalanda.md`, `caitanya.md`, `education.md` (`BG 4.34`), `bhagavad-gita.md`, `moksha.md` y 18 diálogos alineados a 1972 (incluyendo `hegel.md` `SB 3.26.17` y errata `anapāyinī` en `pascal.md`).
  - `sanskrit-etymology.md`: eliminado `Proto-Germanic` y raíces `*trei-` con asterisco; corregida la referencia a `CC Madhya 6.195` / `Madhya 24`.
  - Corregidos los **8 pies de foto desajustados** (`yoga.md`, `kerala-school.md`, `pancatantra.md`, `tyagaraja.md`, `abhinavagupta.md`, `adi-shankara.md`, `vivekananda.md`, `william-jones.md`).
- **Verificación local:** `npm test` (12/12), `npm run build` (442 páginas) y `npm run check:site` (672 archivos, OK).
- **En vivo tras deploy `49551776587` (15-dic):** comprobado con `Cache-Control: no-cache` (`/fonts/*.woff2` 200, sin `fonts.googleapis.com`, `.world-first` en EN, hero + `<figcaption>` en `/es/`, `/sonic/` fuera del sitemap, `noindex` en `/thank-you/`, `book.json` 176 entradas / 358 pp.).
- **Lighthouse en vivo tras F (5 páginas × móvil y escritorio):**
  - `/` móvil `86` (`LCP 1.0 s`), escritorio `99` (`LCP 0.3 s`); `/explore/` móvil `87` (`LCP 1.3 s`), escritorio `99` (`LCP 0.4 s`); `/dialogue/kant/` móvil `93` (`LCP 1.5 s`), escritorio `100` (`LCP 0.4 s`); `/discipline/yoga/` móvil `93` (`LCP 1.9 s`), escritorio `100` (`LCP 0.5 s`); `/es/discipline/yoga/` móvil `94` (`LCP 1.9 s`), escritorio `100` (`LCP 0.5 s`).
  - **Accesibilidad 100** en todas (Explore sube de `96 → 100` con 0 fallos), **SEO 100** en todas, **Best Practices 77** (script `/cdn-cgi/challenge-platform` de Cloudflare).

### Bloque G (15-dic) — Atribución completa de las 176 imágenes ✅
- **Cobertura (`src/content/{disciplines,places,people,dialogues}/*.md`):** 176/176 artículos tienen `image_caption` (`missing_captions_total: 0` en `scripts/check_quotes.py`).
- **Verificación de origen:** 172 imágenes verificadas contra la API de Wikimedia Commons + 4 pre-acreditadas completas (`citra-kavya`, `namaste`, `svastika`, `tulasi`) = **176/176** con autor/colección y licencia verificados.
  - **Sustitución de las 5 sin fuente + `concord-emerson`:** reemplazadas por archivos verificados de Wikimedia Commons: `belur-halebidu.jpg` (`Chennakeshava_Temple_2025_-_2.jpg`, Vishal S, CC BY-SA 4.0), `ellora.jpg` (`Ellora_cave_Maharashtra_14.jpg`, Torchtelangana, CC BY-SA 4.0), `kishkindha.jpg` (`Complex_of_Virupaksha_Temple,_Hampi_(04).jpg`, iMahesh, CC BY-SA 4.0), `purandara-dasa.jpg` (`Hampi_-_Purandara_Dasa_Mantapa.jpg`, Ingo Mehling, CC BY-SA 4.0), `samuel-alexander.jpg` (`SamuelAlexander.gif`, dominio público) y `concord-emerson.jpg` (`Ralph_Waldo_Emerson_House_(Concord,_MA).JPG`, Daderot, CC BY-SA 3.0).
  - **Correcciones sobre pies existentes:** corregidos desajustes reales detectados en inspección visual/metadatos (`kavya.md` es *Raghuvaṃśa*, no *Abhijñānaśākuntalam*; `sankaradeva.md` es Kalākṣetra de Guwahati, no Cooch Behar; `oppenheimer.md` NARA 558579 en vez de AIP; `ramanujan.md` Trinity College Cambridge CC BY 4.0).
- **Web y Libro:** añadido `<figcaption>` en `src/pages/dialogue/[id].astro` para mostrar las atribuciones en los 36 diálogos; actualizado el colofón de `scripts/build_book.py` (*"as credited beneath each image"*).
- **Verificación tras últimos cambios:** `check_quotes.py` (`missing_captions_total: 0`, `existing_captions_total: 176`), `npm test` (`12/12`), `build_book.py --install` (`176` entradas, `362 pp.`, `18,8 MB` PDF / `17,2 MB` EPUB), `npm run build` (`442` páginas) y `npm run check:site` (`672` archivos, OK).

### Bloque ES-1 (16-dic) — Arquitectura `/es/`, páginas núcleo, flujo de donativo y libro bilingüe ✅
- **Cloudflare Bot (resuelto con `cf` CLI):** aunque *Bot fight mode* figuraba apagado en Dashboard, `cf bot-management get -z vedabase.cc` mostraba `"enable_js": true` activo en segundo plano. Desactivado con `cf bot-management update -z vedabase.cc --body '{"fight_mode":false,"enable_js":false}'`; verificado en vivo con `curl -sL -H 'Cache-Control: no-cache'` en `vedicworld.vedabase.cc` y `vedabase.cc` (`NONE` / sin `challenge-platform/scripts/jsd/main.js`).
- **Arquitectura de contenidos e i18n:**
  - `src/content.config.ts`, `src/content/es/{places,disciplines,people,dialogues}/`: colecciones espejo `*_es`.
  - `src/lib/es-content.ts` y `src/lib/i18n.ts`: `getEsMap()`, `mergeEsData()`, `ES_LABELS` y claves completas de interfaz.
  - `src/layouts/Base.astro`: navegación `/es/`, barra de recorrido (`vwJourney`), `HAS_ES` ampliado a todas las rutas, `vw_lang` para conservar el idioma tras Stripe y `#gm-buy` con `?locale=es` en `/es/`.
  - `public/_redirects`: retiradas las redirecciones de `/es/` a `/es/explore/` al existir ya portada en español.
- **Páginas núcleo en `/es/`:**
  - `src/pages/es/index.astro`, `src/pages/es/search-index.json.ts`, `src/pages/es/explore/index.astro`, `src/pages/es/map.astro` + `src/data/map-points-es.ts` (`29` puntos), `src/pages/es/words.astro`, `src/pages/es/story.astro`, `src/pages/es/etymology.astro`, `src/pages/es/about.astro`, `src/pages/es/sonic.astro`.
  - Plantillas de artículos y filosofía: actualizadas `es/{discipline,place,person}/[id].astro` (colecciones `*_es`, `#vw-meta`, `vw_read`) y creadas `es/dialogue/[id].astro` (con `<figcaption>`), `es/philosophy/index.astro` y `es/philosophy/[id].astro`.
- **Descargas y libro EN + ES:**
  - `scripts/build_book.py`: soporte `--lang en|es|all` con superposición automática de `src/content/es/`, portada/colofón/contraportada/secciones/EPUB en español y salida `vedic-world-es.pdf` + `vedic-world-es.epub` + `book-es.json` (CI `.github/workflows/deploy.yml` actualizado a `--lang all --install` y `scripts/check-site.mjs` validando las 6 salidas).
  - `src/pages/thank-you.astro` y `src/pages/es/thank-you.astro`: redirección automática según `vw_lang` (respetando `?lang=en` / selector de idioma) y descarga directa de ambas ediciones (ES + EN en PDF y ePub).
- **Verificación:** `build_book.py --lang all --install` (`en`: `362 pp.`, `18,8 MB` PDF / `17,2 MB` EPUB; `es`: `362 pp.`, `18,8 MB` PDF / `17,2 MB` EPUB), `npm test` (`12/12`), `npm run build` (`601` páginas) y `npm run check:site` (`850` archivos, `0` enlaces rotos).
- **Pendiente de traducción (ES-3..ES-5):** 40 `places` + 30 `people` (`ES-3`), 36 `dialogues` (`ES-4`), y `philosophy-questions.json` + `philosophy-perspectives.json` (`ES-5`).
- **Nota operativa para ES-3..ES-5:** cada archivo en `src/content/es/<col>/<slug>.md` debe usar exactamente el nombre de archivo (`<slug>.md`) del canónico en inglés y traducir solo los campos de texto definidos en `esBase` (`name`, `transliteration` si contiene inglés, `tagline`, `era`/`dates`, `also_known_as`, `world_first`, `tradition`, `central_question`, `vedic_concept`, `works`, `image_caption`, `audio_credit`) más el cuerpo completo (enlaces internos con prefijo `/es/`, citas de BG/SB/CC literales de `traducciones_vedabase/espanol/`, `<summary>Profundiza...</summary>`, `a. e. c.` / `d. e. c.`, tono BBC/NatGeo y cero menciones a `PIE`). El libro ES local se recompila con `/usr/bin/python3 scripts/build_book.py --lang es --install`.

### Bloque ES-2 (16-dic) — Traducción de las 70 disciplinas (`src/content/es/disciplines/`) ✅
- **Cobertura:** `70/70` artículos traducidos al español (`agama-architecture.md` .. `yoga.md`) con esquema limpio `disciplines_es` (`mergeEsData()` hereda campos estructurales del inglés).
- **Citas textuales y diagramas:** todas las citas de *Bhagavad-gītā*, *Śrīmad-Bhāgavatam*, *Caitanya-caritāmṛta*, *Śrī Īśopaniṣad* y *Kṛṣṇa Book* verificadas literalmente contra `~/git_projects/traducciones_vedabase/espanol/` y `vedabase` MCP; traducidos los 9 diagramas `<svg>` integrados (`haveli-sangit`, `namaste`, `om`, `panchanga`, `sanskrit-pronunciation`, `sushruta-surgery`, `svastika`, `vastu-city-planning`, `vedic-engineering`) y sus `<figcaption>`, más prefijo `/es/` en todos los enlaces internos.
- **Verificación local:** validación automática 70/70 (paridad, YAML, enlaces `/es/`, SVG/tags, cero `PIE` y cero encabezados sin traducir); `/usr/bin/python3 scripts/build_book.py --lang es --install` (`entries: 176`, `translated: 70`, `pages: 372`, `18,89 MB` PDF / `17,31 MB` EPUB); `npm test` (`12/12`); `npm run build` (`601` páginas); `npm run check:site` (`850` archivos, `0` enlaces rotos); comprobados `dist/es/discipline/yoga/index.html`, `dist/es/explore/index.html`, `dist/es/search-index.json`, `public/downloads/book-es.json` y `dist/es/thank-you/index.html` (`70 de 176`).

### Bloque ES-3 (16-dic) — Traducción de los 40 lugares y 30 personas (`src/content/es/places/` y `src/content/es/people/`) ✅
- **Cobertura:** `40/40` lugares (`angkor-wat.md` .. `varanasi.md`) y `30/30` personas (`abhinavagupta.md` .. `yogananda.md`) traducidos al español (`140/176` entradas totales del sitio y libro en español).
- **Citas textuales y metadatos:** citas de `BG`, `SB`, `CC` y *Kṛṣṇa Book* (`hastinapura`, `kurukshetra`, `ayodhya`, `badrikashrama`, `dwaraka`, `mathura`, `naimisharanya`, `nalanda`, `nyc-prabhupada`, `ramesvaram`, `sarasvati`, `taxila`, `varanasi`, `caitanya`, `caraka`, `oppenheimer`, `panini`, `sushruta`) verificadas literalmente contra `~/git_projects/traducciones_vedabase/espanol/` y `vedabase` MCP; traducidos `also_known_as`, `works`, `<figcaption>`, `<figure>` de audio (`nyc-prabhupada`, `purandara-dasa`) y el diagrama `<svg>` de `caitanya.md`.
- **Verificación local:** validación automática `70/70` (`validate_es3.py` OK); `/usr/bin/python3 scripts/build_book.py --lang es --install` (`entries: 176`, `translated: 140`, `pages: 374`, `18,91 MB` PDF / `17,32 MB` EPUB); `npm test` (`12/12`); `npm run build` (`601` páginas); `npm run check:site` (`850` archivos, `0` enlaces rotos); comprobados `dist/es/place/ayodhya/index.html`, `dist/es/person/caitanya/index.html`, `dist/es/search-index.json`, `public/downloads/book-es.json` y `dist/es/thank-you/index.html` (`140 de 176`).

### Bloque ES-4 (16-dic) — Traducción de los 36 diálogos (`src/content/es/dialogues/`) ✅
- **Cobertura:** `36/36` diálogos traducidos (`aristotle.md` .. `william-james.md`), completando el **100 % (`176/176`)** de los artículos del sitio y del libro en español sin advertencias de colecciones vacías en `astro build`.
- **Citas textuales y metadatos:** traducidos todos los campos `dialogues_es` (`name`, `dates`, `tradition`, `central_question`, `vedic_concept`, `tagline`, `image_caption`) y verificadas literalmente todas las citas de `BG`, `SB` y *Śrī Īśopaniṣad* Invocación (`iso_es.jsonl`) contra `~/git_projects/traducciones_vedabase/espanol/` (incluida la precisión de referencia `SB 5.5.4` en `thomas-hobbes.md`).
- **Verificación local:** validación automática `36/36` (`validate_es4.py` OK); `/usr/bin/python3 scripts/build_book.py --lang es --install` (`entries: 176`, `translated: 176`, `pages: 378`, `18,93 MB` PDF / `17,33 MB` EPUB); `npm test` (`12/12`); `npm run build` (`601` páginas, `0` warnings); `npm run check:site` (`850` archivos, `0` enlaces rotos); comprobados `dist/es/dialogue/kant/index.html`, `dist/es/dialogue/hegel/index.html`, `public/downloads/book-es.json` y `dist/es/thank-you/index.html` (ya sin aviso de traducción parcial).

### Bloque ES-5 (16-dic) — Traducción de Filosofía (`114` preguntas + `114` perspectivas) ✅
- **Datos en español:** generados [src/data/philosophy-questions-es.json](src/data/philosophy-questions-es.json) (`114/114` preguntas y respuestas con `plain` regenerado y citas integradas) y [src/data/philosophy-perspectives-es.json](src/data/philosophy-perspectives-es.json) (`114/114` entradas de contraste *Advaita* / *Viśiṣṭādvaita* / *Dvaita*), verificando paridad 100 % de `id`, `section`, claves y multiconjunto exacto de `<a href="...">`.
- **Plantillas:** actualizadas [src/pages/es/philosophy/index.astro](src/pages/es/philosophy/index.astro) y [src/pages/es/philosophy/[id].astro](src/pages/es/philosophy/[id].astro) para importar los JSON en español y retirada la nota provisional de textos en inglés.
- **Verificación local:** `npm test` (`12/12`), `npm run build` (`601` páginas, `0` warnings), `npm run check:site` (`850` archivos, `0` enlaces rotos) y comprobación directa sobre `dist/es/philosophy/index.html` y `dist/es/philosophy/what-exists/index.html`.
- **Despliegue en vivo (`4983260...`, `4m30s`, `success`):** comprobada `https://vedicworld.vedabase.cc/es/philosophy/what-is-the-nature-of-possibility-and-necessity/` con `Cache-Control: no-cache` ya servida en español.

### Bloque T-1 (16-dic) — Línea de tiempo unificada (`/timeline` y `/es/timeline`) ✅
- **Datos cronológicos (`src/data/timeline-dates.ts`):** mapeo tipado `[start, end, ongoing]` de los `176/176` artículos no-borrador (`70` disciplinas, `40` lugares, `30` personas, `36` diálogos; `59` tradiciones/lugares vigentes hasta hoy), agrupados en 5 franjas históricas con referencias paralelas de historia universal.
- **Componente y rutas:** `src/components/TimelineView.astro`, `src/pages/timeline.astro` y `src/pages/es/timeline.astro` con pestañas (`Todos`, `Disciplinas`, `Lugares`, `Personas`, `Diálogos`), filtro `Vigentes hasta hoy (59)`, saltos por franja, barras de duración y persistencia `?tab=`/`?ongoing=1`.
- **Navegación y ajustes:** añadida a la cabecera global en `src/layouts/Base.astro` + `src/lib/i18n.ts` (incluyendo `HAS_ES` para `hreflang`), enlaces en portada (`/`, `/es/`) y en `Explorar` (`/explore`, `/es/explore`), ajuste responsive de cabecera en `public/styles/global.css`, y corregido `src/pages/es/explore/index.astro` para importar `philosophy-questions-es.json`.
- **Verificación (`4fd3335` + CI `49836979557`):** `npm test` (`14/14` pass), `npm run build` (`603` páginas), `npm run check:site` (`854` archivos, `0` enlaces rotos) y verificación en vivo con `Cache-Control: no-cache` en `/timeline/`, `/es/timeline/`, `/es/explore/` y `/downloads/book-es.json` (`176/176`, `378` pp.).

### Bloque T-1 v2 (16-dic) — Línea de tiempo horizontal interactiva y fix `/explore` ✅
- **Lienzo horizontal (`src/components/TimelineView.astro`):** eje horizontal continuo (`3200 a. e. c. – hoy`, marca `← -7000` para `krsi-sastra`) con carriles dinámicos empaquetados sin solapamiento de barras ni títulos, zoom `1×` / `2×` / `4×`, franjas históricas de fondo, filtrado sincronizado con pestañas (*Todos*, *Disciplinas*, *Lugares*, *Personas*, *Diálogos*) y *Vigentes hasta hoy (59)*, más inspector al pulsar cualquier barra.
- **Fix `/explore` y `/es/explore` (`src/pages/explore/index.astro`, `src/pages/es/explore/index.astro`):** separado el enlace a Timeline/Cronología de `.mode-btn` a `.mode-link` (evitando guardar `vw_explore_mode = 'undefined'` al pulsarlo) y añadida validación defensiva que restaura `browse` si había `'undefined'` guardado en `localStorage`.
- **Verificación (`97d3608` + CI `49846859536`):** `npm test` (`14/14` pass), `npm run build` (`603` páginas), `npm run check:site` (`854` archivos, `0` enlaces rotos) y comprobación en vivo en `/explore/`, `/es/explore/`, `/timeline/` y `/es/timeline/`.
- **Descargas limpias por idioma (`src/pages/thank-you.astro`, `src/pages/es/thank-you.astro`):** cada página muestra únicamente sus 2 botones (PDF + ePub del idioma correspondiente) y un único enlace discreto al otro idioma (`/es/thank-you` / `/thank-you?lang=en`), conservando la redirección automática de `vw_lang` desde Stripe y actualizando `vw_lang = 'en'` con `?lang=en`. Comprobado en `dist/{thank-you,es/thank-you}/index.html`.

---

## Plan de pulido y publicación (auditoría 16-dic)

1. **Bloque P-1 — Filosofía EN + ES ✅ (16-dic, desplegado `6d008b3` vía CI `49864955728`):**
   - Sustituidas en las `60` preguntas afectadas de `src/data/philosophy-questions.json` y `src/data/philosophy-questions-es.json` las referencias personales a Prabhupāda y fechas de conferencias 1967–1977 por atribución sobria a la tradición Gauḍīya Vaiṣṇava, preservando el 100 % de los `257` `<a href="...">` por idioma (`0` menciones visibles de Prabhupāda y `0` años 196x/197x en texto visible).
   - Emparejados los `2` IDs desconectados en `src/data/philosophy-perspectives.json` y `src/data/philosophy-perspectives-es.json` (`how-do-the-theistic-vedanta-schools-challenge-advaita` y `how-does-the-vedic-tradition-account-for-the-buddha`) — ahora `114/114` páginas EN y `114/114` ES renderizan los 3 paneles comparativos (`Advaita`, `Viśiṣṭādvaita`, `Dvaita`) — y corregido `>GB ` → `>BG ` (`9` en EN, `4` en ES; `0` restantes).
   - Verificación: `npm test` (`14/14`), `npm run build` (`603` páginas), `npm run check:site` (`854` archivos) + verificación en vivo con `Cache-Control: no-cache` en las rutas EN y ES.
2. **Bloque P-2 — Pulido técnico de los libros PDF/ePub (EN + ES) ✅ (16-dic, desplegado `32f3b7c` vía CI `49867196931`):**
   - Eliminado el nombre malayalam `വെള്ളെഴുത്ത്` (dejando `Vellezhuthu`) en `image_caption` de `src/content/disciplines/sulbasutras.md` y `src/content/es/disciplines/sulbasutras.md` → `0` `Missing character` en XeLaTeX (antes `12`).
   - Convertida la URL Devanāgarī de `svastika.md` (EN y ES) a enlace Markdown con URL percent-encoded → `0` `Overfull \hbox > 15pt` (antes `80.6 pt` EN / `83.3 pt` ES; máximo residual `10.3 pt` EN / `12.9 pt` ES).
   - Ajustado `add_lettrine()` en `scripts/build_book.py` para omitir la capitular en iniciales seguidas de punto (`J. Robert Oppenheimer`, `T. S. Eliot`) y palabras de ≤ 2 letras con diacrítico no-ASCII (`Oṁ`, pág. 104), conservando las capitulares normales (`El`, `La`, `In`, etc.), y unificado `siglo XIII e. c.` → `siglo XIII d. e. c.` en el colofón PDF y ePub en español.
   - Verificación: compilación local y en CI (`49867196931`) + verificación en vivo con `Cache-Control: no-cache` (`/downloads/book.json` 362 pp., `/downloads/book-es.json` 378 pp., `sulbasutras`, `svastika`).
3. **Bloque P-3 — Auditoría final web (Lighthouse + móvil) ✅ (16-dic, desplegado `ef2ecfc` vía CI `49883373619`):**
   - Auditoría inicial en producción (`/`, `/es/`, `/timeline/`, `/es/timeline/` móvil + escritorio): Best Practices recuperado de `77` → `96` tras desactivar Cloudflare Bot JS; detectados 3 avisos puntuales (`404 /favicon.ico`, contraste `3.27:1` en `.tl-count`, CLS `0.111–0.168` en `.tl-viewport` escritorio) más posible solape de cabecera en pantallas móviles estrechas (`≤640px`).
   - Arreglos aplicados: creados `public/favicon.svg` + `public/favicon.ico` (rueda de Koṇārk) y enlazados en `src/layouts/Base.astro`; subido contraste de `.tl-count` a `var(--body)` y fijada altura estable `clamp(360px, 65vh, 580px)` en `.tl-viewport` (`src/components/TimelineView.astro`); cabecera adaptable con `flex-wrap` por debajo de `640px` en `public/styles/global.css`.
   - Verificación: Lighthouse `100/100/100/100` en `/` y `/es/` (móvil + escritorio) y en `/timeline/` y `/es/timeline/` escritorio (`CLS=0.008`, `BP=100`, `A=100`), capturas móviles reales verificadas sin desborde horizontal, y comprobado en producción (`49883373619`, HTTP 200 en `/favicon.ico` y `/favicon.svg`).
4. **Bloque P-4 — Edición comercial del libro y nivelación editorial ✅ (16-dic, verificado localmente):**
   - **Prólogo / Introducción EN + ES:** redactados `assets/book/preface-en.md` (`792` palabras) y `assets/book/preface-es.md` (`883` palabras) e integrados en `scripts/build_book.py` tanto en PDF (págs. 8–9, antes de la Parte I, con entrada en el Índice) como en ePub.
   - **Tipografía y partición silábica en español:** añadido `\usepackage[spanish,es-noshorthands]{babel}` (y `texlive-lang-spanish` en `.github/workflows/deploy.yml`) más `\setlength{\emergencystretch}{2em}` global en `scripts/build_book.py` → `0` líneas de texto desbordadas (>1 pt) en las `386` páginas del PDF español y `0` overfulls >15 pt en las `376` páginas del PDF inglés (`0` `Missing character` en ambos).
   - **Nivelación de las 8 fichas emblemáticas (EN + ES, 16 archivos):** ampliadas de ~258–447 palabras a `895–1.036` palabras cada una (`sushruta`, `canakya`, `caraka`, `panini`, `yoga`, `chess`, `mathematics`, `mahabharata`), corrigiendo precisiones históricas (Pāṇini en Lahur/Swabi y no Lahore; etimología exacta de *checkmate*/*shāh*–*kṣatra*; rotación axial de Āryabhaṭa vs modelo cuasi-heliocéntrico de Nīlakaṇṭha Somayājī; escala consistente ~7× del *Mahābhārata*; citas verificadas literalmente contra `vedabase-original` / `traducciones_vedabase/espanol/` y *Arthaśāstra* de Shamasastry; sustituido «abatimiento» por español llano).
   - **Verificación local:** `scripts/build_book.py --lang {es,en} --install` (EN `376` págs. `18,90 MB` PDF / `17,27 MB` ePub; ES `386` págs. `18,97 MB` PDF / `17,35 MB` ePub), inspección visual de págs. 8–9 del PDF español, `npm test` (`14/14`), `npm run build` (`603` páginas) y `npm run check:site` (`856` archivos, `0` enlaces rotos).

### Bloque KDP-EN y Pulido Editorial Final (17-dic) ✅
- **Despliegues en vivo (`vedicworld.vedabase.cc`):**
  - Bloque P-4 desplegado (`a81b2fd`, CI `49887764040`).
  - Reemplazadas `14` fotos repetitivas de manuscritos sánscritos por fotografías curadas de Wikimedia Commons con pies EN+ES actualizados (`f0eadb0`, CI `50000556401`).
  - Corregido el pie de foto de *Infinity in Mathematics* (EN+ES) al triángulo fractal de Sierpiński (`408fafe`, CI `50012474182`) y aplanadas sobre blanco puro las `6` imágenes con canal alfa (`infinity-mathematics.jpg`, `citra-kavya.png`, `cosmology.jpg`, `plotinus.jpg`, `raga-system.jpg`, `yogananda.jpg` — `e78de5b`, CI `50066441140`).
  - Actualizado `scripts/build_book.py` (`e3f13f1`, CI `50149162591`, `14/14` tests): separación `352/352` (`176 EN` + `176 ES`) de pies editoriales limpios + sección final **Illustration Credits** / **Créditos de las ilustraciones** (PDF y ePub), números de Parte del índice en gris cálido serifa, *About the Author* limpio en página derecha y composición sobre blanco en `prep_image()`. Verificado en producción con caché invalidada: `vedic-world.pdf` (`380 p.`), `vedic-world-es.pdf` (`390 p.`), `vedic-world.epub` y `vedic-world-es.epub`.
- **Paquete definitivo Amazon KDP Inglés en `~/Desktop/` (fuentes en gitignored `build/book/kdp-en/`):**
  - `vedic-world-kdp-interior-7x10.pdf`: `342 p.` exactas (número par), `7,125" × 10,25"` (`513 × 738 pt`, `7" × 10"` con sangrado `0,125"`), márgenes finales `23,0 mm` interior / `14,8 mm` exterior / `21,0 mm` superior / `24,0 mm` inferior, `Libertinus Serif 10,5 pt` cuerpo + `EB Garamond` títulos + `IN THE TEXTS` `10 pt` + pies limpios `9 pt`, `0` fotos recortadas, `10` SVG en tema pergamino claro convertidos a curvas (`0` `LucidaGrande` / `Type 3`), página 2 legal completa con `ISBN: 9798153550503`, índice exacto en `2` páginas (`pp. 3–4`), todas las secciones en página impar derecha (`Introduction` p. 5, Partes I–IV pp. 7/155/223/281 a sangre total, `Illustration Credits` p. 337, `About the Author` p. 341 + p. 342 final en blanco), tablas a ancho completo (*Gurukula* 64 disciplinas + *Sanskrit* 22 palabras), `0` páginas fuera de margen (`pdftotext -bbox`), `0` caracteres faltantes y `0` overfulls >15 pt.
  - `vedic-world-kdp-cover-7x10-342p.pdf`: cubierta completa continua (`381,51 × 260,35 mm`, lomo `19,56 mm` para *Standard Color / White Paper* `0.002252"/pág.`), subtítulo `5,000 Years to Now / An Encyclopaedia of Vedic Civilisation`, hueco limpio para código ISBN.
  - `vedic-world-kdp-ebook.epub` (`17,46 MB`, EPUB3 sin portada interna, pies limpios + *Illustration Credits*, `0` cuadros negros) + `vedic-world-kdp-cover.jpg` (`2100×3001`, 300 DPI) + asistente `build/kdp-metadata.html` (metadatos EN/ES con botones de copia).

### Bloque 2026-12-19/20 — Búsqueda full-text, mapa interactivo y ampliación a 202 artículos ✅ (en local)
- **Desplegado (`2d2fdcb`, CI `50528444992`):** búsqueda difusa full-text compartida (`src/lib/search-index.ts`, `public/js/fuzzy.js`), enlaces directos en etiquetas/chips/títulos del mapa (`MapView.astro`) y footer neutro (`The Vedic World`), verificado en producción con `Cache-Control: no-cache`.
- **Ampliación enciclopédica (+26 artículos EN + ES = 52 archivos, `176 → 202` entradas):**
  - **Disciplinas (+10 → 80):** `vedas`, `ramayana`, `puranas`, `dharma`, `bhakti`, `ashrama-purusartha`, `mantra`, `nirukta`, `classical-dance`, `silpasastra`.
  - **Personas (+7 → 37):** `vyasa`, `patanjali`, `ramanuja`, `madhvacharya`, `valmiki`, `bhartrhari`, `varahamihira`.
  - **Lugares (+6 → 46):** `vrindavan`, `srirangam`, `kanchipuram`, `navadvipa`, `dholavira`, `prayagraj`.
  - **Diálogos (+3 → 39):** `pythagoras`, `pyrrho`, `emerson`.
- **Imágenes y metadatos:** `26/26` imágenes verificadas de Wikimedia Commons (PD / CC0 / CC BY / CC BY-SA, `1600px` RGB JPEG en `public/images/topics/<id>.jpg`), `52/52` pies de foto validados con `split_caption_credit()` (`0` incidencias), `timeline-dates.ts` y `map-entities.ts` actualizados con las 26 entradas.
- **Verificación local (web):** `npm test` (`25/25`), `scripts/check_quotes.py` (`202` artículos, `0` pies faltantes, `0` taglines > 160 car., `0` `PIE`, todas las citas BG/SB/CC/Īśopaniṣad verificadas verbatim contra `vedabase-original` y `traducciones_vedabase/espanol/`), `npm run build` (`655` páginas, `0` warnings), `npm run check:site` (`931` archivos, OK), `dist/journey-graph.json` (`202` temas, `0` aislados) y `dist/{,es/}search-index.json` (`316/316` documentos).
- **Despliegue y libros (`7e15199`, CI `50633548167`):** verificado en vivo con `Cache-Control: no-cache` (`316/316` búsqueda, `202` grafo Journey, `book.json` `440 p.`, `book-es.json` `456 p.`).
- **Orden por apellido y pulido tipográfico (`689f116` + `829eb6e`, desplegado CI `50652506231`, y fix de citas en local):**
  - Añadido `sort_name` en `src/content.config.ts` y 42 entradas EN+ES de `people/` y `dialogues/` para ordenar por apellido/nombre principal en web, descargas y KDP (manteniendo a *A.C. Bhaktivedanta Swami* el 1.º en *People* e índice en formato *Apellido, Nombre* con cabeceras naturales). Verificado en vivo con `Cache-Control: no-cache` (`/explore/`, `/es/explore/`, `/downloads/book.json` y `book-es.json`).
  - Refinadas las proporciones de cabecera (`etiqueta → título`, `fechas → filete`, bloque `QUESTION` / `VEDIC PARALLEL` en tabla de dos columnas alineadas en línea base con barra dorada) y corregido el entorno `quote` a redondo `9.5 pt` + normalización de citas en `scripts/build_book.py` y KDP (sánscrito *cursiva*, traducciones en redondo; verificado visualmente en `p. 16` y `p. 367`).
  - Verificación: `npm test` (`27/27`), `npm run build` (`655` págs.), `npm run check:site` (`931` archivos, OK), descargas locales `public/downloads/` (EN `444 p.`, ES `456 p.`) y paquete **Amazon KDP Inglés (`202` entradas)** en `~/Desktop/` (solo los 4 archivos finales): `vedic-world-kdp-interior-7x10.pdf` (**`400 p.`** exactas, `513 × 738 pt`, `0` violaciones `bbox`, `0` Type 3, `0` missing chars, `0` overfulls > 15 pt), `vedic-world-kdp-cover-7x10-400p.pdf` (`384,83 × 260,35 mm`, lomo **`22,88 mm`**), `vedic-world-kdp-ebook.epub` (`19,15 MB`, sin portada interna) y `vedic-world-kdp-cover.jpg`.
