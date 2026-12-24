/**
 * The thin black strip above the header: the car models in the catalogue moving past, then
 * support, the theme and the language. The text can be paused, stops under the pointer and does
 * not move at all with reduced motion. On a phone the strip keeps only the controls. Under 1100 px
 * its left end is free for the accessibility button, which support.css places there.
 */
'use client';

import { useState } from 'react';
import NavSupport from '@/components/support/NavSupport';
import { PauseIcon, PlayIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { cars } from '@/lib/my-car';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

const models = cars.map((car) => `${car.make} ${car.model}`);

function Models({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {models.map((model) => (
        <li key={model} className="flex items-center whitespace-nowrap">
          {model}
          <span aria-hidden="true" className="mx-5 h-3 w-px -skew-x-[16deg] bg-border-default" />
        </li>
      ))}
    </ul>
  );
}

export function TopStrip({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [paused, setPaused] = useState(false);

  return (
    <div className="ink relative z-[60]">
      <div className="container-page flex h-9 items-center gap-2 max-nav:pl-12">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? dict.topBar.play : dict.topBar.pause}
          className="-ml-2 hidden h-9 w-8 shrink-0 items-center justify-center text-text-muted transition-colors hover:text-white focus-visible:-outline-offset-2 md:inline-flex motion-reduce:hidden"
        >
          {paused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
        </button>
        <div
          role="group"
          aria-label={dict.topBar.modelsLabel}
          className="hidden min-w-0 flex-1 overflow-hidden text-[0.8125rem] text-text-secondary md:block"
        >
          <div className="marquee" data-paused={paused}>
            <Models />
            <Models hidden />
          </div>
        </div>
        <div className="flex flex-1 items-center justify-between md:flex-none md:justify-end md:gap-3 md:pl-4">
          <NavSupport text={dict.support} />
          <div className="flex items-center gap-1 md:gap-3">
            <ThemeToggle locale={locale} />
            <LanguageSwitcher locale={locale} className="-mr-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
