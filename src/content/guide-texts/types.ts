/* Building blocks of a guide. Plain data, so both languages share one layout. */
import type { Build } from '@/lib/configurator';
import type { View } from '@/lib/views';

export type Figure = { build: Pick<Build, 'car' | 'paint' | 'parts'>; view: View; caption: string };

export type Block =
  | string
  | { list: string[] }
  | { steps: { title: string; text: string }[] }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { figures: Figure[] }
  | { tool: 'offset' };

export type GuideText = {
  sections: { id: string; heading: string; blocks: Block[] }[];
  faq: { q: string; a: string }[];
};
