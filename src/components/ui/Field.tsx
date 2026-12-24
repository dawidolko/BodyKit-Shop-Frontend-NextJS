/**
 * Form controls. Field wires a label, a hint and an error to its control by id, and the error
 * carries role="alert", so a screen reader says it as soon as it appears. The asterisk alone is
 * not announced in a useful way, so `requiredLabel` adds the translated words.
 */
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { ChevronDownIcon } from './Icon';
import { cn } from '@/lib/utils';

const controlBase =
  'w-full rounded-md border border-border-default bg-surface px-3.5 text-base text-text-primary ' +
  'placeholder:text-text-muted transition-colors duration-150 hover:border-border-strong ' +
  'disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-danger';

type FieldWrapperProps = {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  requiredLabel?: string;
  children: ReactNode;
  className?: string;
};

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  requiredLabel,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-text-primary">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="ml-1 text-danger">
              *
            </span>
            {requiredLabel && <span className="sr-only"> {requiredLabel}</span>}
          </>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="text-sm text-text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="flex items-center gap-1 text-sm font-medium text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...rest }: ComponentPropsWithoutRef<'input'>) {
  return <input className={cn(controlBase, 'h-12', className)} {...rest} />;
}

export function Textarea({ className, ...rest }: ComponentPropsWithoutRef<'textarea'>) {
  return <textarea className={cn(controlBase, 'min-h-32 resize-y py-3', className)} {...rest} />;
}

export function Select({ className, children, ...rest }: ComponentPropsWithoutRef<'select'>) {
  return (
    <span className="relative block">
      <select className={cn(controlBase, 'h-12 appearance-none pr-11', className)} {...rest}>
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-3.5 size-5 text-text-muted" />
    </span>
  );
}

export function Checkbox({
  label,
  id,
  className,
  ...rest
}: { label: ReactNode } & ComponentPropsWithoutRef<'input'>) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <input type="checkbox" id={id} className="mt-0.5 size-5 shrink-0 accent-accent" {...rest} />
      <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-text-secondary">
        {label}
      </label>
    </div>
  );
}
