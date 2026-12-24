/*
 * Label, control, hint and error of a form field, wired together by id, and the plain
 * text controls. The select has its own file.
 */
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type FieldWrapperProps = {
  label: string;
  htmlFor: string;
  /** Error message - linked to the field through aria-describedby. */
  error?: string;
  hint?: string;
  required?: boolean;
  /**
   * Screen-reader-only text appended after the required marker. The asterisk
   * alone is not announced meaningfully, so the wording has to be translatable.
   */
  requiredLabel?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Label + control + hint/error, wired together by id.
 * The error carries role="alert", so a screen reader announces it as soon as
 * it appears.
 */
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
      <label
        id={`${htmlFor}-label`}
        htmlFor={htmlFor}
        className="text-sm font-semibold text-text-primary"
      >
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
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="text-sm text-text-muted">
          {hint}
        </p>
      )}
      {children}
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
  return <input className={cn('control h-11 px-3.5', className)} {...rest} />;
}

export function Textarea({ className, ...rest }: ComponentPropsWithoutRef<'textarea'>) {
  return (
    <textarea className={cn('control min-h-32 resize-y px-3.5 py-2.5', className)} {...rest} />
  );
}

/** Checkbox with a label - the whole row is clickable. */
export function Checkbox({
  label,
  id,
  className,
  ...rest
}: { label: ReactNode } & ComponentPropsWithoutRef<'input'>) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <input type="checkbox" id={id} className="tick focus-ring mt-0.5" {...rest} />
      <label
        htmlFor={id}
        className="cursor-pointer text-sm leading-relaxed text-text-secondary pointer-coarse:-my-2.5 pointer-coarse:min-h-11 pointer-coarse:py-2.5"
      >
        {label}
      </label>
    </div>
  );
}
