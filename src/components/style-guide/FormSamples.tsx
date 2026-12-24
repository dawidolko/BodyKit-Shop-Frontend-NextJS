'use client';

/* Live form controls for the design system page. */
import { useState } from 'react';
import { Checkbox, Field, Input, Textarea } from '@/components/ui/Field';
import { Quantity } from '@/components/ui/Quantity';
import { Segmented } from '@/components/ui/Segmented';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { carName, cars, slotGroups, type SlotGroup } from '@/lib/configurator';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';

export function FormSamples({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.styleGuide;
  const [car, setCar] = useState(cars[0]!.slug);
  const [on, setOn] = useState(true);
  const [count, setCount] = useState(2);
  const [group, setGroup] = useState<SlotGroup>('front');

  return (
    <div className="sheet grid gap-x-8 gap-y-6 p-5 sm:grid-cols-2 sm:p-6">
      <Field label={text.sampleText} htmlFor="sample-text">
        <Input id="sample-text" />
      </Field>
      <Field label={text.sampleError} htmlFor="sample-error" error={text.sampleErrorMessage}>
        <Input
          id="sample-error"
          aria-invalid
          aria-describedby="sample-error-error"
          defaultValue="name@"
        />
      </Field>
      <Field label={text.sampleSelect} htmlFor="sample-select">
        <Select
          id="sample-select"
          size="lg"
          labelledBy="sample-select-label"
          value={car}
          onChange={setCar}
          options={cars.map((item) => ({ value: item.slug, label: carName(item, locale) }))}
        />
      </Field>
      <Field label={text.sampleDisabled} htmlFor="sample-disabled">
        <Input id="sample-disabled" disabled />
      </Field>
      <Field label={text.sampleArea} htmlFor="sample-area" className="sm:col-span-2">
        <Textarea id="sample-area" rows={3} />
      </Field>
      <div className="grid content-start gap-3">
        <Checkbox id="sample-check" label={text.sampleCheckbox} defaultChecked />
        <Switch id="sample-switch" label={text.sampleSwitch} checked={on} onChange={setOn} />
      </div>
      <div className="grid content-start justify-items-start gap-4">
        <Quantity
          value={count}
          onChange={setCount}
          label={text.sampleQuantity}
          decreaseLabel={dict.product.decrease}
          increaseLabel={dict.product.increase}
        />
        <Segmented
          label={dict.configurator.parts}
          value={group}
          onChange={setGroup}
          options={slotGroups.map((item) => ({
            value: item.id,
            label: dict.configurator.groups[item.id],
          }))}
          className="w-full"
        />
      </div>
    </div>
  );
}
