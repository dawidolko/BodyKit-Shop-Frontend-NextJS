/**
 * Shapes of the catalogue and the cart. Money is in grosz, as integers, to avoid rounding errors.
 * Dispatch time is in business days. Makes and models are brand names and are not translated.
 */
import type { Locale } from '@/i18n/config';

export type Localized<T = string> = Record<Locale, T>;

export type Material = 'abs' | 'carbon' | 'frp' | 'pu' | 'aluminium' | 'steel';

export type Finish =
  | 'gloss-black'
  | 'matte-black'
  | 'carbon-gloss'
  | 'carbon-matte'
  | 'primed'
  | 'polished'
  | 'galvanised'
  | 'powder-coated';

export type Category = {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  image: string;
};

export type ProductVariant = {
  id: string;
  material: Material;
  finish: Finish;
  priceDelta: number;
  inStock: boolean;
};

export type Fitment = {
  make: string;
  model: string;
  years: string;
};

export type Spec = {
  label: Localized;
  value: Localized;
};

export type Product = {
  slug: string;
  name: Localized;
  categorySlug: string;
  price: number;
  shortDescription: Localized;
  description: Localized;
  fitment: Fitment[];
  images: string[];
  variants: ProductVariant[];
  specs: Spec[];
  included: Localized<string[]>;
  shippingDays: number;
};

export type CartLine = {
  productSlug: string;
  variantId: string;
  quantity: number;
};

export type CartLineDetailed = CartLine & {
  product: Product;
  variant: ProductVariant;
  unitPrice: number;
  lineTotal: number;
};
