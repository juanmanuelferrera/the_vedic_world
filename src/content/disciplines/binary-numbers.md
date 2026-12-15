---
id: binary-numbers
name: Binary Numbers
transliteration: Piṅgala-chandas
type: mathematics
era: "c. 3rd century BCE"
origin_places: []
key_figures: ["Piṅgala"]
world_first: "Binary numeral notation — 2,000 years before Leibniz, in a treatise on Sanskrit poetry"
connections: ["decimal-system", "kerala-school"]
vedabase_refs: []
tagline: "The 0 and 1 of modern computing were first described in a Sanskrit book about poetry."
image: /images/topics/binary-numbers.jpg
image_caption: "Pages from Jyeṣṭhadeva's Yuktibhāṣā (c. 1530 CE), Whish Collection, Royal Asiatic Society. Public domain, Wikimedia Commons."
draft: false
---

# Binary Numbers — The Mathematics in the Meter

## What it is

Piṅgala's *Chandaḥśāstra* ("Science of Meter," c. 3rd–2nd century BCE) is a technical treatise on Sanskrit prosody — the rules of syllabic verse. Sanskrit meter is quantitative: syllables are classified as either *laghu* (light, short) or *guru* (heavy, long). Every possible meter is a sequence of these two values across a fixed number of positions.

To catalog all possible meters of a given length, Piṅgala needed a notation system. He used two symbols — one for light, one for heavy — in positional sequence. The result is a binary notation system: exactly the structure that Gottfried Leibniz would independently develop in 1679 CE and that underlies every digital computer on the planet.

Piṅgala went further. He derived the formula for the number of possible meters of length *n* — which is 2ⁿ — and developed an algorithm for systematically enumerating them. In doing so, he produced the Pascal's triangle of binomial coefficients, documented in India 1,800 years before Blaise Pascal. He also described a method equivalent to the binary representation of integers.

## Why it matters

Leibniz, working in Germany in the late 17th century, invented binary notation independently and without knowledge of Piṅgala. He saw in binary a reflection of his philosophical system — a universe created from unity (1) and nothing (0). He published in 1703. Modern computing is built on the binary system he described.

The historical parallel is not incidental. It demonstrates that binary notation is not an arbitrary convention — it is the natural mathematical structure for a two-valued system. When Piṅgala needed to systematically catalog the combinations of two syllable types, he arrived at binary. When Leibniz needed to systematically represent all numbers with two digits, he arrived at the same structure. When computer engineers needed to work with transistors that have two states, they arrived at it again.

The difference is timing. Piṅgala arrived 2,000 years earlier.

<details>
<summary>Go deeper</summary>

### In the texts

The *Chandaḥśāstra* uses the terms *guru* (heavy) and *laghu* (light) — later commentators abbreviated these to *ga* and *la*, creating a two-symbol alphabet. Piṅgala's verse 8.20–29 contains the combinatoric rules: the number of meters with *n* positions is 2ⁿ; the number with exactly *k* heavy syllables is C(n,k) — the binomial coefficient.

The 10th-century commentator Halāyudha, in his *Mṛtasañjīvanī*, drew Piṅgala's combinatoric triangle explicitly in the form that European mathematics would later call Pascal's triangle.

### Technical background

Piṅgala's algorithm for finding the binary value of a number (as reconstructed by scholars from the *Chandaḥśāstra*):

1. If the number is even, write 0 and divide by 2
2. If the number is odd, write 1 and subtract 1, then divide by 2
3. Repeat until reaching 1

This is precisely the modern algorithm for converting decimal integers to binary — described in a 3rd-century BCE Sanskrit prosody text.

### Sources

- B. van Nooten, "Binary Numbers in Indian Antiquity" (1993), *Journal of Indian Philosophy* — the key scholarly analysis
- Kim Plofker, *Mathematics in India* (2009) — contextualizes within the broader mathematical tradition
- Subhash Kak, "The Ping̣ala Algorithm" (2018) — algorithmic reconstruction

</details>
