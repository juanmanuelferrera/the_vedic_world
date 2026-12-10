# Estrategia de búsqueda en vedabase MCP

## Cuándo usarlo
- Antes de escribir el contenido de cualquier ciudad o concepto nuevo
- Para verificar una cita antes de publicarla
- Para encontrar el ángulo de "sistema de conocimiento" (no solo práctica religiosa)

## Queries que funcionan bien

### Ciudades
- `"Varanasi Benares"` — devuelve refs de CC Madhya donde Caitanya visita la ciudad
- `"Kurukshetra battle"` — devuelve contexto del Mahābhārata
- Para buscar una ciudad: nombre sánscrito + nombre anglicizado en la misma query

### Conceptos
- Usar el nombre sánscrito + su equivalente inglés cuando sea conocido
- Ejemplo: `"raga music sound consciousness time"` → resultados de bhakti/filosofía
- Mejor: `"sound vibration consciousness"` (más concreto)

### Citas de personas históricas
- Nombre + rol + contexto: `"Prakasananda Sarasvati spiritual master world"`
- Funciona bien para figuras del CC (Caitanya-caritāmṛta)

## Queries que NO funcionan
- Términos muy arqueológicos o del Vedismo antiguo: `"Sushruta surgery medicine"`
- Términos en inglés moderno sin equivalente sánscrito: `"Kashi liberation death Shiva"`
- Mejor reformular: `"Kasi Shiva city"` o `"Varanasi moksha"`

## Proceso al llegar a una ciudad nueva
1. Buscar `"[nombre] [nombre anglicizado]"` — referencias directas
2. Buscar figuras históricas asociadas a esa ciudad
3. Buscar el concepto central que representa (ej. Vārāṇasī = conocimiento / debate)
4. Leer el verso completo con `read_verse` para las citas más útiles
5. Guardar todo en `knowledge/places/[ciudad].md`

## Libros más productivos para este proyecto
- **CC** (Caitanya-caritāmṛta) — ciudades del norte de India, figuras históricas, debates filosóficos
- **SB** (Śrīmad-Bhāgavatam) — cosmología, genealogías, geograf ía sagrada
- **BG** (Bhagavad-gītā) — conceptos centrales (karma, yoga, el campo de conocimiento)
- **NOI / NOD** — definiciones técnicas de conceptos

## Límite importante
Vedabase es Prabhupāda/tradición vaisnava. Para datos arqueológicos, fechas o
lingüística, verificar fuente independiente. Las citas de vedabase se usan para:
1. Marco interpretativo
2. Citas verbatim de textos primarios (BG, SB, CC citan los textos originales)
3. Figuras históricas dentro de la tradición
