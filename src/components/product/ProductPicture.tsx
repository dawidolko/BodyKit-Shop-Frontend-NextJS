/* A picture of a product in a 4:3 frame: a photo, or the part drawn on a car. */
import { CarPicture } from '@/components/car/CarPicture';
import { Picture } from '@/components/ui/Picture';
import { coverDrawing, DRAWN } from '@/lib/covers';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ProductPicture({
  product,
  index = 0,
  alt = '',
  sizes,
  priority = false,
  preloaded = false,
  className,
}: {
  product: Product;
  index?: number;
  alt?: string;
  sizes: string;
  priority?: boolean;
  /** Once per page, on the largest picture. */
  preloaded?: boolean;
  className?: string;
}) {
  const image = product.images[index] ?? product.images[0]!;
  const drawing = image === DRAWN ? coverDrawing(product) : undefined;
  if (drawing) {
    return (
      <div className={cn('stage aspect-4/3 overflow-hidden [--horizon:80%]', className)}>
        <CarPicture drawing={drawing} alt={alt} eager={priority} />
      </div>
    );
  }
  return (
    <Picture
      name={image}
      alt={alt}
      ratio={4 / 3}
      sizes={sizes}
      priority={priority}
      preloaded={preloaded}
      className={cn('bg-bg-muted', className)}
    />
  );
}
