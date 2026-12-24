/* Link to a guide, with the detail of the car it talks about. */
import Link from 'next/link';
import { CarPicture } from '@/components/car/CarPicture';
import type { Guide } from '@/content/guides';
import { t } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';

export function GuideCard({
  guide,
  locale,
  dict,
  headingLevel = 3,
}: {
  guide: Guide;
  locale: Locale;
  dict: Dictionary;
  headingLevel?: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className="sheet group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className="stage aspect-[2/1] overflow-hidden [--horizon:84%]">
        <CarPicture
          drawing={{ ...guide.build, view: guide.view }}
          className="!h-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Heading className="text-lg leading-snug">
          <Link
            href={localePath(locale, `/guides/${guide.slug}`)}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-text-brand"
          >
            {t(guide.title, locale)}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-text-secondary">
          {t(guide.lead, locale)}
        </p>
        <p className="mt-auto pt-3 text-sm text-text-muted">{dict.guides.minutes(guide.minutes)}</p>
      </div>
    </article>
  );
}
