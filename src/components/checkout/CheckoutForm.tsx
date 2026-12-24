'use client';

/*
 * Order form. Every rule is checked in the browser and nothing leaves it.
 *
 * After a failed submit the summary of errors takes the focus, so a person using a
 * screen reader hears what to fix. An error disappears as soon as its field is right.
 */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { OrderTotals } from '@/components/cart/OrderTotals';
import { Button, LinkButton } from '@/components/ui/Button';
import { ErrorSummary } from '@/components/ui/ErrorSummary';
import { Checkbox, Field, Input } from '@/components/ui/Field';
import { ProductPicture } from '@/components/product/ProductPicture';
import { FREE_SHIPPING_THRESHOLD, useCart } from '@/lib/cart';
import { cn, formatPrice, t } from '@/lib/utils';
import { check, type Rule } from '@/lib/validation';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

const deliveryOptions = [
  { id: 'courier', price: 2490 },
  { id: 'locker', price: 1690 },
  { id: 'pickup', price: 0 },
] as const;

type FieldName =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'phone'
  | 'street'
  | 'postalCode'
  | 'city'
  | 'company'
  | 'taxId';

const rules: Record<FieldName, Rule> = {
  firstName: 'required',
  lastName: 'required',
  email: 'email',
  phone: 'phone',
  street: 'required',
  postalCode: 'postalCode',
  city: 'required',
  company: 'required',
  taxId: 'taxId',
};

