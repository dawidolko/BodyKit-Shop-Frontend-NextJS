/**
 * Status in words, with a dot in the colour of the state. The words carry the meaning, so the dot
 * is decorative. Used for stock and for orders, never for promotion.
 */
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'success' | 'muted' | 'danger';

const dots: Record<Tone, string> = {
  success: 'bg-success',
  muted: 'bg-border-default',
  danger: 'bg-danger',
};

export function Status({
  children,
  tone = 'muted',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-sm text-text-secondary', className)}>
      <span aria-hidden="true" className={cn('size-2 shrink-0 rounded-full', dots[tone])} />
      {children}
    </span>
  );
}
