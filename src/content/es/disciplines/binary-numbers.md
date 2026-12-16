---
name: "Números binarios"
tagline: "El 0 y el 1 de la informática moderna se describieron por primera vez en un libro sánscrito sobre poesía."
era: "c. siglo III a. e. c."
world_first: "Notación numérica binaria — 2000 años antes que Leibniz, en un tratado sobre poesía sánscrita"
image_caption: "Páginas del Yuktibhāṣā de Jyeṣṭhadeva (c. 1530 d. e. c.), colección Whish, Royal Asiatic Society. Dominio público, Wikimedia Commons."
---

# Números binarios — Las matemáticas dentro de la métrica

## Qué es

El *Chandaḥśāstra* de Piṅgala («Ciencia de la métrica», c. siglos III–II a. e. c.) es un tratado técnico sobre prosodia sánscrita, es decir, las reglas del verso silábico. La métrica sánscrita es cuantitativa: las sílabas se clasifican en *laghu* (ligera, breve) o *guru* (pesada, larga). Cada metro posible es una secuencia de esos dos valores a lo largo de un número fijo de posiciones.

Para catalogar todos los metros posibles de una longitud determinada, Piṅgala necesitaba un sistema de notación. Empleó dos símbolos —uno para la sílaba ligera y otro para la pesada— en secuencia posicional. El resultado es un sistema de notación binaria: exactamente la misma estructura que Gottfried Leibniz desarrollaría de forma independiente en 1679 d. e. c. y que sustenta todo ordenador digital actual.

Piṅgala fue más allá. Dedujo la fórmula del número de metros posibles de longitud *n* —que es 2ⁿ— y elaboró un algoritmo para enumerarlos sistemáticamente. Al hacerlo, generó el triángulo de coeficientes binomiales conocido en Europa como triángulo de Pascal, documentado en la India 1800 años antes que Blaise Pascal. También describió un método equivalente a la representación binaria de los números enteros.

## Por qué importa

Leibniz, trabajando en Alemania a finales del siglo XVII, inventó la notación binaria por su cuenta y sin conocimiento alguno de Piṅgala. Vio en el sistema binario un reflejo de su sistema filosófico: un universo creado a partir de la unidad (1) y la nada (0). Publicó su hallazgo en 1703. La informática moderna descansa sobre el sistema binario que describió.

El paralelismo histórico no es casual. Demuestra que la notación binaria no es una convención arbitraria, sino la estructura matemática natural de todo sistema bivaluado. Cuando Piṅgala necesitó catalogar metódicamente las combinaciones de dos tipos de sílaba, llegó al binario. Cuando Leibniz necesitó representar todos los números con dos dígitos, llegó a la misma estructura. Cuando los ingenieros informáticos tuvieron que trabajar con transistores de dos estados, volvieron a llegar a ella.

La diferencia radica en la fecha. Piṅgala llegó 2000 años antes.

<details>
<summary>Profundiza</summary>

### En los textos

El *Chandaḥśāstra* utiliza los términos *guru* (pesada) y *laghu* (ligera); comentaristas posteriores los abreviaron en *ga* y *la*, creando un alfabeto de dos símbolos. Los versos 8.20–29 de Piṅgala contienen las reglas combinatorias: el número de metros con *n* posiciones es 2ⁿ; el número con exactamente *k* sílabas pesadas es C(n,k), el coeficiente binomial.

El comentarista del siglo X Halāyudha, en su *Mṛtasañjīvanī*, dibujó de forma explícita el triángulo combinatorio de Piṅgala en la disposición que la matemática europea llamaría más tarde triángulo de Pascal.

### Contexto técnico

El algoritmo de Piṅgala para hallar el valor binario de un número (según la reconstrucción académica del *Chandaḥśāstra*):

1. Si el número es par, escribe 0 y divide entre 2.
2. Si el número es impar, escribe 1, resta 1 y divide entre 2.
3. Repite hasta llegar a 1.

Es exactamente el algoritmo moderno para convertir enteros decimales a binario, descrito en un texto sánscrito de prosodia del siglo III a. e. c.

### Fuentes

- B. van Nooten, «Binary Numbers in Indian Antiquity» (1993), *Journal of Indian Philosophy* — el análisis académico clave
- Kim Plofker, *Mathematics in India* (2009) — lo contextualiza dentro de la tradición matemática general
- Subhash Kak, «The Ping̣ala Algorithm» (2018) — reconstrucción algorítmica

</details>
