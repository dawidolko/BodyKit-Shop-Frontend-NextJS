'use client';

/* Body colours as real radio buttons that look like paint samples. */
import { paints, type PaintId } from '@/lib/configurator';
import { cn, t } from '@/lib/utils';
import type { Locale } from '@/i18n/config';

export function PaintPicker({
  value,
  onChange,
  label,
  locale,
  name,
  className,
}: {
  value: PaintId;
  onChange: (paint: PaintId) => void;
  label: string;
  locale: Locale;
  name: string;
  className?: string;
}) {
  return (
    <fieldset className={cn('min-w-0', className)}>
      <legend className="sr-only">{label}</legend>
      <div className="flex">
        {paints.map((paint) => (
          <label
            key={paint.id}
            title={t(paint.name, locale)}
            className="grid size-9 max-[22rem]:w-9! cursor-pointer place-items-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-(--focus-ring) pointer-coarse:h-11 pointer-coarse:w-[2.625rem]"
          >
            <input
              type="radio"
              name={name}
              value={paint.id}
              checked={paint.id === value}
              onChange={() => onChange(paint.id)}
              className="sr-only"
            />
            <span className="sr-only">{t(paint.name, locale)}</span>
            <span
              aria-hidden="true"
              style={{ backgroundColor: paint.hex }}
              className={cn(
                'size-7 rounded-full border-2 border-white shadow-sm outline-2 transition-[outline-color]',
                paint.id === value
                  ? 'outline-(--text-primary)'
                  : 'outline-(--border-default)/40 hover:outline-(--border-default)',
              )}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
