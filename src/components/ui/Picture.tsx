/**
 * A photo as AVIF and WebP with a tiny blurred placeholder.
 *
 * A static export has no image server, so the sizes are built ahead by scripts/optimize-images.mjs
 * and scripts/crop-photos.mjs. The width list comes from their manifest, which keeps the srcset
 * from naming a file that does not exist. `ratio` overrides the shape of the frame (0 lets the
 * parent decide), `preloaded` adds a preload hint and belongs on one image of a page, the one
 * expected to be the largest paint. An empty `alt` marks a decorative photo.
 */
import { preload } from 'react-dom';
import { asset, cn } from '@/lib/utils';
import manifest from '@/lib/image-manifest.json';

type ManifestEntry = { blur: string; widths: number[]; ratio: number };

const images = manifest as Record<string, ManifestEntry>;

type PictureProps = {
  name: string;
  alt: string;
  ratio?: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  preloaded?: boolean;
};

export function Picture({
  name,
  alt,
  ratio,
  sizes = '100vw',
  className,
  imgClassName,
  priority = false,
  preloaded = false,
}: PictureProps) {
  const entry = images[name];
  if (!entry) {
    return (
      <div
        className={cn('block bg-bg-muted', className)}
        style={ratio === 0 ? undefined : { aspectRatio: ratio ?? 1 }}
        aria-hidden={alt === '' ? true : undefined}
        role={alt === '' ? undefined : 'img'}
        aria-label={alt || undefined}
      />
    );
  }

  const displayRatio = ratio ?? entry.ratio;
  const largest = entry.widths[entry.widths.length - 1]!;

  const srcSet = (extension: string) =>
    entry.widths
      .map((width) => `${asset(`/images/${name}-${width}.${extension}`)} ${width}w`)
      .join(', ');

  if (preloaded) {
    preload(asset(`/images/${name}-${largest}.avif`), {
      as: 'image',
      type: 'image/avif',
      imageSrcSet: srcSet('avif'),
      imageSizes: sizes,
      fetchPriority: 'high',
    });
  }

  return (
    <picture
      className={cn('block overflow-hidden', className)}
      style={displayRatio ? { aspectRatio: displayRatio } : undefined}
    >
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={asset(`/images/${name}-${largest}.webp`)}
        alt={alt}
        width={largest}
        height={Math.round(largest / entry.ratio)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={cn('h-full w-full object-cover', imgClassName)}
        style={{
          backgroundImage: `url("${entry.blur}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
    </picture>
  );
}
