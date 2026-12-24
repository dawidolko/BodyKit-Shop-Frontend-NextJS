/**
 * Three checks before an order, next to a photo of a car in the workshop. The numbers are drawn as
 * outlines and hidden from screen readers, because the ordered list already counts.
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
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Picture
            name="hero-garage"
            alt={dict.home.processImageAlt}
            ratio={0}
            sizes="(min-width: 1024px) 50vw, 92vw"
            className="aspect-[4/3] rounded-md lg:aspect-auto lg:h-full lg:min-h-[34rem]"
          />
          <div className="flex flex-col">
            <ol className="flex flex-1 flex-col justify-between gap-10">
              {dict.home.processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 lg:grid-cols-[6.5rem_minmax(0,1fr)]"
                >
                  <span aria-hidden="true" className="step-number">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="type-name text-xl">{step.title}</h3>
                    <p className="mt-2 text-text-secondary">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <LinkButton
              href={localePath(locale, '/help')}
              variant="secondary"
              arrow
              className="mt-10 self-start"
            >
              {dict.home.processCta}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
