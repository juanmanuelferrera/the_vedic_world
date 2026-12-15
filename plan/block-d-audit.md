# Bloque D (Parte 2) — Informe de auditoría de artículos

**Alcance:** 176 artículos publicados (`70` disciplinas, `40` lugares, `30` personas, `36` diálogos) y `206` citas en bloque (`>`), verificados contra `~/git_projects/vedabase-original` (incluyendo `bhagavad-gita-as-it-is`, `srimad-bhagavatam`, `sri-caitanya-caritamrta`, `isopanisad` y `krsna-the-supreme-personality-of-godhead`), sin modificar ningún artículo.

Reproducible en local con `python3 scripts/check_quotes.py`.

---

## 1. Resumen cuantitativo

| Categoría | Cantidad | Notas |
|---|---:|---|
| Artículos auditados | 176 | 0 borradores (`draft: true`) |
| Citas en bloque (`>`) | 206 | — |
| Verificadas exactas en `vedabase-original` (`OK`) | 81 | Incluye 2 en `Īśopaniṣad` |
| Fichero agrupado en `vedabase-original` (`NO_FILE` técnico) | 3 | `SB 1.16.26–30`, `SB 7.14.30-33`, `SB 1.14.28–29` (existen en archivos combinados) |
| Citas con errores graves / inexistentes en corpus | 8 | Ver §2.1 |
| Citas con mezcla de versos, rango o traducción alterada (`1983`/paráfrasis) | 28+ | Ver §2.2 y §2.3 (`dialogues/`) |
| Citas externas legítimas (Upaniṣads, Vedas, clásicos, filósofos) | ~65 | Fuera del corpus Prabhupāda; requieren verificación en fuente primaria/edición pública |
| Citas sin atribución en el bloque (`NO_ATTR`) | 16 | Varias sí nombran la obra en el párrafo previo; 2 con fallos reales (`pascal.md`, `vaisesika.md`) |
| Pies de foto (`image_caption`) faltantes | 138 / 176 | `53/70` disciplinas · `32/40` lugares · `17/30` personas · `36/36` diálogos |
| Pies de foto existentes con desajuste visual comprobado | 8 / 38 | Ver §3.1 |
| Descripciones (`tagline`) > 160 caracteres | 16 | `32` páginas HTML (EN + ES) + `story.astro` (`175` car.) = `33` páginas |

---

## 2. Auditoría de citas

### 2.1. Errores graves o citas ausentes en la 1.ª edición (`vedabase-original`)

1. **`CC Ādi 16.31–32` inexistente / falsa atribución**
   - `src/content/disciplines/logic.md:67`
   - `src/content/people/panini.md:39`
   - Ambos citan: *"Pāṇini's grammar is composed of brief sūtras... as elaborately as Śrī Caitanya Mahāprabhu explained the ātmārāma verse."* atribuido a `CC Ādi 16.31–32`. En `vedabase-original` (`cc-adi-16.31.md` y `cc-adi-16.32.md`), esos versos tratan sobre Nimāi Paṇḍita enseñando *Kalāpa-vyākaraṇa*; la frase citada no existe en los 5 libros principales del corpus.
   - Nota relacionada: `src/content/disciplines/sanskrit-etymology.md:76` también menciona `CC Ādi 16.31-32` como el pasaje donde Caitanya analiza el verso *ātmārāma* (en realidad ese análisis en 18/61 sentidos está en *Madhya-līlā* 24; *Ādi* 16 trata del debate gramatical con Keśava Kāśmīrī).

2. **`SB 1.9.5` erróneo en `src/content/disciplines/mahabharata.md:43`**
   - Cita: *"Simply by hearing this Mahābhārata, one can attain the supreme destination that is achieved by performing all Vedic rituals."* atribuida a `SB 1.9.5`.
   - En `vedabase-original` (`sb-1.9.5.md`), el verso `SB 1.9.5` trata de los ṛṣis reunidos para ver a Bhīṣma (*"Just to see the chief of the descendants of King Bhārata..."*). La frase no aparece en el corpus.

