/* List of form errors that takes the focus after a failed submit. Links lead to the fields. */
import type { Ref } from 'react';

export function ErrorSummary({
  title,
  errors,
  ref,
}: {
  title: string;
  errors: { id: string; label: string; message: string }[];
  ref: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="rounded-md border border-danger bg-surface p-4 outline-none"
    >
      <p className="font-bold text-danger">{title}</p>
      <ul className="mt-1.5">
        {errors.map((error) => (
          <li key={error.id}>
            <a
              href={`#${error.id}`}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(error.id)?.focus();
              }}
              className="inline-flex min-h-8 items-center text-[0.9375rem] text-text-secondary underline underline-offset-2 hover:text-text-primary pointer-coarse:min-h-11"
            >
              {error.label}: {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
