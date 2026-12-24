/**
 * Minus, amount, plus. With `inputId` the amount is a number field that can be typed into (the
 * product page); without it the amount is text (the cart, where every line has its own stepper).
 */
import { cn } from '@/lib/utils';

const button =
  'flex size-12 items-center justify-center text-xl text-text-primary transition-colors hover:bg-bg-muted disabled:opacity-40 focus-visible:-outline-offset-2';
const amount = 'flex h-12 w-12 items-center justify-center text-center font-semibold tabular-nums';

export function Stepper({
  value,
  min = 1,
  onChange,
  decreaseLabel,
  increaseLabel,
  amountLabel,
  inputId,
  className,
}: {
  value: number;
  min?: number;
  onChange: (value: number) => void;
  decreaseLabel: string;
  increaseLabel: string;
  amountLabel?: string;
  inputId?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-md border border-border-default bg-surface',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={decreaseLabel}
        className={button}
      >
        −
      </button>
      {inputId ? (
        <input
          id={inputId}
          type="number"
          min={min}
          max={99}
          value={value}
          onChange={(event) => {
            const typed = Number.parseInt(event.target.value, 10);
            onChange(Number.isNaN(typed) ? min : Math.min(99, Math.max(min, typed)));
          }}
          className={cn(
            amount,
            'bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none',
          )}
        />
      ) : (
        <span role="status" aria-label={amountLabel} className={amount}>
          {value}
        </span>
      )}
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= 99}
        aria-label={increaseLabel}
        className={button}
      >
        +
      </button>
    </div>
  );
}
