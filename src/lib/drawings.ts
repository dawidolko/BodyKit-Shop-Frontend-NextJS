/*
 * Drawn cars that never change after the build: sets, car pages, guides and parts shown
 * on a car. Each one becomes an SVG file of its own, so a page with ten cars stays light
 * and the browser fetches only the drawings that come into view.
 */
import { guideTexts } from '@/content/guide-texts';
import { guides } from '@/content/guides';
import {
  cars,
  cleanParts,
  firstVariant,
  fitsCar,
  getSlot,
  readySets,
  starterBuild,
  type Build,
  type CarModel,
} from './configurator';
import { coverDrawing, drawingName, type Drawing } from './covers';
import { products } from './products';
import type { Product } from './types';

/** Up to four cars a part is drawn on, the page of the part shows them. */
export function carsForPart(product: Product): { car: CarModel; build: Build }[] {
  const slot = getSlot(product.slug);
  if (!slot) return [];
  return cars
    .filter((car) => fitsCar(product, car))
    .slice(0, 4)
    .map((car) => ({
      car,
      build: {
        car: car.slug,
        paint: starterBuild(car).paint,
        parts: cleanParts(car, { [slot]: firstVariant(product).id }),
      },
    }));
}

/** Every drawing the pages ask for, by file name. */
export function allDrawings(): Map<string, Drawing> {
  const figures = Object.values(guideTexts).flatMap((text) =>
    text.en.sections.flatMap((section) =>
      section.blocks.flatMap((block) =>
        typeof block === 'object' && 'figures' in block
          ? block.figures.map(({ build, view }) => ({ ...build, view }))
          : [],
      ),
    ),
  );
  const drawings: Drawing[] = [
    ...readySets,
    ...cars.map(starterBuild),
    ...guides.flatMap((guide) => [guide.build, { ...guide.build, view: guide.view }]),
    ...figures,
    ...products.flatMap((product) => carsForPart(product).map(({ build }) => build)),
    ...products.flatMap((product) => coverDrawing(product) ?? []),
  ];
  return new Map(drawings.map((drawing) => [drawingName(drawing), drawing]));
}
