---
name: "Gramática sánscrita"
era: "c. 400 a. e. c."
world_first: "Primera gramática formal de la historia (el Aṣṭādhyāyī de Pāṇini, c. 400 a. e. c.)"
tagline: "Pāṇini describió una gramática generativa 2400 años antes que Chomsky, diseñada para ejecutarse en la mente humana."
image_caption: "Relieve moderno del gramático sánscrito Pāṇini. Jameela P., CC BY-SA 4.0, Wikimedia Commons."
---

# Gramática sánscrita — Pāṇini y el Aṣṭādhyāyī

## Qué es

El *Aṣṭādhyāyī* («El libro de los ocho capítulos») de Pāṇini es a la vez la gramática formal más antigua y la más completa jamás escrita para lengua alguna. Compuesta entre los siglos V y IV a. e. c., describe toda la morfología, la fonología y la sintaxis del sánscrito en 3959 *sūtras*: enunciados concisos, casi algebraicos, concebidos para memorizarse. Mientras las gramáticas computacionales modernas necesitan máquinas para ejecutar sus reglas, las de Pāṇini se diseñaron para operar en la mente humana. Su formalismo se anticipó en 2400 años al tipo de gramática generativa basada en reglas que Noam Chomsky describiría de forma independiente en la década de 1950.

## Las 3959 reglas

Imagine describir una lengua de forma tan completa —cada forma verbal, cada flexión, cada compuesto, cada excepción— que un hablante pudiera reconstruir todo el idioma a partir de un solo texto. Eso fue lo que hizo Pāṇini hacia el 400 a. e. c., en una obra lo bastante breve como para aprenderse de memoria.

El *Aṣṭādhyāyī* consta de 3959 *sūtras* repartidos en ocho capítulos. Cada *sūtra* es una fórmula escueta —a menudo de apenas dos o tres palabras— que genera formas léxicas mediante reglas. Para mantener la brevedad, Pāṇini ideó un metalenguaje: los *Śiva Sūtras*, un índice de catorce líneas con los fonemas del sánscrito ordenados de forma específica, de modo que cualquier tramo de sonidos pueda designarse mediante una sola marca (llamada *anubandha* o letra *it*). Las reglas remiten constantemente a este índice. En términos formales, la notación de Pāṇini constituye una gramática sensible al contexto, una clase de lenguaje formal que la informática no bautizaría hasta 1956.

Leonard Bloomfield, fundador de la lingüística estructural estadounidense, definió el *Aṣṭādhyāyī* como «uno de los mayores monumentos de la inteligencia humana». Ferdinand de Saussure —cuyo *Cours de linguistique générale* (1916) fundó la lingüística moderna— había estudiado sánscrito y gramática pāṇiniana antes de formular su teoría estructural. En 1965, el investigador neerlandés Frits Staal demostró formalmente que el sistema de reglas de Pāṇini equivale a una máquina de Turing: posee la misma capacidad computacional que un ordenador moderno.

La gramática generativa de Chomsky (1957) y la de Pāṇini (c. 400 a. e. c.) llegaron por caminos distintos al mismo hallazgo: un conjunto finito de reglas puede generar un conjunto infinito de oraciones gramaticales. La diferencia es que las reglas de Pāṇini estaban pensadas para ejecutarse en la mente humana, sin papel ni máquina.

## Cómo funciona una regla

Un ejemplo concreto: el sánscrito tiene ocho casos y tres números, lo que da 24 terminaciones posibles para cualquier sustantivo. En lugar de enumerar las 24, las reglas de Pāṇini las derivan a partir de una base más un sufijo, con reglas fonológicas de *sandhi* que especifican cómo se funden los sonidos en los límites entre morfemas. La regla 1.1.1 del *Aṣṭādhyāyī* dice: *vṛddhir ādaic*, «Los sonidos ā, ai y au se llaman *vṛddhi*». Esta sola etiqueta reaparece después en decenas de reglas allí donde esos sonidos se comportan de igual manera. La economía es notable: 3959 reglas cubren todo el sistema morfológico de una lengua más compleja que el latín o el griego antiguo.

<details>
<summary>Profundiza: los Śiva Sūtras, la BNF y lo que Pāṇini no inventó</summary>

### Los Śiva Sūtras

Los catorce *Śiva Sūtras* que encabezan el *Aṣṭādhyāyī* no son reglas: son un índice. Ordenan los 46 fonemas del sánscrito de modo que los sonidos de comportamiento equivalente queden juntos. Cualquier segmento contiguo de ese índice puede nombrarse con un único marcador. Cumplen exactamente la función de una tabla de búsqueda en informática: una representación compacta que permite expresar operaciones complejas con brevedad. Sin los *Śiva Sūtras*, cada regla habría tenido que enumerar individualmente todos los sonidos aplicables, multiplicando por diez la extensión del texto.

### Pāṇini y la informática

La forma Backus-Naur (BNF) —la notación empleada desde los años sesenta para definir la sintaxis de lenguajes de programación como C, Python o HTML— fue desarrollada de forma independiente por John Backus y Peter Naur entre 1959 y 1963, sin conocimiento documentado de Pāṇini. Su estructura (reglas de producción, recursión, terminales y no terminales) es formalmente idéntica a la notación de Pāṇini. En 1967, Peter Ingerman propuso rebautizarla como «forma Pāṇini–Backus» precisamente para reconocer que Pāṇini había llegado antes, no para sugerir que Backus lo hubiera copiado.

La vía desde Pāṇini hasta los lenguajes de programación es menos directa pero sí rastreable: Leonard Bloomfield, fundador de la lingüística estructural estadounidense, estudió sánscrito y trabajó de manera explícita con la gramática pāṇiniana; su marco estructural moldeó la tradición lingüística en la que Noam Chomsky desarrolló su gramática generativa en los años cincuenta. La jerarquía de Chomsky —gramáticas regulares, libres de contexto y sensibles al contexto— es la base teórica sobre la que se construyen hasta hoy compiladores y analizadores sintácticos. El vínculo, por tanto, es real: no Pāṇini → Backus, sino Pāṇini → Bloomfield → Chomsky → teoría de los lenguajes de programación.

### Lo que Pāṇini no inventó

El propio prefacio de Pāṇini deja claro que trabajaba dentro de una tradición: cita por su nombre a diez gramáticos anteriores (*vṛtti* a 1.1.1) cuya obra absorbió. El *Aṣṭādhyāyī* no fue el comienzo del pensamiento gramatical sánscrito, sino su codificación y compresión. La tradición que describe —una lengua concebida para preservar el sentido a lo largo de la transmisión oral sin tolerar variación fonética alguna— precede a Pāṇini en siglos.

### En los textos

> «Entiendo que enseñas la Kalāpa-vyākaraṇa. He oído que Tus alumnos son muy expertos en el malabarismo de palabras de esta gramática.»
— CC Ādi 16.32

> El alma de Brahmā se manifestó como los alfabetos táctiles, Su cuerpo como las vocales, Sus sentidos como los alfabetos sibilantes, Su fuerza como los alfabetos intermedios y Sus actividades sensuales como las siete notas de la música.
— SB 3.12.47

</details>
