---
name: "Pāṇini"
dates: "c. siglos V–IV a. e. c."
works:
  - "Aṣṭādhyāyī (3959 sūtras en 8 libros)"
tagline: "Leonard Bloomfield: «Uno de los mayores monumentos de la inteligencia humana». La gramática de Pāṇini es una máquina de Turing 2400 años antes de Turing."
image_caption: "Relieve moderno del gramático sánscrito Pāṇini. Jameela P., CC BY-SA 4.0, Wikimedia Commons."
---

# Pāṇini

## Quién fue

Pāṇini es el gramático más influyente en la historia de la lingüística. Nacido en Śalātura —identificada con la actual Lahur (cerca de Attock, en la antigua Gandhāra, actual distrito de Swabi, Pakistán)—, vivió entre los siglos V y IV a. e. c. dentro de la órbita intelectual de Takṣaśilā. Cuando el peregrino budista chino Xuanzang visitó Śalātura un milenio después, en el siglo VII d. e. c., dejó constancia de que en la ciudad aún se alzaba una estatua de Pāṇini y de que los eruditos locales seguían memorizando sus reglas.

Su obra maestra, el *Aṣṭādhyāyī* («Ocho capítulos»), consta de 3959 *sūtras* (reglas) comprimidos y repartidos en ocho libros (*adhyāyas*) de cuatro secciones (*pādas*) cada uno. En lugar de enumerar paradigmas de palabras o redactar explicaciones discursivas, Pāṇini construyó un motor generativo completo basado en reglas capaz de derivar cualquier enunciado sánscrito válido a partir de raíces y afijos, 2400 años antes de que la lingüística formal moderna llegara de manera independiente a la gramática generativa.

## Por dentro del motor formal

El *Aṣṭādhyāyī* fue concebido para su transmisión oral, de modo que la economía verbal gobernó cada decisión de diseño. Para condensar toda una lengua en menos de cuatro mil enunciados sin perder exactitud, Pāṇini creó mecanismos formales sorprendentemente afines a la informática moderna:

- **Los 14 *Śivasūtras***: antes del cuerpo principal de reglas, catorce secuencias breves ordenan todos los fonemas del sánscrito según sus rasgos articulatorios, separados por letras marcadoras mudas (*it* o *anubandha*). Esa disposición existe con un único fin: permitir referirse a clases fonológicas enteras en dos sílabas.
- ***Pratyāhāras* (códigos abreviados)**: al combinar cualquier sonido de los *Śivasūtras* con un marcador mudo posterior se obtiene una etiqueta compacta para todos los sonidos intermedios. Así, *aC* designa todas las vocales, *haL* todas las consonantes e *iK* las cuatro vocales *i, u, ṛ, ḷ*. Con esta taquigrafía, el *sūtra* 6.1.77 —*iko yaṇ aci*— enuncia en tres palabras que *i, u, ṛ, ḷ* se transforman en sus semivocales correspondientes (*y, v, r, l*) siempre que las sigue una vocal distinta.
- **Metarreglas (*paribhāṣā*) y herencia (*anuvṛtti*)**: Pāṇini separó de manera explícita las reglas del lenguaje objeto (sobre las palabras sánscritas) de las reglas del metalenguaje (sobre cómo opera la propia gramática). Las metarreglas resuelven conflictos cuando coinciden dos normas, fijan el orden de aplicación y regulan la *anuvṛtti*, que arrastra un término desde un *sūtra* hacia los siguientes para no repetir nunca un elemento.
- **El morfema cero (*lopa*)**: en el *sūtra* 1.1.60 (*adarśanaṃ lopaḥ*), Pāṇini formuló el concepto de elemento cero invisible: un afijo o sonido que interviene en la derivación y activa otras reglas antes de borrarse en la forma pronunciada. La lingüística occidental no formuló una noción equivalente hasta el siglo XX.
- **El *Dhātupāṭha* y el *Gaṇapāṭha***: el motor de reglas trabaja sobre dos bases de datos compiladas junto al tratado: el *Dhātupāṭha*, catálogo clasificado de unas 2000 raíces verbales sánscritas agrupadas en diez clases de conjugación con sus etiquetas semánticas, y el *Gaṇapāṭha*, listas de temas nominales sujetos a reglas especiales.

