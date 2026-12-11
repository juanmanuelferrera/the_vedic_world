import { defineCollection, z } from 'astro:content';

// ── Places ────────────────────────────────────────────────────────────────────
const places = defineCollection({
  type: 'content',
  schema: z.object({
    id:               z.string(),
    name:             z.string(),
    transliteration:  z.string().optional(),
    type: z.enum([
      'sacred-city',
      'university',
      'battlefield',
      'capital',
      'transmission-point',
      'archaeological',
      'ashrama',
    ]),
    era:              z.string(),
    coordinates:      z.tuple([z.number(), z.number()]).optional(), // [lng, lat]
    region:           z.enum(['india', 'southeast-asia', 'west']),
    disciplines:      z.array(z.string()).default([]),  // discipline ids
    people:           z.array(z.string()).default([]),  // people ids
    connections:      z.array(z.string()).default([]),  // place ids
    vedabase_refs:    z.array(z.string()).default([]),  // e.g. "SB 7.14.30"
    tagline:          z.string(),
    tagline_es:       z.string().optional(),
    image:            z.string().optional(),  // path: /images/topics/[id].jpg
    image_caption:    z.string().optional(),
    image_position:   z.string().optional(),  // CSS object-position, e.g. "center top"
    draft:            z.boolean().default(false),
  }),
});

// ── Disciplines ───────────────────────────────────────────────────────────────
const disciplines = defineCollection({
  type: 'content',
  schema: z.object({
    id:               z.string(),
    name:             z.string(),
    transliteration:  z.string().optional(),
    type: z.enum([
      'science',
      'art',
      'philosophy',
      'language',
      'social-system',
      'mathematics',
      'cosmology',
    ]),
    era:              z.string(),
    origin_places:    z.array(z.string()).default([]),  // place ids
    key_figures:      z.array(z.string()).default([]),  // people ids
    world_first:      z.string().optional(),            // "First X in world history"
    connections:      z.array(z.string()).default([]),  // discipline ids
    vedabase_refs:    z.array(z.string()).default([]),
    tagline:          z.string(),
    tagline_es:       z.string().optional(),
    image:            z.string().optional(),
    image_caption:    z.string().optional(),
    image_position:   z.string().optional(),
    audio:            z.string().url().optional(),
    draft:            z.boolean().default(false),
  }),
});

// ── People ────────────────────────────────────────────────────────────────────
const people = defineCollection({
  type: 'content',
  schema: z.object({
    id:               z.string(),
    name:             z.string(),
    transliteration:  z.string().optional(),
    dates:            z.string(),
    also_known_as:    z.array(z.string()).default([]),
    places:           z.array(z.string()).default([]),      // place ids
    disciplines:      z.array(z.string()).default([]),      // discipline ids
    works:            z.array(z.string()).default([]),
    vedabase_refs:    z.array(z.string()).default([]),
    tagline:          z.string(),
    tagline_es:       z.string().optional(),
    image:            z.string().optional(),
    image_caption:    z.string().optional(),
    image_position:   z.string().optional(),
    draft:            z.boolean().default(false),
  }),
});

// ── Dialogues ─────────────────────────────────────────────────────────────────
const dialogues = defineCollection({
  type: 'content',
  schema: z.object({
    id:               z.string(),
    name:             z.string(),
    dates:            z.string(),
    tradition:        z.string(),
    central_question: z.string(),
    vedic_concept:    z.string(),
    connections:      z.array(z.string()).default([]),
    tagline:          z.string(),
    draft:            z.boolean().default(false),
  }),
});

export const collections = { places, disciplines, people, dialogues };
