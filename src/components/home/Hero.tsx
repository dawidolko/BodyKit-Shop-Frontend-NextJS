/**
 * The first screen: a rounded panel with the headline above the bonnet of a car, and the car
 * finder on a card that overlaps its lower edge.
 *
 * The photo is cut on its left and lower side, so it always touches those two edges of the panel.
 * The headline stands in the empty corner over the bonnet and the roof rises beside it. On a phone
 * the car is wider than the panel, which keeps the headlight and the wheel large.
 */
import { preload } from 'react-dom';
import { CarFinder } from '@/components/car/CarFinder';
import type { Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { asset } from '@/lib/utils';

const widths = [800, 1200, 1774];
const sizes = '(min-width: 1376px) 81rem, (min-width: 768px) 96vw, 165vw';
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
        className="mt-1 -mb-px ml-[-66vw] block h-auto w-[165vw] max-w-none md:mt-0 lg:-mt-[clamp(3rem,6.6vw,6rem)] md:-ml-px md:w-[calc(100%+2px)]"
      />
    </picture>
  );
}

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="hero-heading" className="container-page pt-4 md:pt-5">
      <div className="overflow-hidden rounded-xl bg-bg-muted">
        <div className="relative z-10 px-5 pt-7 md:px-10 md:pt-10">
          <h1 id="hero-heading" className="type-word max-w-[23ch]">
            {dict.home.headline}
          </h1>
          <p className="mt-3 max-w-[38ch] text-(length:--text-lead) text-text-secondary">
            {dict.home.heroLead}
          </p>
        </div>
        <HeroCar />
      </div>
      <div className="relative z-10 mx-3 -mt-6 rounded-lg bg-surface p-4 shadow-panel sm:p-6 md:mx-10 md:-mt-12">
        <CarFinder locale={locale} id="hero-car" />
      </div>
    </section>
  );
}