export function CheckoutForm({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.checkout;
  const router = useRouter();
  const { detailedLines, itemCount, subtotal, isHydrated, clear } = useCart();
  const [errors, setErrors] = useState<Partial<Record<FieldName | 'terms', string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [delivery, setDelivery] = useState<(typeof deliveryOptions)[number]['id']>('courier');
  const [wantsInvoice, setWantsInvoice] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const option = deliveryOptions.find((item) => item.id === delivery)!;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : option.price;

  function messageFor(name: FieldName, value: string): string | undefined {
    const broken = check(value, rules[name]);
    return broken && text.validation[broken as keyof typeof text.validation];
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: typeof errors = {};
    for (const name of Object.keys(rules) as FieldName[]) {
      const value = data.get(name);
      if (typeof value !== 'string') continue;
      const message = messageFor(name, value);
      if (message) next[name] = message;
    }
    if (!data.get('terms')) next.terms = text.validation.terms;
    setErrors(next);
    setSubmitted(true);
    if (Object.keys(next).length > 0) {
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setPlaced(true);
    clear();
    router.push(localePath(locale, '/checkout/thank-you'));
  }

  if (isHydrated && detailedLines.length === 0 && !placed) {
    return (
      <div className="container-page mt-6">
        <div className="sheet px-5 py-14 text-center">
          <h2 className="text-2xl">{text.emptyCart}</h2>
          <p className="mt-2 text-text-secondary">{text.emptyCartHint}</p>
          <LinkButton href={localePath(locale, '/categories')} size="lg" className="mt-6">
            {dict.cart.browse}
          </LinkButton>
        </div>
      </div>
    );
  }

  const field = (
    name: FieldName,
    options: ComponentPropsWithoutRef<'input'> & { hint?: string; wrapper?: string } = {},
  ) => {
    const { hint, wrapper, ...input } = options;
    const error = errors[name];
    return (
      <Field
        label={text[name]}
        htmlFor={name}
        required
        requiredLabel={dict.common.required}
        hint={hint}
        error={error}
        className={wrapper}
      >
        <Input
          id={name}
          name={name}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
          onBlur={(event) => {
            if (event.target.value || submitted)
              setErrors({ ...errors, [name]: messageFor(name, event.target.value) });
          }}
          onChange={(event) => {
            if (error && !messageFor(name, event.target.value))
              setErrors({ ...errors, [name]: undefined });
          }}
          {...input}
        />
      </Field>
    );
  };

  const section = 'sheet min-w-0 p-5 sm:p-6';
  const legend = 'float-left mb-4 w-full text-xl font-bold';
  const broken = (Object.keys(errors) as (FieldName | 'terms')[]).filter((name) => errors[name]);

  return (
    <div className="container-page mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-8">
      <form noValidate onSubmit={submit} className="grid min-w-0 gap-5">
        {submitted && broken.length > 0 && (
          <ErrorSummary
            ref={summaryRef}
            title={text.errorSummary(broken.length)}
            errors={broken.map((name) => ({
              id: name,
              label: name === 'terms' ? text.termsLink : text[name],
              message: errors[name]!,
            }))}
          />
        )}

        <fieldset className={section}>
          <legend className={legend}>{text.step1}</legend>
          <div className="clear-both grid gap-5 sm:grid-cols-2">
            {field('firstName', { autoComplete: 'given-name' })}
            {field('lastName', { autoComplete: 'family-name' })}
            {field('email', { type: 'email', autoComplete: 'email' })}
            {field('phone', { type: 'tel', autoComplete: 'tel' })}
          </div>
        </fieldset>

        <fieldset className={section}>
          <legend className={legend}>{text.step2}</legend>
          <div className="clear-both grid gap-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
            {field('street', { autoComplete: 'street-address', wrapper: 'sm:col-span-2' })}
            {field('postalCode', {
              autoComplete: 'postal-code',
              inputMode: 'numeric',
              placeholder: '00-000',
            })}
            {field('city', { autoComplete: 'address-level2' })}
          </div>
        </fieldset>

        <fieldset className={section}>
          <legend className={legend}>{text.step3}</legend>
          <div className="clear-both grid gap-2.5">
            {deliveryOptions.map((item) => (
              <label
                key={item.id}
                className={cn(
                  'flex min-h-14 cursor-pointer items-center gap-3.5 rounded-md border px-4 py-2.5',
                  'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus-ring)',
                  item.id === delivery
                    ? 'border-accent-fg shadow-[inset_0_0_0_1px_var(--accent-fg)]'
                    : 'border-border-default hover:border-border-strong',
                )}
              >
                <input
                  type="radio"
                  name="delivery"
                  value={item.id}
                  checked={item.id === delivery}
                  onChange={() => setDelivery(item.id)}
                  className="tick focus-visible:outline-none"
                />
                <span className="flex-1 leading-snug">
                  <span className="block font-semibold">{text.deliveryOptions[item.id].label}</span>
                  <span className="block text-sm text-text-muted">
                    {text.deliveryOptions[item.id].time}
                  </span>
                </span>
                <span className="font-semibold">
                  {item.price === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
                    ? dict.cart.free
                    : formatPrice(item.price, locale)}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={section}>
          <legend className={legend}>{text.step4}</legend>
          <div className="clear-both grid gap-4">
            <Checkbox
              id="invoice"
              name="invoice"
              checked={wantsInvoice}
              onChange={(event) => setWantsInvoice(event.target.checked)}
              label={text.wantInvoice}
            />
            {wantsInvoice && (
              <div className="grid gap-5 sm:grid-cols-2">
                {field('company', { autoComplete: 'organization' })}
                {field('taxId', { inputMode: 'numeric', placeholder: '000-000-00-00' })}
              </div>
            )}
            <div>
              <Checkbox
                id="terms"
                name="terms"
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={errors.terms ? 'terms-error' : undefined}
                onChange={(event) =>
                  event.target.checked && setErrors({ ...errors, terms: undefined })
                }
                label={
                  <>
                    {text.acceptTerms}{' '}
                    <Link href={localePath(locale, '/terms')} className="link">
                      {text.termsLink}
                    </Link>{' '}
                    {text.andPrivacy}
                    <span className="sr-only"> {dict.common.required}</span>
                  </>
                }
              />
              {errors.terms && (
                <p id="terms-error" className="mt-1.5 text-sm font-medium text-danger">
                  {errors.terms}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <Button type="submit" size="lg" className="max-sm:w-full">
                {text.submit}
              </Button>
              <p className="flex-1 text-sm leading-relaxed text-text-muted">{text.demoNote}</p>
            </div>
          </div>
        </fieldset>
      </form>

      <aside aria-labelledby="order-heading" className="sheet p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 id="order-heading" className="text-xl">
          {text.yourOrder}
        </h2>
        <ul className="my-4 divide-y divide-border-subtle border-y border-border-subtle">
          {detailedLines.map((line) => (
            <li key={line.variantId} className="flex items-center gap-3 py-3">
              <ProductPicture
                product={line.product}
                sizes="4rem"
                className="w-16 shrink-0 rounded-sm"
              />
              <p className="min-w-0 flex-1 text-[0.9375rem] font-semibold leading-snug">
                {t(line.product.name, locale)}
                <span className="block text-sm font-normal text-text-muted">
                  {dict.cart.quantityLabel(line.quantity)}
                </span>
              </p>
              <p className="shrink-0 text-[0.9375rem]">{formatPrice(line.lineTotal, locale)}</p>
            </li>
          ))}
        </ul>
        <OrderTotals {...{ subtotal, shipping, dict, locale }} count={itemCount} />
      </aside>
    </div>
  );
}
