/**
 * Make, model and year, the way into the catalogue. It is a plain GET form to the parts list, so
 * the address of a result can be shared, and the choice is stored as the visitor's car on submit.
 * Each list depends on the one before it. A saved car fills the form until something is changed.
 */
'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field, Select } from '@/components/ui/Field';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { carQuery, yearsOf, type CarChoice } from '@/lib/cars';
import { cars, setMyCar, useMyCar } from '@/lib/my-car';
import { cn } from '@/lib/utils';

const makes = [...new Set(cars.map((car) => car.make))];

export function CarFinder({
  locale,
  id,
  className,
}: {
  locale: Locale;
  id: string;
  className?: string;
}) {
  const dict = getDictionary(locale);
  const router = useRouter();
  const saved = useMyCar();
  const [draft, setDraft] = useState<Partial<CarChoice> | null>(null);

  const choice: Partial<CarChoice> = draft ?? saved ?? {};
  const models = cars.filter((car) => car.make === choice.make);
  const model = models.find((car) => car.model === choice.model);
  const years = model ? yearsOf(model, new Date().getFullYear()) : [];
  const action = localePath(locale, '/categories');

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!choice.make) {
      document.getElementById(`${id}-make`)?.focus();
      return;
    }
    const car = { make: choice.make, model: choice.model, year: choice.year };
    setMyCar(car);
    setDraft(null);
    router.push(`${action}?${carQuery(car)}`);
  }

  return (
    <form
      action={action}
      onSubmit={submit}
      aria-label={dict.finder.heading}
      className={cn(
        'grid grid-cols-2 gap-x-3 gap-y-4 max-sm:[&>:first-child]:col-span-2 max-sm:[&>button]:col-span-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)_auto] lg:items-end',
        className,
      )}
    >
      <Field label={dict.finder.make} htmlFor={`${id}-make`}>
        <Select
          id={`${id}-make`}
          name="make"
          required
          value={choice.make ?? ''}
          onChange={(event) => setDraft({ make: event.target.value || undefined })}
        >
          <option value="">{dict.finder.choose}</option>
          {makes.map((make) => (
            <option key={make}>{make}</option>
          ))}
        </Select>
      </Field>
      <Field label={dict.finder.model} htmlFor={`${id}-model`}>
        <Select
          id={`${id}-model`}
          name="model"
          disabled={!choice.make}
          value={choice.model ?? ''}
          onChange={(event) =>
            setDraft({ make: choice.make, model: event.target.value || undefined })
          }
        >
          <option value="">{dict.finder.choose}</option>
          {models.map((car) => (
            <option key={car.model}>{car.model}</option>
          ))}
        </Select>
      </Field>
      <Field label={dict.finder.year} htmlFor={`${id}-year`}>
        <Select
          id={`${id}-year`}
          name="year"
          disabled={!model}
          value={choice.year ?? ''}
          onChange={(event) =>
            setDraft({ ...choice, year: Number(event.target.value) || undefined })
          }
        >
          <option value="">{dict.finder.anyYear}</option>
          {years.map((year) => (
            <option key={year}>{year}</option>
          ))}
        </Select>
      </Field>
      <Button type="submit" arrow className="whitespace-nowrap sm:col-span-3 lg:col-span-1">
        {dict.finder.submit}
      </Button>
    </form>
  );
}
