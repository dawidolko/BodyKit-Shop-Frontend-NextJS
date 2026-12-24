'use client';

/* Quantity stepper: two buttons around a field that also takes a typed number. */
import { MinusIcon, PlusIcon } from './Icon';

export function Quantity({
  value,
  onChange,
  min = 1,
  max = 99,
  label,
  decreaseLabel,
  increaseLabel,
  id,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  decreaseLabel: string;
  increaseLabel: string;
  id?: string;
}) {
  const button =
    'flex size-10 cursor-pointer items-center justify-center text-text-secondary transition-colors hover:bg-bg-muted hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:-outline-offset-2 pointer-coarse:size-11';
  return (
    <div className="inline-flex items-center overflow-hidden rounded-md border border-border-default bg-surface">
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={decreaseLabel}
      >
        <MinusIcon className="size-4" />
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        aria-label={label}
        value={value}
        onChange={(event) => {
          const parsed = Number.parseInt(event.target.value, 10);
          if (!Number.isNaN(parsed)) onChange(Math.min(max, Math.max(Math.max(1, min), parsed)));
        }}
        className="h-10 w-10 bg-transparent text-center text-[0.9375rem] font-semibold text-text-primary focus-visible:-outline-offset-2 pointer-coarse:h-11"
      />
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={increaseLabel}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}
