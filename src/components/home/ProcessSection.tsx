/**
 * Three checks before an order, next to a photo of a car in the workshop. The numbers
 * are hidden from screen readers, because the ordered list already counts.
 */
import { SectionHead } from '@/components/layout/Breadcrumbs';
import { LinkButton } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function ProcessSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="process-heading" className="section">
      <div className="container-page">
        <SectionHead
          id="process-heading"
          title={dict.home.processHeading}
          text={dict.home.processLead}
        />
        <div className="grid gap-x-12 gap-y-7 lg:grid-cols-2 lg:items-center">
          <Picture
            name="hero-garage"
            alt={dict.home.processImageAlt}
            ratio={0}
            sizes="(min-width: 1024px) 50vw, 92vw"
            className="aspect-[16/10] rounded-lg"
          />
          <div className="flex flex-col">
            <ol className="flex flex-col gap-6">
              {dict.home.processSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3">
                  <span aria-hidden="true" className="step-number">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="type-name text-lg">{step.title}</h3>
                    <p className="mt-1 text-text-secondary">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <LinkButton
              href={localePath(locale, '/help')}
              variant="secondary"
              arrow
              className="mt-7 self-start"
            >
              {dict.home.processCta}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
