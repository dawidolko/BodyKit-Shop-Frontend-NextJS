/*
 * Drawn covers of products and the names of drawing files.
 *
 * Several parts have no photo that really shows them. Such a part is drawn on a car, close
 * up, and the entry "drawn" stands in its list of images in place of a photo name.
 */
import { cleanParts, firstVariant, getCar, getSlot, slots, type Build } from './configurator';
import type { Product } from './types';
import type { View } from './views';

export type Drawing = Build & { view?: View };

export const DRAWN = 'drawn';

/** File name of a drawing: toyota-gr86_red_gtw-v1_tail */
export function drawingName({ car, paint, parts, view = 'whole' }: Drawing): string {
  const ids = slots.flatMap((slot) => parts[slot] ?? []).join('.') || 'stock';
  return `${car}_${paint}_${ids}_${view}`;
}

const scenes: Record<string, [car: string, paint: Build['paint'], view: View]> = {
  'street-gt-front-splitter': ['volkswagen-golf-7-8', 'silver', 'coverNose'],
  'track-lip-aero-splitter': ['subaru-brz-zd8', 'blue', 'coverNose'],
  'aero-fin-canards': ['toyota-gr86', 'white', 'coverNose'],
  'ducktail-classic-spoiler': ['audi-a3-8v-8y', 'red', 'coverTail'],
  'slim-spoiler-overlay': ['bmw-3-series-g20', 'white', 'coverTail'],
  'gt-wing-1400': ['toyota-gr86', 'yellow', 'coverTail'],
  'race-fin-rear-diffuser': ['audi-a4-b9', 'silver', 'coverTail'],
  'vortex-carbon-diffuser': ['bmw-4-series-g22', 'yellow', 'coverTail'],
  'street-line-side-skirts': ['volkswagen-golf-7-8', 'red', 'coverSill'],
  'widebody-flare-kit': ['toyota-gr86', 'white', 'coverWheel'],
  'rs01-forged-wheels-19': ['audi-a4-b9', 'silver', 'coverWheel'],
  'sport-304-catback-exhaust': ['bmw-3-series-g20', 'graphite', 'coverTail'],
  'carbon-101-exhaust-tips': ['mercedes-c-class-w205', 'green', 'coverTail'],
  'street-comfort-coilovers': ['volkswagen-golf-7-8', 'blue', 'coverWheel'],
  'sport-lowering-springs-35': ['bmw-3-series-g20', 'red', 'coverWheel'],
  'carbon-mirror-caps': ['bmw-4-series-g22', 'blue', 'coverMirror'],
  'carbon-led-door-sills': ['mercedes-c-class-w205', 'silver', 'coverSill'],
};

/** Close-up of a part on a car that can take it. */
export function coverDrawing(product: Product): Drawing | undefined {
  const scene = scenes[product.slug];
  if (!scene) return undefined;
  const [slug, paint, view] = scene;
  const car = getCar(slug)!;
  const slot = getSlot(product.slug);
  const parts = slot ? cleanParts(car, { [slot]: firstVariant(product).id }) : {};
  return { car: slug, paint, parts, view };
}
