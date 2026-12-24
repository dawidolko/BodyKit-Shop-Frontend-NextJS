/* Small label on a product: a state in one word, never decoration. */
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeTone = 'accent' | 'neutral' | 'success' | 'danger' | 'outline' | 'on-image';

const tones: Record<BadgeTone, string> = {
  accent: 'bg-accent text-text-on-brand',
  neutral: 'bg-bg-muted text-text-secondary',
  success: 'bg-bg-muted text-success',
  danger: 'bg-danger-600 text-white',
  outline: 'border border-border-default text-text-secondary',
  /* A photo can be light or dark, so the badge brings its own solid surface. */
  'on-image': 'bg-white text-carbon-950',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-[0.8125rem] font-semibold leading-5',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
