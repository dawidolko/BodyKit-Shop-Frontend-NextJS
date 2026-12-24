/**
 * The answer to "does it fit my car?" on a product page. Without a chosen car it shows the finder
 * link instead of guessing.
 */
'use client';

import Link from 'next/link';
import { CarIcon, CheckIcon, CloseIcon, RulerIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { carLabel, fitsCar } from '@/lib/cars';
import { useMyCar } from '@/lib/my-car';
import type { Product } from '@/lib/types';

export function FitCheck({ product, locale }: { product: Product; locale: Locale }) {
  const dict = getDictionary(locale);
  const car = useMyCar();

  if (!car) {
    return (
      <p className="flex items-center gap-3 rounded-md bg-bg-muted px-4 py-3">
        <CarIcon className="size-6 shrink-0 text-text-secondary" />
        <Link href={localePath(locale, '/categories')} className="link font-semibold">
          {dict.finder.heading}
        </Link>
      </p>
    );
  }

  const fit = fitsCar(product, car);
  const label = carLabel(car);
  const answers = {
    listed: { Icon: CheckIcon, text: dict.finder.fitsYour(label), tone: 'text-success' },
    check: { Icon: RulerIcon, text: dict.finder.checkYour(label), tone: 'text-text-secondary' },
    no: { Icon: CloseIcon, text: dict.finder.noFit(label), tone: 'text-danger' },
  };
  const { Icon, text, tone } = answers[fit];

  return (
    <p className="flex items-center gap-3 rounded-md bg-bg-muted px-4 py-3 font-semibold">
      <Icon className={`size-6 shrink-0 ${tone}`} />
      {text}
    </p>
  );
}
