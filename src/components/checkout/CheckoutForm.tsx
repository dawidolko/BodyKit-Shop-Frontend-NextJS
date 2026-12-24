/**
 * Checkout with client-side validation. After a failed submit the errors are listed above the form
 * and the list takes focus, so a screen reader says at once what to fix. Nothing leaves the
 * browser: a correct form empties the cart and opens the confirmation.
 */
'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, LinkButton } from '@/components/ui/Button';
import { Checkbox, Field, Input } from '@/components/ui/Field';
import { Picture } from '@/components/ui/Picture';
import { useCart } from '@/lib/cart';
import { cn, formatPrice, t } from '@/lib/utils';
import { getDictionary, type Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

type Errors = Partial<Record<string, string>>;

type DeliveryId = 'courier' | 'locker' | 'pickup';

const deliveryOptions: { id: DeliveryId; price: number }[] = [
  { id: 'courier', price: 2490 },
  { id: 'locker', price: 1690 },
  { id: 'pickup', price: 0 },
];

function validateField(
  name: string,
  value: string,
  dict: Dictionary,
  required = true,
): string | undefined {
  const trimmed = value.trim();
  if (required && !trimmed) return dict.checkout.validation.required;

  switch (name) {
    case 'email':
      if (trimmed && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(trimmed)) {
        return dict.checkout.validation.email;
      }
      break;
    case 'phone':
      if (trimmed && !/^(\+48\s?)?(\d\s?){9}$/.test(trimmed)) {
        return dict.checkout.validation.phone;
      }
      break;
    case 'postalCode':
      if (trimmed && !/^\d{2}-\d{3}$/.test(trimmed)) {
        return dict.checkout.validation.postalCode;
      }
      break;
    case 'nip':
      if (trimmed && !/^\d{10}$/.test(trimmed.replace(/[\s-]/g, ''))) {
        return dict.checkout.validation.taxId;
      }
      break;
  }
  return undefined;
}

export function CheckoutForm({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const router = useRouter();
  const { detailedLines, subtotal, isHydrated, clear } = useCart();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [delivery, setDelivery] = useState<DeliveryId>(deliveryOptions[0]!.id);
  const [wantsInvoice, setWantsInvoice] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const deliveryOption = deliveryOptions.find((option) => option.id === delivery)!;
  const shippingCost = subtotal >= 50000 ? 0 : deliveryOption.price;
  const total = subtotal + shippingCost;

  function handleBlur(event: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, required } = event.target;
    const error = validateField(name, value, dict, required);
    setErrors((current) => ({ ...current, [name]: error }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Errors = {};

    for (const [name, value] of data.entries()) {
      if (typeof value !== 'string') continue;
      const element = form.elements.namedItem(name);
      const required =
        element instanceof HTMLInputElement || element instanceof HTMLSelectElement
          ? element.required
          : false;
      const error = validateField(name, value, dict, required);
      if (error) nextErrors[name] = error;
    }

    if (!data.get('terms')) {
      nextErrors.terms = dict.checkout.validation.terms;
    }

    setErrors(nextErrors);
    setSubmitted(true);

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    clear();
    router.push(localePath(locale, '/checkout/thank-you'));
  }

  const labels: Record<string, string> = {
    firstName: dict.checkout.firstName,
    lastName: dict.checkout.lastName,
    email: dict.checkout.email,
    phone: dict.checkout.phone,
    street: dict.checkout.street,
    postalCode: dict.checkout.postalCode,
    city: dict.checkout.city,
    company: dict.checkout.company,
    nip: dict.checkout.taxId,
  };
  const errorEntries = Object.entries(errors).filter(([, message]) => Boolean(message));

  if (isHydrated && detailedLines.length === 0) {
    return (
      <div className="container-page pb-(--section)">
        <h2 className="type-title">{dict.checkout.emptyCart}</h2>
        <p className="mt-2 text-text-secondary">{dict.checkout.emptyCartHint}</p>
        <LinkButton href={localePath(locale, '/categories')} arrow className="mt-6">
          {dict.cart.browse}
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="container-page pb-(--section)">
      <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-10">
          {submitted && errorEntries.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="rounded-md border border-danger p-4"
            >
              <p className="font-semibold text-danger">
                {dict.checkout.errorSummary(errorEntries.length)}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-text-secondary">
                {errorEntries.map(([name, message]) => (
                  <li key={name}>
                    <a href={`#${name}`} className="inline-flex min-h-6 items-center underline">
                      {labels[name] ? `${labels[name]}: ${message}` : message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <fieldset className="flex flex-col gap-5">
            <legend className="type-name mb-5 w-full border-b border-border-strong pb-3 text-xl">
              {dict.checkout.step1}
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label={dict.checkout.firstName}
                htmlFor="firstName"
                required
                error={errors.firstName}
              >
                <Input
                  id="firstName"
                  name="firstName"
                  required
                  autoComplete="given-name"
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                />
              </Field>
              <Field
                label={dict.checkout.lastName}
                htmlFor="lastName"
                required
                error={errors.lastName}
              >
                <Input
                  id="lastName"
                  name="lastName"
                  required
                  autoComplete="family-name"
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                />
              </Field>
              <Field label={dict.checkout.email} htmlFor="email" required error={errors.email}>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </Field>
              <Field
                label={dict.checkout.phone}
                htmlFor="phone"
                required
                hint={dict.checkout.phoneHint}
                error={errors.phone}
              >
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-5">
            <legend className="type-name mb-5 w-full border-b border-border-strong pb-3 text-xl">
              {dict.checkout.step2}
            </legend>
            <Field label={dict.checkout.street} htmlFor="street" required error={errors.street}>
              <Input
                id="street"
                name="street"
                required
                autoComplete="street-address"
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.street)}
                aria-describedby={errors.street ? 'street-error' : undefined}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
              <Field
                label={dict.checkout.postalCode}
                htmlFor="postalCode"
                required
                error={errors.postalCode}
              >
                <Input
                  id="postalCode"
                  name="postalCode"
                  required
                  placeholder="00-000"
                  autoComplete="postal-code"
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.postalCode)}
                  aria-describedby={errors.postalCode ? 'postalCode-error' : undefined}
                />
              </Field>
              <Field label={dict.checkout.city} htmlFor="city" required error={errors.city}>
                <Input
                  id="city"
                  name="city"
                  required
                  autoComplete="address-level2"
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="type-name mb-5 w-full border-b border-border-strong pb-3 text-xl">
              {dict.checkout.step3}
            </legend>
            {deliveryOptions.map((option) => (
              <label
                key={option.id}
                className={cn(
                  'flex cursor-pointer items-center gap-4 rounded-md border bg-surface p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)',
                  delivery === option.id
                    ? 'border-border-strong shadow-[inset_0_0_0_1px_var(--border-strong)]'
                    : 'border-border-default hover:border-border-strong',
                )}
              >
                <input
                  type="radio"
                  name="delivery"
                  value={option.id}
                  checked={delivery === option.id}
                  onChange={() => setDelivery(option.id)}
                  className="size-5 accent-accent"
                />
                <span className="flex-1">
                  <span className="block font-semibold">
                    {dict.checkout.deliveryOptions[option.id].label}
                  </span>
                  <span className="block text-sm text-text-muted">
                    {dict.checkout.deliveryOptions[option.id].time}
                  </span>
                </span>
                <span className="font-semibold tabular-nums">
                  {option.price === 0 ? dict.cart.free : formatPrice(option.price, locale)}
                </span>
              </label>
            ))}
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="type-name mb-5 w-full border-b border-border-strong pb-3 text-xl">
              {dict.checkout.step4}
            </legend>

            <Checkbox
              id="invoice"
              name="invoice"
              checked={wantsInvoice}
              onChange={(event) => setWantsInvoice(event.target.checked)}
              label={dict.checkout.wantInvoice}
            />

            {wantsInvoice && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label={dict.checkout.company}
                  htmlFor="company"
                  required
                  error={errors.company}
                >
                  <Input
                    id="company"
                    name="company"
                    required
                    autoComplete="organization"
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'company-error' : undefined}
                  />
                </Field>
                <Field label={dict.checkout.taxId} htmlFor="nip" required error={errors.nip}>
                  <Input
                    id="nip"
                    name="nip"
                    required
                    inputMode="numeric"
                    placeholder="0000000000"
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.nip)}
                    aria-describedby={errors.nip ? 'nip-error' : undefined}
                  />
                </Field>
              </div>
            )}

            <div>
              <Checkbox
                id="terms"
                name="terms"
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={errors.terms ? 'terms-error' : undefined}
                label={
                  <>
                    {dict.checkout.acceptTerms}{' '}
                    <a
                      href={localePath(locale, '/terms')}
                      className="link font-semibold text-text-primary"
                    >
                      {dict.checkout.termsLink}
                    </a>{' '}
                    {dict.checkout.andPrivacy}
                    <span aria-hidden="true" className="ml-1 text-danger">
                      *
                    </span>
                  </>
                }
              />
              {errors.terms && (
                <p id="terms-error" role="alert" className="mt-1.5 text-sm font-medium text-danger">
                  {errors.terms}
                </p>
              )}
            </div>

            <Button type="submit" className="mt-2 sm:self-start">
              {dict.checkout.submit}
            </Button>
          </fieldset>
        </form>

        <section
          aria-labelledby="order-summary"
          className="rounded-md bg-bg-muted p-6 lg:sticky lg:top-28"
        >
          <h2 id="order-summary" className="type-name text-xl">
            {dict.checkout.yourOrder}
          </h2>

          <ul className="mt-5 flex flex-col gap-4">
            {detailedLines.map((line) => (
              <li key={`${line.productSlug}-${line.variantId}`} className="flex gap-3">
                <Picture
                  name={line.product.images[0]!}
                  alt=""
                  sizes="4.5rem"
                  className="w-18 shrink-0 self-start rounded-md"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{t(line.product.name, locale)}</p>
                  <p className="text-sm text-text-muted">
                    {dict.cart.quantityLabel(line.quantity)}
                  </p>
                </div>
                <p className="font-semibold tabular-nums">{formatPrice(line.lineTotal, locale)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-6 flex flex-col gap-2 border-t border-border-default pt-5 tabular-nums">
            <div className="flex justify-between">
              <dt className="text-text-secondary">{dict.cart.products(detailedLines.length)}</dt>
              <dd className="text-text-primary">{formatPrice(subtotal, locale)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-secondary">{dict.cart.delivery}</dt>
              <dd className="text-text-primary">
                {shippingCost === 0 ? (
                  <span className="text-success">{dict.cart.free}</span>
                ) : (
                  formatPrice(shippingCost, locale)
                )}
              </dd>
            </div>
            <div className="mt-2 flex items-baseline justify-between border-t border-border-default pt-4">
              <dt className="font-semibold">{dict.cart.grandTotal}</dt>
              <dd className="text-2xl font-bold">{formatPrice(total, locale)}</dd>
            </div>
          </dl>

          <p className="mt-5 text-sm text-text-muted">{dict.checkout.demoNote}</p>
        </section>
      </div>
    </div>
  );
}
