'use client';

/* Cart button for a set that is known when the page is built. */
import { Button } from '@/components/ui/Button';
import { CartIcon } from '@/components/ui/Icon';
import type { Parts } from '@/lib/configurator';
import type { Locale } from '@/i18n/config';
import { useAddSet } from './useAddSet';

export function AddSetButton({
  parts,
  locale,
  label,
}: {
  parts: Parts;
  locale: Locale;
  label: string;
}) {
  const addSet = useAddSet(locale);
  return (
    <Button size="lg" onClick={() => addSet(parts)} className="max-sm:w-full">
      <CartIcon className="size-5" />
      {label}
    </Button>
  );
}