3. **`SB 3.12.47` erróneo en `src/content/people/panini.md:42`**
   - Cita: *"Brahmā was directly educated by the Supreme Personality of Godhead in the matter of Vedic knowledge required for creation. Thus Brahmā... is the original teacher of Vedic knowledge."* atribuida a `SB 3.12.47`.
   - En `vedabase-original` (`sb-3.12.47.md`), `SB 3.12.47` describe la manifestación del alfabeto sánscrito y las siete notas musicales en Brahmā (*"Brahmā's soul was manifested as the touch alphabets..."*).

4. **Versos intercambiados en *Bhagavad-gītā***
   - `src/content/disciplines/consciousness.md:51`: cita el texto de **BG 2.23** (*"The soul can never be cut to pieces by any weapon..."*) atribuido a **BG 2.20**.
   - `src/content/disciplines/karma.md:48`: cita el texto de **BG 4.16** (*"Even the intelligent are bewildered in determining what is action and what is inaction..."*) atribuido a **BG 4.17**.

5. **Cantos 10.50, 11 y 12 fuera de la 1.ª edición de Prabhupāda (`vedabase-original` llega hasta `SB 10.13`)**
   - `src/content/disciplines/vastu-city-planning.md:122`: cita `SB 10.50.50` (*"900,000 great palaces built of first-class marble..."*); en el corpus está en `Kṛṣṇa Book, Chapter 68`.
   - `src/content/disciplines/education.md:165`: cita `*Śrīmad-Bhāgavatam* 11.3.21` (Canto 11, traducción posterior a 1977; falta verificar texto sánscrito y traducción frente a edición de referencia).
   - `src/content/places/nyc-prabhupada.md:64`: cita `SB 12.3.52` (*kṛte yad dhyāyato viṣṇuṁ...*, Canto 12, posterior a 1977).
   - `src/content/dialogues/pascal.md:27-29`: presenta `*jñānaṁ ca mayi sannyastaṁ bhaktir apy anpāyinī*` (atribuido en el párrafo previo a `SB 11.19.17`), sin traducción al inglés y con errata en sánscrito (`anpāyinī` en vez de `anapāyinī`).

### 2.2. Citas mezcladas, alteradas o con desfase respecto a 1972 en disciplinas/lugares/personas

- `src/content/disciplines/vastu-city-planning.md:119`: cita marcada como `— SB 1.11.12` mezcla texto de **SB 1.11.12** con la frase de **SB 1.11.14** (*"The highways, lanes, crossings, and market places were all thoroughly cleansed"*).
- `src/content/disciplines/bhagavad-gita.md:61`: `BG 2.20` usa sánscrito con `kadācit` (1972 tiene `kadācin`) y una traducción/paráfrasis no literal (*"It has not come into being..."* en lugar de *"Nor, having once been, does he ever cease to be... undying"*); además la línea `65` (`BG 3.9`) escribe `yajna-arthāt` en lugar de `yajñārthāt`.
- `src/content/disciplines/moksha.md:71`: `BG 18.54` usa redacción revisada (*"He never laments or desires... In this state he attains pure devotional service"*) en vez de 1972 (*"He never laments nor desires to have anything... unto Me"*).
- `src/content/places/nalanda.md:59`: `SB 5.10.16` inserta `[MU 1.2.12]` y sustituye `[the devotee]` / `[the brāhmaṇa]` por `[the student]` / `[the teacher]` dentro de la cita entrecomillada.
- `src/content/disciplines/vaisesika.md:46`: cita de `SB 3.11.5` sin pie `— SB 3.11.5` dentro del bloque y seguida de `SB 3.11.1 states: "..."` con una descripción de `3.11.1` que no coincide literal con `sb-3.11.1.md`.
- `src/content/disciplines/om.md:138, 141`: cita `BG 7.8` y `BG 17.23` usando la traducción de K. T. Telang (1882), no la de 1972 (explícitamente atribuida a Telang).
- `src/content/places/hastinapura.md:63`: `Kṛṣṇa Book, Chapter 48` coincide con el texto del corpus; en `hastinapura.md:66`, `SB 1.14.28–29` está en el fichero combinado `sb-1.14.28-29.md` (el fragmento citado pertenece al significado).
- `src/content/places/dwaraka.md:60`, `kurukshetra.md:73`, `mathura.md:67`: resumen versos de `SB 7.14.30–33` con puntos suspensivos (en el corpus es `sb-7.14.30-33.md`).
- `src/content/disciplines/political-philosophy.md:44`: `SB 1.16.26–30` existe en `sb-1.16.26-30.md`.
- `src/content/people/caitanya.md:104, 161, 164`: `104` reproduce el sánscrito de *Śikṣāṣṭaka 3* sin atribución; `161` cita `CC Antya 20.21` y `164` cita `CC Antya 20.64` (ambos existen en `vedabase-original`, aunque `164` omite la segunda frase del verso *"Now He personally tasted..."* sin puntos suspensivos).

