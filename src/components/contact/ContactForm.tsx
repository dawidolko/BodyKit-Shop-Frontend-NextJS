'use client';

/*
 * Contact form of a shop without a server. It checks what was typed and then says plainly
 * that nothing was sent, because pretending otherwise would mislead the visitor.
 */
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ErrorSummary } from '@/components/ui/ErrorSummary';
import { Checkbox, Field, Input, Textarea } from '@/components/ui/Field';
import { Select } from '@/components/ui/Select';
import { carName, cars } from '@/lib/configurator';
import { check, type Rule } from '@/lib/validation';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';

type Name = 'name' | 'email' | 'topic' | 'message' | 'privacy';

const rules = { name: 'required', email: 'email', topic: 'required', message: 'message' } as const;

export function ContactForm({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.contact;
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({});
  const [topic, setTopic] = useState('');
  const [car, setCar] = useState('');
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  function messageFor(rule: Rule, value: string): string | undefined {
    const broken = check(value, rule);
    if (broken === 'message') return text.validation.message(value.trim().length);
    return broken && text.validation[broken as 'required' | 'email'];
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: typeof errors = {};
    for (const name of Object.keys(rules) as (keyof typeof rules)[]) {
      const message = messageFor(rules[name], String(data.get(name) ?? ''));
      if (message) next[name] = message;
    }
    if (!data.get('privacy')) next.privacy = text.validation.privacy;
    setErrors(next);
    const failed = Object.keys(next).length > 0;
    if (!failed) setDone(true);
    window.requestAnimationFrame(() => (failed ? summaryRef : doneRef).current?.focus());
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="outline-none">
        <h3 className="text-lg text-success">{text.sentHeading}</h3>
        <p className="mt-2 leading-relaxed text-text-secondary">{text.sentText}</p>
        <Button variant="secondary" size="lg" className="mt-5" onClick={() => setDone(false)}>
          {text.fillAgain}
        </Button>
      </div>
    );
  }

  const describe = (name: Name) => (errors[name] ? `contact-${name}-error` : undefined);
  const clearWhenRight = (name: keyof typeof rules, value: string) => {
    if (errors[name] && !messageFor(rules[name], value))
      setErrors({ ...errors, [name]: undefined });
  };
  const required = { required: true, requiredLabel: dict.common.required };
  const broken = (Object.keys(errors) as Name[]).filter((name) => errors[name]);

  return (
    <form noValidate onSubmit={submit} className="grid gap-5">
      {broken.length > 0 && (
        <ErrorSummary
          ref={summaryRef}
          title={text.fixFields(broken.length)}
          errors={broken.map((name) => ({
            id: `contact-${name}`,
            label: name === 'privacy' ? text.privacyShort : text[name],
            message: errors[name]!,
          }))}
        />
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={text.name} htmlFor="contact-name" error={errors.name} {...required}>
          <Input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe('name')}
            onChange={(event) => clearWhenRight('name', event.target.value)}
          />
        </Field>
        <Field label={text.email} htmlFor="contact-email" error={errors.email} {...required}>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe('email')}
            onChange={(event) => clearWhenRight('email', event.target.value)}
          />
        </Field>
        <Field label={text.topic} htmlFor="contact-topic" error={errors.topic} {...required}>
          <Select
            id="contact-topic"
            name="topic"
            size="lg"
            required
            labelledBy="contact-topic-label"
            placeholder={text.topicPlaceholder}
            value={topic}
            onChange={(value) => {
              setTopic(value);
              clearWhenRight('topic', value);
            }}
            options={text.topics.map((item) => ({ value: item, label: item }))}
            invalid={Boolean(errors.topic)}
            describedBy={describe('topic')}
          />
        </Field>
        <Field label={text.car} htmlFor="contact-car">
          <Select
            id="contact-car"
            name="car"
            size="lg"
            labelledBy="contact-car-label"
            placeholder={text.carPlaceholder}
            value={car}
            onChange={setCar}
            options={[
              ...cars.map((item) => ({ value: item.slug, label: carName(item, locale) })),
              { value: 'other', label: text.carOther },
            ]}
          />
        </Field>
      </div>
      <Field label={text.message} htmlFor="contact-message" error={errors.message} {...required}>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe('message')}
          onChange={(event) => clearWhenRight('message', event.target.value)}
        />
      </Field>
      <div>
        <Checkbox
          id="contact-privacy"
          name="privacy"
          aria-invalid={Boolean(errors.privacy)}
          aria-describedby={describe('privacy')}
          onChange={(event) => event.target.checked && setErrors({ ...errors, privacy: undefined })}
          label={
            <>
              {text.privacy}
              <span className="sr-only"> {dict.common.required}</span>
            </>
          }
        />
        {errors.privacy && (
          <p id="contact-privacy-error" className="mt-1.5 text-sm font-medium text-danger">
            {errors.privacy}
          </p>
        )}
      </div>
      <Button type="submit" size="lg" className="sm:justify-self-start">
        {text.submit}
      </Button>
    </form>
  );
}
