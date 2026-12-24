/* Rules of the order and contact forms. Pure functions, so they are covered by tests. */

export type Rule = 'required' | 'email' | 'phone' | 'postalCode' | 'taxId' | 'message';

export const MIN_MESSAGE = 20;

const patterns: Partial<Record<Rule, RegExp>> = {
  email: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i,
  phone: /^(\+48\s?)?(\d[\s-]?){8}\d$/,
  postalCode: /^\d{2}-\d{3}$/,
};

/** Name of the broken rule, or undefined when the value is fine. */
export function check(value: string, rule: Rule, required = true): Rule | undefined {
  const text = value.trim();
  if (!text) return required ? 'required' : undefined;
  if (rule === 'message') return text.length < MIN_MESSAGE ? 'message' : undefined;
  if (rule === 'taxId') return isTaxId(text) ? undefined : 'taxId';
  const pattern = patterns[rule];
  return pattern && !pattern.test(text) ? rule : undefined;
}

/** Polish tax number: ten digits, the last one is a weighted checksum of the others. */
function isTaxId(text: string): boolean {
  const digits = text.replace(/[\s-]/g, '');
  if (!/^\d{10}$/.test(digits)) return false;
  const weights = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const sum = weights.reduce((total, weight, index) => total + weight * Number(digits[index]), 0);
  return sum % 11 === Number(digits[9]);
}
