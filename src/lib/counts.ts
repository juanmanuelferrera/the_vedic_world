// Published articles (drafts excluded), counted at build time, so the numbers
// on Home and About follow the content without editing any page.
import { getCollection } from 'astro:content';

export async function articleCount(): Promise<number> {
  let n = 0;
  for (const c of ['places', 'disciplines', 'people', 'dialogues'] as const) {
    n += (await getCollection(c)).filter(e => !e.data.draft).length;
  }
  return n;
}
