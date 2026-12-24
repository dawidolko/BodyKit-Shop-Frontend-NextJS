/**
 * Buttons and links that look like buttons. One height, one shape, three voices: red for the main
 * action of a screen, an outline for the second one and plain text for the rest. Pass `arrow` when
 * the button leads to another page.
 */
import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { ArrowRightIcon } from './Icon';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border-border-strong text-text-primary hover:bg-text-primary hover:text-bg-base',
  ghost: 'px-3 text-text-secondary hover:bg-bg-muted hover:text-text-primary',
};

type CommonProps = {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps & ComponentPropsWithoutRef<'button'>;
type LinkButtonProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'href'>;

const Arrow = () => <ArrowRightIcon className="btn-arrow size-5" />;

export function Button({
  variant = 'primary',
  arrow = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cn('btn', variants[variant], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

export function LinkButton({
  variant = 'primary',
  arrow = false,
  className,
  children,
  href,
  ...rest
}: LinkButtonProps) {
  return (
    <Link href={href} className={cn('btn', variants[variant], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}
