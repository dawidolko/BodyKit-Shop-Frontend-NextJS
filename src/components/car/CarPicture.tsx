/* A drawn car that does not change: an image file instead of hundreds of SVG elements. */
import { drawingName, type Drawing } from '@/lib/covers';
import { asset, cn } from '@/lib/utils';
import { views } from '@/lib/views';

export function CarPicture({
  drawing,
  alt = '',
  eager = false,
  className,
}: {
  drawing: Drawing;
  /** Empty when the text beside it already names the car and the parts. */
  alt?: string;
  eager?: boolean;
  className?: string;
}) {
  const [, , width, height] = views[drawing.view ?? 'whole'].split(' ').map(Number);
  return (
    <img
      src={asset(`/drawings/${drawingName(drawing)}.svg`)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={cn('block h-auto w-full', className)}
    />
  );
}