## La tradición clásica de comentarios

Dada la densidad algebraica de los *sūtras* de Pāṇini, a su alrededor se levantó una exigente tradición de comentarios. Hacia el siglo III a. e. c., Kātyāyana redactó los *Vārttikas*, poniendo a prueba casos límite y ajustando reglas allí donde el uso había cambiado. Un siglo después, en el siglo II a. e. c., Patañjali compuso el *Mahābhāṣya* («Gran comentario»), examinando los *sūtras* de Pāṇini y las notas de Kātyāyana en un diálogo filosófico preciso sobre el significado, la permanencia del sonido y la convención lingüística. Juntos, Pāṇini, Kātyāyana y Patañjali forman la *munitraya* («tres sabios») de la gramática sánscrita, llevada luego a la enseñanza práctica por obras como la *Siddhāntakaumudī* de Bhaṭṭoji Dīkṣita en el siglo XVII.

## De William Jones a la informática

Cuando los estudiosos europeos entraron en contacto con el sánscrito a finales del siglo XVIII, el aparato analítico de Pāṇini transformó el estudio occidental del lenguaje. En su discurso de 1786 ante la Asiatic Society de Calcuta, Sir William Jones elogió la «estructura maravillosa» del sánscrito —«más perfecta que la del griego, más abundante que la del latín y más exquisitamente refinada que cualquiera de ambas»— y señaló su parentesco estructural inequívoco con las lenguas europeas, impulso que dio origen a la lingüística comparada moderna, con el sánscrito como el miembro literario documentado más antiguo de la familia lingüística que se extiende desde Europa hasta Bengala.

Los filólogos del siglo XIX adoptaron directamente el análisis morfológico de raíces y afijos de Pāṇini. Ferdinand de Saussure, fundador de la lingüística estructural, dedicó su tesis doctoral al genitivo absoluto en sánscrito y enseñó esta lengua durante décadas. En *Language* (1933), el lingüista estadounidense Leonard Bloomfield definió el *Aṣṭādhyāyī* como «uno de los mayores monumentos de la inteligencia humana».

En la década de 1960, los informáticos advirtieron que la notación formal creada por John Backus y Peter Naur para definir la sintaxis del lenguaje de programación ALGOL —la forma de Backus-Naur (BNF)— reproducía la arquitectura recursiva de metarreglas de Pāṇini. En enero de 1967, el científico de la computación Peter Zilahy Ingerman publicó en *Communications of the ACM* una propuesta para rebautizarla como «forma de Pāṇini-Backus». Dos años antes, en 1965, el indólogo y lógico Frits Staal analizó las derivaciones de Pāṇini como reglas de reescritura sensibles al contexto con una potencia computacional equivalente a la de una máquina de Turing.

El *Caitanya-caritāmṛta* sitúa el sistema de Pāṇini entre las grandes escuelas gramaticales del sánscrito junto a las gramáticas Kalāpa y Kaumudī, mientras que el *Śrīmad-Bhāgavatam* vincula directamente las letras sánscritas y las notas musicales con la estructura de la creación cósmica. Los pasajes figuran a continuación.

<details>
<summary>Profundiza</summary>

### En los textos

> «Existen muchas escuelas de gramática en la lengua sánscrita, siendo las más famosas los sistemas de Pāṇini y las gramáticas Kalāpa y Kaumudī.»
— CC Ādi 16.32, significado

> «El alma de Brahmā se manifestó como los alfabetos táctiles, Su cuerpo como las vocales, Sus sentidos como los alfabetos sibilantes, Su fuerza como los alfabetos intermedios y Sus actividades sensuales como las siete notas de la música.»
— SB 3.12.47

</details>