### 2.3. Diálogos (`src/content/dialogues/*.md`): paráfrasis y ediciones no-1972

De las `39` citas en los `36` diálogos:
- **Paráfrasis propias (no traducción de 1972):** `bergson.md:27` (`BG 13.25`), `plotinus.md:25` (`SB 2.9.33`), `socrates.md:27` (`BG 2.20`), `william-james.md:27` (`BG 13.25`), `jung.md:33` (`BG 10.20`), `mill.md:33` (`BG 3.35`, sin atribución de capítulo/verso en el bloque), `freud.md:37` (`BG 7.14`, parcial sin atribución de verso en el bloque), `hegel.md:27` (`*kāla ātmā-vibhūtiḥ*`, frase sin referencia de texto).
- **Edición revisada / ligeras divergencias respecto a 1972:** `aristotle.md:27` (`BG 10.8`), `augustine.md:27` (`SB 1.2.6`), `dewey.md:27` (`BG 4.34`), `duns-scotus.md:29` (`BG 9.8`), `hegel.md:39` (`Īśo` invocación, cita `The Personality of Godhead` de 1972 recortada sin indicar), `machiavelli.md:33` (`BG 3.21`), `plato.md:27` (`BG 2.28`), `sartre.md:27` (`BG 15.7`, recortada), `schopenhauer.md:25` (`BG 3.37`, omite `The Blessed Lord said:` y usa `mode` en singular).
- **Sin traducción o sin referencia en el bloque:** `pascal.md:29` (solo sánscrito con errata `anpāyinī`, ver §2.1); `locke.md:27` (ref `BG 6.43` en línea previa, no dentro del bloque).

### 2.4. Citas sin atribución en el bloque (`NO_ATTR`, 16)

- **Atribuidas en la línea inmediatamente anterior:** `arthashastra-text.md:46` (Book 7), `kerala-school.md:49` (*Yuktibhāṣā* ch. 6), `vaisesika.md:71` (`SB 3.11.1`), `vedic-botany.md:42` (*Vṛkṣāyurveda* ch. 1), `ujjain.md:68`, `caitanya.md:104`, `kalidasa.md:38` (Goethe), `locke.md:27` (`BG 6.43`), `pascal.md:29` (`SB 11.19.17`).
- **Sin referencia de versículo/sección exacta:** `ecology.md:67` (solo atribución en bloque anterior a *Atharva Veda* 12.1 sin indicar verso), `ecology.md:71` (Edicto 5 de Aśoka), `haveli-sangit.md:159, 162, 165, 168` (cita manual del *Vakpati Foundation* / `vallabhkankroli.org`, sin número de página), `varanasi.md:62` (atribuida a `CC Madhya 17.95`, comprobada exacta en `cc-madhya-17.95.md`).

---

## 3. Auditoría de pies de foto (`image_caption`)

### 3.1. Desajustes comprobados visualmente (8 de 38 existentes)

