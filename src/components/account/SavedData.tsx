'use client';

/* The set and the cart kept in this browser, and a button that removes them. */
import { describeBuild, Showroom } from '@/components/configurator/Showroom';
import { Button, LinkButton } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useCart } from '@/lib/cart';
import { buildLines, buildToQuery, buildTotal, carName } from '@/lib/configurator';
import { THEME_STORAGE_KEY } from '@/lib/theme';
import { clearSavedBuild, useBuild } from '@/lib/useBuild';
import { formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function SavedData({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.account;
  const toast = useToast();
  const { build, car } = useBuild();
  const { detailedLines, subtotal, isHydrated, clear } = useCart();

  function deleteAll() {
    clear();
    clearSavedBuild();
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Storage is blocked, so there was nothing to remove.
    }
    toast({ text: text.cleared });
  }

  return (
    <div className="container-page mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <section className="sheet overflow-hidden">
        <Showroom
          car={car}
          paint={build.paint}
          parts={build.parts}
          label={describeBuild(car, build.paint, build.parts, locale, dict)}
          uid="saved"
          className="px-3 pb-5 pt-14 sm:px-8 sm:pb-8 sm:pt-16"
        />
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-lg">{text.setHeading}</h2>
            <p className="mt-0.5 text-text-secondary">
              {carName(car, locale)}, {dict.configurator.partCount(buildLines(build.parts).length)},{' '}
              {formatPrice(buildTotal(build.parts), locale)}
            </p>
          </div>
          <LinkButton
            href={`${localePath(locale, '/configurator')}?${buildToQuery(build)}`}
            size="lg"
          >
            {text.setOpen}
          </LinkButton>
        </div>
      </section>

      <div className="grid gap-5">
        <section className="sheet p-5">
          <h2 className="text-lg">{text.cartHeading}</h2>
          {isHydrated && detailedLines.length > 0 ? (
            <>
              <ul className="mt-2 divide-y divide-border-subtle">
                {detailedLines.map((line) => (
                  <li
                    key={line.variantId}
                    className="flex justify-between gap-4 py-2 text-[0.9375rem]"
                  >
                    <span>
                      {t(line.product.name, locale)}
                      {line.quantity > 1 && ` × ${line.quantity}`}
                    </span>
                    <span className="shrink-0">{formatPrice(line.lineTotal, locale)}</span>
                  </li>
                ))}
              </ul>
              <p className="flex justify-between border-t border-border-subtle pt-3 font-bold">
                {dict.cart.grandTotal}
                <span>{formatPrice(subtotal, locale)}</span>
              </p>
              <LinkButton
                href={localePath(locale, '/cart')}
                variant="secondary"
                className="mt-4 w-full"
              >
                {text.cartOpen}
              </LinkButton>
            </>
          ) : (
            <p className="mt-1 text-text-secondary">{text.cartEmpty}</p>
          )}
        </section>
        <section className="sheet p-5">
          <h2 className="text-lg">{text.clearHeading}</h2>
          <p className="mt-1 leading-relaxed text-text-secondary">{text.clearText}</p>
          <Button variant="danger" className="mt-4" onClick={deleteAll}>
            {text.clear}
          </Button>
        </section>
      </div>
    </div>
  );
}
