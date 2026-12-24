/* Guide texts by address. Import this only from the guide pages. */
import type { Localized } from '@/lib/types';
import { absFrpCarbon } from './abs-frp-carbon';
import { fittingWithTape } from './fitting-with-3m-tape';
import { frontSplitter } from './front-splitter';
import { spoilerDucktailWing } from './spoiler-ducktail-wing';
import { springsOrCoilovers } from './springs-or-coilovers';
import type { GuideText } from './types';
import { wheelOffset } from './wheel-offset-calculator';

export const guideTexts: Record<string, Localized<GuideText>> = {
  'front-splitter': frontSplitter,
  'abs-frp-carbon': absFrpCarbon,
  'spoiler-ducktail-wing': spoilerDucktailWing,
  'fitting-with-3m-tape': fittingWithTape,
  'wheel-offset-calculator': wheelOffset,
  'springs-or-coilovers': springsOrCoilovers,
};
