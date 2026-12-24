/* Questions and answers as native disclosures. The text is in the page even when closed. */
import { ChevronDownIcon } from './Icon';

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="sheet divide-y divide-border-subtle overflow-hidden">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-[1.0625rem] font-semibold leading-snug text-text-primary hover:bg-bg-subtle focus-visible:-outline-offset-2 sm:px-5 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDownIcon className="size-5 shrink-0 text-text-muted transition-transform group-open:rotate-180" />
          </summary>
          <p className="max-w-3xl px-4 pb-5 leading-relaxed text-text-secondary sm:px-5">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
