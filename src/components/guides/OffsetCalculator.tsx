'use client';

/* Wheel offset calculator: two wheels in, two movements out, with a drawing to scale. */
import { useState } from 'react';
import { compareWheels, type Wheel } from '@/lib/offset';
import { cn } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localeTags, type Locale } from '@/i18n/config';

const limits = {
  width: { min: 5, max: 13, step: 0.5 },
  et: { min: -30, max: 65, step: 1 },
  spacer: { min: 0, max: 40, step: 1 },
} as const;

const fields = ['width', 'et', 'spacer'] as const;

export function OffsetCalculator({ locale }: { locale: Locale }) {
  const text = getDictionary(locale).offset;
  const [now, setNow] = useState<Wheel>({ width: 7.5, et: 45, spacer: 0 });
  const [next, setNext] = useState<Wheel>({ width: 8.5, et: 35, spacer: 0 });
  const { outside, inside } = compareWheels(now, next);
  const number = new Intl.NumberFormat(localeTags[locale], { maximumFractionDigits: 1 });
  const mm = (value: number) => number.format(Math.abs(value));

  const wheels = [
    { id: 'now', title: text.now, wheel: now, set: setNow },
    { id: 'next', title: text.next, wheel: next, set: setNext },
  ];

  return (
    <section aria-label={text.heading} className="sheet not-prose overflow-hidden">
      <div className="grid sm:grid-cols-2">
        {wheels.map(({ id, title, wheel, set }) => (
          <fieldset
            key={id}
            className="min-w-0 border-b border-border-subtle p-4 sm:p-5 sm:[&:nth-child(2)]:border-l"
          >
            <legend className="float-left mb-3 w-full text-[1.0625rem] font-bold text-text-primary">
              {title}
            </legend>
            <div className="clear-both grid gap-4">
              {fields.map((field) => {
                const { min, max, step } = limits[field];
                const inputId = `${id}-${field}`;
                const update = (value: number) => {
                  if (!Number.isNaN(value))
                    set({ ...wheel, [field]: Math.min(max, Math.max(min, value)) });
                };
                return (
                  <div key={field}>
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor={inputId} className="text-sm font-semibold text-text-primary">
                        {text[field]}
                      </label>
                      <output
                        htmlFor={inputId}
                        className="type-data min-w-12 rounded-sm bg-bg-muted px-2 py-0.5 text-center text-text-primary"
                      >
                        {number.format(wheel[field])}
                      </output>
                    </div>
                    <input
                      id={inputId}
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={wheel[field]}
                      onChange={(event) => update(event.target.valueAsNumber)}
                      className="slider mt-1.5"
                      style={
                        {
                          '--fill': `${((wheel[field] - min) / (max - min)) * 100}%`,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <WheelDrawing
        now={now}
        next={next}
        outside={text.outside}
        inside={text.inside}
        legend={{ now: text.now, next: text.next }}
      />

      <dl aria-live="polite" className="grid grid-cols-2 border-t border-border-subtle">
        {[
          {
            name: text.outside,
            value: outside,
            words: outside > 0 ? text.outwards : text.inwards,
            tight: outside > 15,
          },
          {
            name: text.inside,
            value: inside,
            words: inside > 0 ? text.closer : text.further,
            tight: inside > 5,
          },
        ].map((item, index) => (
          <div
            key={item.name}
            className={cn('p-4 sm:p-5', index === 1 && 'border-l border-border-subtle')}
          >
            <dt className="text-sm text-text-muted">{item.name}</dt>
            <dd
              className={cn(
                'mt-0.5 text-lg font-bold leading-tight sm:text-xl',
                item.tight ? 'text-danger' : 'text-text-primary',
              )}
            >
              {item.value === 0 ? text.same : item.words(mm(item.value))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-border-subtle px-4 py-3 text-sm leading-relaxed text-text-muted sm:px-5">
        {text.note}
      </p>
    </section>
  );
}

/**
 * Cross-section of the upper half of both wheels on one hub, seen from the front of the
 * car: damper on the left, edge of the arch on the right. One unit is one millimetre.
 */
function WheelDrawing({
  now,
  next,
  outside,
  inside,
  legend,
}: {
  now: Wheel;
  next: Wheel;
  outside: string;
  inside: string;
  legend: { now: string; next: string };
}) {
  const hub = 230;
  const floor = 206;
  const box = ({ width, et, spacer }: Wheel) => {
    const half = (width * 25.4) / 2;
    const middle = hub - (et - spacer);
    return { left: middle - half, right: middle + half, face: hub + spacer };
  };
  const from = box(now);
  const to = box(next);
  /* Rim barrel with two lips and the disc that meets the hub. */
  const rim = ({ left, right, face }: ReturnType<typeof box>) =>
    `M${left} 82v12q0 7 7 7H${right - 7}q7 0 7-7V82M${face} 101V${floor}`;
  const tyre = ({ left, right }: ReturnType<typeof box>) =>
    `M${left + 3} 90C${left - 10} 72 ${left - 7} 34 ${left + 12} 30H${right - 12}C${right + 7} 34 ${right + 10} 72 ${right - 3} 90Z`;
  const move = 'motion-safe:transition-[d] motion-safe:duration-200';

  return (
    <div className="stage border-t-0 px-3 pb-4 pt-5 [--horizon:100%] sm:px-6">
      <svg viewBox="0 0 480 212" aria-hidden="true" className="mx-auto block w-full max-w-2xl">
        {/* Damper with its spring, then the hub */}
        <path d="M44 0h12v212H44z" fill="var(--text-muted)" opacity=".55" />
        <path d="M36 96h28v116H36z" fill="var(--text-muted)" />
        <path
          d="M30 14l40 12M30 34l40 12M30 54l40 12M30 74l40 12"
          stroke="var(--text-secondary)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d={`M64 168H${hub - 12}v30H64z`} fill="var(--text-muted)" opacity=".4" />
        <path d={`M${hub - 12} 142h12v${floor - 142}h-12z`} fill="var(--text-secondary)" />
        {/* Wing with the edge of the arch */}
        <path
          d="M330 6H372C402 6 412 22 412 52v54"
          fill="none"
          stroke="var(--text-secondary)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* The wheel you want, filled */}
        <path d={tyre(to)} fill="var(--accent)" opacity=".16" className={move} />
        <path d={tyre(to)} fill="none" stroke="var(--accent)" strokeWidth="2.5" className={move} />
        <path
          d={rim(to)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="6"
          strokeLinejoin="round"
          className={move}
        />
        {next.spacer > 0 && (
          <path
            d={`M${hub} 150h${next.spacer}v${floor - 150}h-${next.spacer}z`}
            fill="var(--accent)"
          />
        )}
        {/* The wheel you have, dashed on top */}
        <path
          d={`${tyre(from)}${rim(from)}`}
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="2"
          strokeDasharray="7 5"
          className={move}
        />
      </svg>
      <div className="mx-auto mt-2 flex max-w-2xl justify-between gap-4 text-sm text-text-secondary">
        <span>{inside}</span>
        <span className="text-right">{outside}</span>
      </div>
      <ul className="mx-auto mt-2 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-text-secondary">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="w-6 border-t-2 border-dashed border-text-primary" />
          {legend.now}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1 w-6 rounded-sm bg-accent" />
          {legend.next}
        </li>
      </ul>
    </div>
  );
}
