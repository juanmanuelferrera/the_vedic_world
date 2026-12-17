---
id: chandas
name: Chandas
transliteration: Chandas
type: mathematics
era: "c. 300 BCE – present"
origin_places: []
key_figures: ["Piṅgala", "Virahāṅka", "Hemacandra"]
world_first: "First description of binary numbers in world history (Piṅgala, c. 300 BCE) — discovered while analyzing the rhythm of Vedic verse, 1,979 years before Leibniz"
connections: [mathematics, grammar, oral-tradition]
vedabase_refs: []
tagline: "Binary numbers, Pascal's triangle, and Fibonacci — all discovered in a treatise on poetry."
image: /images/topics/chandas.jpg
image_caption: "Twelfth-century Hoysala stone carving of a drummer at Hoysaleśvara Temple, Halebīḍu, Karnataka — rhythm and syllabic meter (chandas) structured both music and Vedic recitation. Ms Sarah Welch, CC BY-SA 4.0, Wikimedia Commons."
audio: https://upload.wikimedia.org/wikipedia/commons/1/1a/%E0%A4%AC%E0%A5%83%E0%A4%B9%E0%A4%A4%E0%A5%8D_%E0%A4%B8%E0%A4%BE%E0%A4%AE_Brihat_sama.ogg
draft: false
audio_credit: "Bṛhat Sāma — Puranastudy, CC BY-SA 4.0, via Wikimedia Commons"
---

# Chandas — Binary Numbers in Vedic Verse

In 300 BCE, a scholar named Piṅgala set out to catalogue all possible rhythmic patterns in Sanskrit verse. To solve the cataloguing problem, he needed a systematic notation. The notation he invented was a binary number system. Gottfried Leibniz would independently arrive at the same system in 1679 CE — 1,979 years later.

## What it is

*Chandas* is prosody — the study of meter — and one of the six Vedāṅgas (auxiliary disciplines of the Vedas). Every Vedic hymn is composed in a specific meter. Learning to recite the Vedas requires learning to recognize and reproduce those meters exactly. The *Chandaḥśāstra* of Piṅgala is the foundational text: a systematic classification of all Vedic and Sanskrit meters.

The mathematics emerged from the poetics. To answer the question "how many different rhythmic patterns are possible in a verse of *n* syllables?", Piṅgala needed to enumerate combinations of two types of syllable: *guru* (heavy, G) and *laghu* (light, L). These two symbols function as binary digits.

## The historical record

Piṅgala's *Chandaḥśāstra* (c. 300 BCE) contains, in a single text:

**Binary numbers** — the first systematic description in world history. A verse of *n* syllables has 2ⁿ possible patterns. Piṅgala describes the algorithm for generating and listing all of them, using G and L as the two states. Leibniz: 1679 CE.

**Pascal's triangle** — Piṅgala describes a triangular arrangement (*Meru-prastāra*) showing how many meter patterns contain each possible count of heavy syllables. Row by row, it is Pascal's triangle exactly. Blaise Pascal: 1654 CE.

**Fibonacci numbers** — The number of ways to fill a verse of *n* beats using 1-beat and 2-beat units follows the Fibonacci sequence. This was described explicitly by:
- Virahāṅka, c. 600 CE
- Gopāla, c. 1135 CE
- Hemacandra, c. 1150 CE — 52 years before Fibonacci (1202 CE)

**Combinatorics** — Piṅgala's *pratyaya* algorithm is the first systematic description of *nCr* (combinations) in world history.

**Fast exponentiation** — the squaring algorithm for computing powers of 2 that Piṅgala uses is identical to the *fast exponentiation* algorithm at the core of modern cryptography (RSA encryption).

## Why it happened here

Sanskrit poetry has a stricter metric structure than Greek or Latin verse. Each syllable must be either heavy or light; there are no ambiguous positions. This constraint makes Sanskrit meter a naturally binary system. The mathematician working with Vedic prosody was, unavoidably, working with binary logic.

This is the pattern throughout Vedic science: the mathematics emerged from real constraints, not abstract speculation. Grammar produced formal language theory. Astronomy produced trigonometry. Poetics produced binary numbers.

## The scholar who confirmed it

Kim Plofker, *Mathematics in India* (Princeton University Press, 2009) — the standard academic reference — treats Piṅgala's binary system in detail. George Gheverghese Joseph's *The Crest of the Peacock* (Princeton, 2011) makes the same material accessible to general readers.

## Connected knowledge

The *Chandaḥśāstra* connects the oral transmission of the Vedas (meter as error-correction), Pāṇini's grammar (the same formal precision applied to syllables and words), and the mathematical tradition that produced zero and trigonometry — a single thread of formalized analysis running through all of Vedic intellectual life.
