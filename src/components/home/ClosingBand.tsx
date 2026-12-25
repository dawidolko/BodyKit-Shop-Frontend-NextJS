/**
 * The last question of the home page, on black, so it runs straight into the footer.
 */
import { LinkButton } from '@/components/ui/Button';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function ClosingBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="closing-heading" className="ink twill">
      <div className="container-page">
        <div className="grid gap-x-16 gap-y-5 border-b border-border-subtle py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:py-12">
          <div>
            <h2 id="closing-heading" className="type-title">
              {dict.home.closingHeading}
            </h2>
            <p className="mt-1.5 max-w-[76ch] text-text-secondary">{dict.home.closingText}</p>
          </div>
          <LinkButton href={localePath(locale, '/contact')} arrow className="justify-self-start">
            {dict.home.closingButton}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
