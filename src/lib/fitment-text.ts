/**
 * Fitment rows as text. Makes and models are brand names and stay as they are; the universal rows
 * are plain words, so they are translated here.
 */
import type { Locale } from '@/i18n/config';
import { UNIVERSAL } from './cars';
import type { Fitment, Product } from './types';

const polish: Record<string, string> = {
  [UNIVERSAL]: 'Uniwersalne',
  'Workshop fitting': 'montaż w warsztacie',
  'Flat or slightly curved boot lid': 'płaska lub lekko wygięta klapa',
  'By PCD and hub bore': 'według rozstawu śrub i piasty',
  'Tips 54-70 mm': 'końcówki 54-70 mm',
  'Cut to size': 'przycięcie na wymiar',
  all: 'wszystkie',
};

export const fitText = (text: string, locale: Locale): string =>
  locale === 'pl' ? (polish[text] ?? text) : text;

export function fitmentLine(product: Pick<Product, 'fitment'>, locale: Locale): string {
  const byMake = new Map<string, string[]>();
  for (const fit of product.fitment as Fitment[]) {
    const models = byMake.get(fit.make) ?? [];
    byMake.set(fit.make, [...models, fitText(fit.model, locale)]);
  }
  return [...byMake]
    .map(([make, models]) =>
      make === UNIVERSAL
        ? `${fitText(make, locale)}: ${models.join(', ')}`
        : `${make} ${models.join(', ')}`,
    )
    .join(' / ');
}
