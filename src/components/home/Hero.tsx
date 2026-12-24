/**
 * The first screen: the wordmark across the page with a car standing in front of it, and the car
 * finder on the black band the car stands behind.
 *
 * The photo is cut on its left and lower side, so it always touches the left edge of the screen
 * and the band always covers its lower one. On a phone the word breaks into two lines and the car
 * is wider than the screen, which keeps the headlight and the wheel large. The h1 is the sentence
 * on the band; the wordmark is a picture and is hidden from screen readers.
 */
import { preload } from 'react-dom';
import { wordmark } from '@/components/brand/wordmark';
import { CarFinder } from '@/components/car/CarFinder';
import type { Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { asset } from '@/lib/utils';

const widths = [800, 1200, 1774];
const sizes = '(min-width: 768px) 100vw, 170vw';
const srcSet = (extension: string) =>
  widths.map((width) => `${asset(`/images/hero-car-${width}.${extension}`)} ${width}w`).join(', ');

function HeroCar() {
  preload(asset('/images/hero-car-1774.avif'), {
    as: 'image',
    type: 'image/avif',
    imageSrcSet: srcSet('avif'),
    imageSizes: sizes,
    fetchPriority: 'high',
  });

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={asset('/images/hero-car-1774.webp')}
        alt=""
        width={1774}
        height={592}
        fetchPriority="high"
        className="relative -mt-[12vw] -mb-px ml-[-66vw] block h-auto w-[170vw] max-w-none md:-mt-[7.2vw] md:ml-[-0.4vw] md:w-[100.8vw]"
      />
    </picture>
  );
}

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden">
      <div className="container-page pt-6 md:pt-10">
        <svg
          viewBox={`0 0 ${wordmark.width} ${wordmark.height}`}
          aria-hidden="true"
          overflow="visible"
          className="hidden w-full md:block"
        >
          <path d={wordmark.body} fill="currentColor" />
          <path d={wordmark.slash} className="fill-accent-mark" />
          <path
            d={wordmark.kit}
            transform={`translate(${wordmark.kitOffset} 0)`}
            fill="currentColor"
          />
        </svg>
        <svg
          viewBox={`0 0 ${wordmark.bodyWidth} 210`}
          aria-hidden="true"
          overflow="visible"
          className="w-full md:hidden"
        >
          <path d={wordmark.body} fill="currentColor" />
          <path d="M26 110h16l-28 100h-16z" className="fill-accent-mark" />
          <path d={wordmark.kit} transform="translate(58 110)" fill="currentColor" />
        </svg>
      </div>
      <HeroCar />

      <div className="ink twill relative">
        <div className="container-page grid gap-x-16 gap-y-7 py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-end lg:py-12">
          <h1 id="hero-heading" className="type-title max-w-[16ch]">
            {dict.home.headline}
          </h1>
          <CarFinder locale={locale} id="hero-car" />
        </div>
      </div>
    </section>
  );
}
