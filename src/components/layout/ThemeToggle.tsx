/**
 * Day, night or the setting of the device.
 *
 * The theme is a class on <html>, set by themeInitScript (src/lib/theme.ts) before the first paint so a dark page
 * never flashes white. The choice itself is in localStorage; no entry means "same as the device".
 * React reads both through useSyncExternalStore, with no copy of the state.
 *
 * ThemeSync puts the class back after a client-side change of language, when React reconciles
 * <html className> and would drop a class it does not know about.
 */
'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { MonitorIcon, MoonIcon, SunIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { DARK_QUERY, STORAGE_KEY } from '@/lib/theme';
import { cn } from '@/lib/utils';

const CHANGE = 'bodykit-theme-change';

type Choice = 'light' | 'dark' | 'system';

function readChoice(): Choice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'dark' || stored === 'light' ? stored : 'system';
  } catch {
    return 'system';
  }
}

function applyTheme() {
  const choice = readChoice();
  const dark = choice === 'system' ? window.matchMedia(DARK_QUERY).matches : choice === 'dark';
  document.documentElement.classList.toggle('dark', dark);
}

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_QUERY);
  const update = () => {
    applyTheme();
    onChange();
  };
  window.addEventListener(CHANGE, onChange);
  window.addEventListener('storage', update);
  media.addEventListener('change', update);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener('storage', update);
    media.removeEventListener('change', update);
  };
}

export function ThemeSync() {
  useEffect(applyTheme);
  return null;
}

export function ThemeToggle({ locale, className }: { locale: Locale; className?: string }) {
  const dict = getDictionary(locale);
  const choice = useSyncExternalStore(subscribe, readChoice, () => 'system' as Choice);

  function choose(next: Choice) {
    try {
      if (next === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
      applyTheme();
    } catch {
      document.documentElement.classList.toggle('dark', next === 'dark');
    }
    window.dispatchEvent(new Event(CHANGE));
  }

  const options = [
    { value: 'light', label: dict.theme.light, Icon: SunIcon },
    { value: 'dark', label: dict.theme.dark, Icon: MoonIcon },
    { value: 'system', label: dict.theme.system, Icon: MonitorIcon },
  ] as const;

  return (
    <div role="group" aria-label={dict.theme.label} className={cn('flex items-center', className)}>
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => choose(value)}
          aria-pressed={choice === value}
          aria-label={label}
          title={label}
          className={cn(
            'inline-flex h-9 w-8 items-center justify-center transition-colors focus-visible:-outline-offset-2',
            choice === value ? 'text-white' : 'text-text-muted hover:text-white',
          )}
        >
          <Icon className="size-4.5" strokeWidth={choice === value ? 2.25 : 1.75} />
        </button>
      ))}
    </div>
  );
}
