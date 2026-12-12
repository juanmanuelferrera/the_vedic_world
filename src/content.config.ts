import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ── Places ────────────────────────────────────────────────────────────────────
const places = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/places' }),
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
      'transmission-site',
      'archaeological',
      'ashrama',
      'epic-site',
      'epic-city',
    ]),
    era:              z.string(),
    coordinates:      z.tuple([z.number(), z.number()]).optional(), // [lng, lat]
    region:           z.enum(['india', 'southeast-asia', 'west']),
    disciplines:      z.array(z.string()).default([]),
    people:           z.array(z.string()).default([]),
    connections:      z.array(z.string()).default([]),
    vedabase_refs:    z.array(z.string()).default([]),
    tagline:          z.string(),
    tagline_es:       z.string().optional(),
    image:            z.string().optional(),
    image_caption:    z.string().optional(),
    image_position:   z.string().optional(),
    draft:            z.boolean().default(false),
  }),
});

// ── Disciplines ───────────────────────────────────────────────────────────────
const disciplines = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/disciplines' }),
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
    origin_places:    z.array(z.string()).default([]),
    key_figures:      z.array(z.string()).default([]),
    world_first:      z.string().optional(),
    connections:      z.array(z.string()).default([]),
    vedabase_refs:    z.array(z.string()).default([]),
    tagline:          z.string(),
    tagline_es:       z.string().optional(),
    image:            z.string().optional(),
    image_caption:    z.string().optional(),
    image_position:   z.string().optional(),
    audio:            z.string().url().optional(),
    audio_credit:     z.string().optional(),
    draft:            z.boolean().default(false),
  }),
});

// ── People ────────────────────────────────────────────────────────────────────
const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    id:               z.string(),
    name:             z.string(),
    transliteration:  z.string().optional(),
    dates:            z.string(),
    also_known_as:    z.array(z.string()).default([]),
    places:           z.array(z.string()).default([]),
    disciplines:      z.array(z.string()).default([]),
    works: z.array(z.union([
      z.string(),
      z.object({
        title:        z.string(),
        date:         z.string().optional(),
        description:  z.string().optional(),
      }),
    ])).default([]),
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
  loader: glob({ pattern: '**/*.md', base: './src/content/dialogues' }),
  schema: z.object({
    id:               z.string(),
    name:             z.string(),
    dates:            z.string(),
    tradition:        z.string(),
    central_question: z.string(),
    vedic_concept:    z.string(),
    connections:      z.array(z.string()).default([]),
    tagline:          z.string(),
    tagline_es:       z.string().optional(),
    image:            z.string().optional(),
    image_caption:    z.string().optional(),
    image_position:   z.string().optional(),
    draft:            z.boolean().default(false),
  }),
});

export const collections = { places, disciplines, people, dialogues };
