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
        <div className="grid items-end gap-x-16 gap-y-7 border-b border-border-subtle py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:py-24">
          <h2 id="closing-heading" className="type-word max-w-[14ch]">
            {dict.home.closingHeading}
          </h2>
          <div>
            <p className="max-w-[40ch] text-(length:--text-lead) text-text-secondary">
              {dict.home.closingText}
            </p>
            <LinkButton href={localePath(locale, '/contact')} arrow className="mt-6">
              {dict.home.closingButton}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
