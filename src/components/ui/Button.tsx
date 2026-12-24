/*
 * Buttons and links that look like buttons, in one size scale: 36, 40 and 44 px.
 * On touch screens every size grows to at least 44 px.
 */
import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' | 'on-dark';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-text-on-brand hover:bg-accent-hover active:bg-accent-active',
  secondary:
    'border-border-default bg-surface text-text-primary hover:border-border-strong hover:bg-bg-subtle',
  ghost: 'text-text-secondary hover:bg-bg-muted hover:text-text-primary',
  /* The surface behind is navy in both themes, so colours skip the theme tokens. */
  'on-dark':
    'border-carbon-400 bg-transparent text-carbon-50 hover:border-carbon-50 hover:bg-carbon-900',
  /* Fixed in both themes: the --danger-text token lightens in dark mode. */
  danger: 'bg-danger-600 text-white hover:bg-danger-700',
  inverse: 'bg-bg-inverse text-text-inverse hover:opacity-90',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-9 px-3 text-sm pointer-coarse:min-h-11',
  md: 'min-h-10 px-4 text-sm pointer-coarse:min-h-11',
  lg: 'min-h-11 px-5 text-base',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps & ComponentPropsWithoutRef<'button'>;
type LinkButtonProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'href'>;

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cn('btn', variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

/** Link variant, visually identical, but semantically navigation. */
export function LinkButton({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  ...rest
}: LinkButtonProps) {
  return (
    <Link href={href} className={cn('btn', variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  );
}

/** Square button with an icon only. The label is spoken and shown as a tooltip. */
export function IconButton({
  label,
  className,
  children,
  type = 'button',
  ...rest
}: { label: string; children: ReactNode } & Omit<
  ComponentPropsWithoutRef<'button'>,
  'aria-label' | 'title'
>) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(iconButtonClass, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export const iconButtonClass =
  'inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md ' +
  'text-text-secondary transition-colors hover:bg-bg-muted hover:text-text-primary ' +
  'aria-expanded:bg-bg-muted aria-expanded:text-text-primary disabled:opacity-40 ' +
  'pointer-coarse:size-11';
