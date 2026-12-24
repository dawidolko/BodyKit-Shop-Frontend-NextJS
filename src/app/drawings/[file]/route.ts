/* Writes every fixed drawing of a car as a static SVG file at build time. */
import { createElement } from 'react';
import { Car } from '@/components/car/Car';
import { drawnParts, getCar, getPaint } from '@/lib/configurator';
import { allDrawings } from '@/lib/drawings';
import { views } from '@/lib/views';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [...allDrawings().keys()].map((name) => ({ file: `${name}.svg` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const drawing = allDrawings().get(file.replace(/\.svg$/, ''));
  if (!drawing) return new Response('Not found', { status: 404 });
  /* Next.js refuses a static import of this module in the app folder. */
  const { renderToStaticMarkup } = await import('react-dom/server');
  const view = views[drawing.view ?? 'whole'];
  const [, , width, height] = view.split(' ');
  const svg = renderToStaticMarkup(
    createElement(Car, {
      shape: getCar(drawing.car)!.shape,
      paint: getPaint(drawing.paint).hex,
      parts: drawnParts(drawing.parts),
      uid: 'c',
      view,
    }),
  )
    .replace(
      '<svg ',
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" `,
    )
    .replace('>', '><style>.car-paint{fill:var(--paint)}</style>');
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
