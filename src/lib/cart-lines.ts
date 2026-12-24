/* What can happen to the lines of a cart. Pure functions, so they are covered by tests. */
import { getProduct } from './products';
import type { CartLine } from './types';

export const MAX_QUANTITY = 99;

export type CartAction =
  | { type: 'add'; line: CartLine }
  | { type: 'remove'; productSlug: string; variantId: string }
  | { type: 'setQuantity'; productSlug: string; variantId: string; quantity: number }
  | { type: 'clear' }
  | { type: 'hydrate'; lines: CartLine[] };

export function changeCart(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'hydrate':
      return action.lines;

    case 'add': {
      const existing = state.find(
        (line) =>
          line.productSlug === action.line.productSlug && line.variantId === action.line.variantId,
      );
      if (existing) {
        return state.map((line) =>
          line === existing
            ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + action.line.quantity) }
            : line,
        );
      }
      return [...state, action.line];
    }

    case 'remove':
      return state.filter(
        (line) => !(line.productSlug === action.productSlug && line.variantId === action.variantId),
      );

    case 'setQuantity': {
      if (action.quantity <= 0) {
        return state.filter(
          (line) =>
            !(line.productSlug === action.productSlug && line.variantId === action.variantId),
        );
      }
      return state.map((line) =>
        line.productSlug === action.productSlug && line.variantId === action.variantId
          ? { ...line, quantity: Math.min(MAX_QUANTITY, action.quantity) }
          : line,
      );
    }

    case 'clear':
      return [];
  }
}

/** Reads stored lines and drops broken ones and parts that left the catalogue. */
export function parseCart(stored: string | null): CartLine[] {
  if (!stored) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return parsed.flatMap((line: Partial<CartLine> | null) => {
    const { productSlug = '', variantId = '', quantity } = line ?? {};
    const known = getProduct(productSlug)?.variants.some((variant) => variant.id === variantId);
    if (!known || !Number.isInteger(quantity) || quantity! < 1) return [];
    return [{ productSlug, variantId, quantity: Math.min(MAX_QUANTITY, quantity!) }];
  });
}
