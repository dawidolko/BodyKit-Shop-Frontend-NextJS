/* A section of a page: heading, optional lead, optional link on the right, then content. */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRightIcon } from './Icon';
import { cn } from '@/lib/utils';

export function Section({
  title,
  lead,
  link,
  children,
  className,
  id,
}: {
  title: string;
  lead?: string;
  link?: { href: string; label: string };
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('container-page mt-14 sm:mt-20', className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div className="max-w-2xl">
          <h2 className="type-display-md">{title}</h2>
          {lead && <p className="mt-2 leading-relaxed text-text-secondary">{lead}</p>}
        </div>
        {link && (
          <Link
            href={link.href}
            className="link inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]"
          >
            {link.label}
            <ArrowRightIcon className="size-4" />
          </Link>
        )}
      </div>
      <div className="mt-5 sm:mt-6">{children}</div>
    </section>
  );
}
