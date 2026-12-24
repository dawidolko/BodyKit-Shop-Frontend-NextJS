/* Renders the blocks of a guide: text, lists, steps, tables, drawings and the calculator. */
import { CarPicture } from '@/components/car/CarPicture';
import type { Block, GuideText } from '@/content/guide-texts/types';
import { cn } from '@/lib/utils';
import type { Locale } from '@/i18n/config';
import { OffsetCalculator } from './OffsetCalculator';

export function GuideBody({ text, locale }: { text: GuideText; locale: Locale }) {
  return (
    <div className="flex min-w-0 flex-col gap-12">
      {text.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24">
          <h2 className="type-display-md">{section.heading}</h2>
          <div className="mt-4 flex flex-col gap-5">
            {section.blocks.map((block, index) => (
              <GuideBlock key={index} block={block} locale={locale} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function GuideBlock({ block, locale }: { block: Block; locale: Locale }) {
  if (typeof block === 'string') {
    return (
      <div className="prose">
        <p>{block}</p>
      </div>
    );
  }

  if ('list' in block) {
    return (
      <div className="prose">
        <ul>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  if ('steps' in block) {
    return (
      <ol className="sheet divide-y divide-border-subtle [counter-reset:step]">
        {block.steps.map((step) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 px-4 py-4 [counter-increment:step] before:type-display before:text-2xl before:leading-tight before:text-text-brand before:content-[counter(step)] sm:px-5"
          >
            <div>
              <h3 className="text-[1.0625rem] leading-snug">{step.title}</h3>
              <p className="mt-1 leading-relaxed text-text-secondary">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if ('table' in block) {
    const { caption, head, rows } = block.table;
    return (
      <div className="sheet relative overflow-hidden">
        <table className={cn('data-table', head.length > 2 && 'data-table--stack')}>
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {head.map((cell, index) =>
                cell ? (
                  <th key={index} scope="col">
                    {cell}
                  </th>
                ) : (
                  <td key={index} />
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map(([first, ...cells]) => (
              <tr key={first}>
                <th scope="row">{first}</th>
                {cells.map((cell, index) => (
                  <td key={index} data-label={head[index + 1]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if ('figures' in block) {
    return (
      <div
        className={cn('grid gap-4 sm:grid-cols-2', block.figures.length === 3 && 'xl:grid-cols-3')}
      >
        {block.figures.map((figure, index) => (
          <figure
            key={figure.caption}
            className={cn(
              'sheet overflow-hidden',
              block.figures.length === 3 && index === 2 && 'sm:max-xl:col-span-2',
            )}
          >
            <div className="stage overflow-hidden [--horizon:84%]">
              <CarPicture drawing={{ ...figure.build, view: figure.view }} alt={figure.caption} />
            </div>
            <figcaption className="px-4 py-2.5 text-[0.9375rem] leading-snug text-text-secondary">
              {figure.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return <OffsetCalculator locale={locale} />;
}