1. `src/content/disciplines/yoga.md:12-13` — El pie describe el *Paśupati seal* (Mohenjo-daro, c. 2500 BCE), pero `yoga.jpg` es una fotografía moderna de un grupo practicando posturas de yoga al aire libre.
2. `src/content/disciplines/kerala-school.md` — El pie dice *"Kerala school lineage chart"*, pero `kerala-school.jpg` es la foto de un templo tradicional de Kerala (`ॐ नमः शिवाय` en malayalam).
3. `src/content/disciplines/pancatantra.md` — El pie dice *"Pañcatantra manuscript page"*, pero `pancatantra.jpg` es un relieve tallado en piedra con escenas de monos.
4. `src/content/people/tyagaraja.md` — El pie describe el auditorio *Sri Tyagaraya Gana Sabha* de Hyderabad, pero `tyagaraja.jpg` es un retrato pintado de Tyāgarāja.
5. `src/content/people/abhinavagupta.md` — El pie describe un relieve en piedra de Śiva-Pārvatī, pero `abhinavagupta.jpg` es un cuadro moderno de Abhinavagupta tocando una *vīṇā*.
6. `src/content/people/adi-shankara.md` — El pie describe el monasterio de *Śṛṅgerī Śāradā Pīṭha*, pero `adi-shankara.jpg` es una pintura clásica de Ādi Śaṅkara con sus cuatro discípulos.
7. `src/content/people/vivekananda.md` — El pie describe el monumento en el *Art Institute of Chicago*, pero `vivekananda.jpg` es el retrato fotográfico de estudio firmado en 1893.
8. `src/content/people/william-jones.md` — El pie dice *"Sir William Jones (1746–1794), founder of comparative linguistics"*, pero `william-jones.jpg` muestra su obelisco funerario en Calcuta, no un retrato suyo.

### 3.2. Artículos sin `image_caption` (138 de 176)

- **Disciplinas:** 53 de 70 sin `image_caption` (solo 17 tienen pie).
- **Lugares:** 32 de 40 sin `image_caption` (solo 8 tienen pie).
- **Personas:** 17 de 30 sin `image_caption` (solo 13 tienen pie).
- **Diálogos:** 36 de 36 sin `image_caption` (0 tienen pie).

*(Los 176 archivos de imagen referenciados existen en `public/images/topics/`.)*

---

## 4. Otros hallazgos editoriales / metadatos (para Bloque F)

- **Descripciones (`tagline`) > 160 caracteres (16 artículos = 32 páginas EN/ES + `story.astro`):**
  - `astronomy.md` (173), `ayurveda.md` (186), `dhanurveda.md` (173), `haveli-sangit.md` (255), `kerala-school.md` (191), `namaste.md` (172), `panchanga.md` (236), `tulasi.md` (189), `vaisesika.md` (172), `vastu-city-planning.md` (174), `nyc-prabhupada.md` (190), `caitanya.md` (166), `purandara-dasa.md` (170), `rupa-gosvami.md` (176), `sankaradeva.md` (175), `tyagaraja.md` (187), más `src/pages/story.astro:7` (175).
- **Regla anti-PIE / terminología:**
  - Ningún `PIE` ni `Proto-Indo-European`.
  - `src/content/disciplines/sanskrit-etymology.md:28` menciona `Proto-Germanic` y las líneas `86–97` muestran formas reconstruidas con asterisco (`*trei-`, `*new-`, etc.).
- **Menciones a Prabhupāda (7 artículos):** `chicago-vivekananda.md` (2), `la-yogananda.md` (1), `nyc-prabhupada.md` (7), `rishikesh-beatles.md` (1), `bhaktisiddhanta.md` (8), `bhaktivedanta-swami.md` (12), `yogananda.md` (1) — todas en contexto histórico.
- **Inconsistencia en páginas puente:** `src/pages/story.astro:323` dice *"100 more etymologies"* (hay 15 raíces en `/etymology`); `src/pages/words.astro:151` dice *"Ten words"* (hay 11) y `L199` menciona *"OM lost its physics"*.
