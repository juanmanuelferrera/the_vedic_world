# The Vedic World — CLAUDE.md

## Proyecto

Web cultural profesional sobre la civilización védica como **sistema holístico de conocimiento**.
Subtítulo: *5,000 Years to Now*
URL: vedicworld.vedabase.cc

## Frame editorial

La civilización védica no separa ciencia de conciencia, medicina de psicología,
astronomía de cosmología. Ese es el punto central — y lo que la hace interesante
para un público occidental sin conocimiento previo.

El sitio cubre la tradición védica en su amplitud: cosmología, matemáticas,
medicina, gramática, música, arquitectura, filosofía moral, los épicos, la
transmisión a Occidente. No es un sitio sobre bhakti ni sobre ISKCON.

## Tono mandatorio

BBC / National Geographic. Nunca sectario, nunca devocional, nunca predicador.
Nunca "deberías creer X". El tono es el del periodista que reporta lo que esta
civilización dice de sí misma y lo que la arqueología y la lingüística confirman.

Prabhupāda e ISKCON aparecen como agentes históricos de transmisión cultural —
igual que Vivekananda, Schopenhauer o los Transcendentalistas americanos.
No como autoridad religiosa.

## Fuentes y verificabilidad

Cada afirmación tiene una de estas tres fuentes:

1. **Dato arqueológico verificable** — excavación, institución, fecha, hallazgo específico
2. **Texto primario citado verbatim** — con referencia exacta (libro, canto, verso)
3. **Dato cultural/lingüístico verificable** — etimología con cadena documentada,
   registro histórico con fecha

Prabhupāda es una fuente de trabajo para el marco interpretativo — sus
comentarios referencian textos primarios y cubren el territorio con amplitud.
Los datos se verifican independientemente en cada caso.
**No se le cita por nombre en el sitio.**

## Referentes

- The Pudding — data journalism visual, una pregunta por artículo
- Atlas Obscura — tono cultural riguroso, no académico
- ORBIS Stanford — mapa interactivo como gancho

## Secciones (4)

1. **The Map** ✅ EN VIVO — D3+TopoJSON, 17 puntos, 3 capas, panel editorial
2. **The Story** — el arco completo: origen, cosmología, yugas, transmisión
3. **The Living Memory** — la tradición oral como tecnología; el sonido sin escritura
4. **You Already Know It** — karma, yoga, cero, ajedrez, azúcar — sánscrito en tu lengua

Nota: "Sonic Archaeology" → renombrado a "The Living Memory" (más claro para
audiencia sin contexto previo). El nav actual en Base.astro dice "Sonic Archaeology"
— actualizar cuando se construya esa sección.

## Términos y conceptos prohibidos

- **Proto-Indo-European (PIE)**: hipótesis sin un solo texto atestiguado. Nunca usar.
  Sanskrit es el idioma más antiguo documentado de la familia lingüística que va de
  Islandia a Bengala. Cuando dos palabras comparten raíz (yoga/yoke, deva/deus/dios),
  el origen es Sanskrit — no un ancestro hipotético.
- Nunca citar a Prabhupāda por nombre en el contenido del sitio.
- Nunca usar tono devocional, predicador o sectario.

## Principio de selección del material

La pregunta para cada pieza de contenido:
> *¿Esto muestra la civilización védica como sistema de conocimiento, o solo como
> práctica religiosa?*

Si la respuesta es "solo práctica religiosa" → buscar el ángulo epistemológico,
histórico o cultural. Si no existe ese ángulo → no incluir.

## Stack técnico

- Astro + Cloudflare Pages (proyecto `vedicworld`)
- D3 + topojson-client + world-atlas (mapa, sin dependencias externas)
- MapLibre GL + PMTiles instalados (Protomaps, pendiente API key o R2)
- CI/CD: GitHub Actions → wrangler pages deploy, rama main

## Rutas clave

- Plan de investigación vedabase: en memoria del proyecto (Claude memory)
- Datos de puntos del mapa: `src/pages/map.astro` (frontmatter POINTS array)
- Layout y nav: `src/layouts/Base.astro`

## Current Work
- Rama `main`: auditoría «lista para producción». A (404, sitemap, enlaces) y B (libro PDF/EPUB rehecho por el workflow) en vivo; C (accesibilidad, SEO, móvil, imágenes) commiteado en local, **sin push** (3 commits por delante de origin).
- Siguiente: pedir permiso para push de C y pasar Lighthouse en vivo; después D (revisión de los 176 artículos con citas verbatim y pies de foto).
- Detalle: `PROGRESS.md`, sección «Lista para producción».
