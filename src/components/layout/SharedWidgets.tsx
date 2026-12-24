'use client';

/*
 * Loads the shared accessibility panel and support button after React has taken over
 * the page, so their elements cannot disturb hydration.
 *
 * Their round buttons float only where a wide page leaves an empty margin for them.
 * Everywhere else the header, the menu and the footer open the same panel.
 */
import { useEffect } from 'react';
import { asset } from '@/lib/utils';
import './widgets.css';

const scripts = [
  { src: asset('/a11y/a11y-panel.js'), accent: '#c8102e' },
  { src: asset('/support/support-button.js'), accent: '' },
];

export function openAccessibility() {
  const toggle = document.querySelector<HTMLButtonElement>('.a11yp__toggle');
  if (!toggle) return;
  // The panel closes on a click outside of it, so it opens after the present click has ended.
  window.setTimeout(() => {
    if (toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
  });
}

export function SharedWidgets() {
  useEffect(() => {
    for (const { src, accent } of scripts) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = Object.assign(document.createElement('script'), { src, async: false });
      if (accent) script.dataset.accent = accent;
      document.body.appendChild(script);
    }

    /* Where the round button is hidden, closing the panel returns focus to the header button. */
    function giveFocusBack(event: Event) {
      const closes =
        event instanceof KeyboardEvent
          ? event.key === 'Escape'
          : (event.target as Element).closest?.('.a11yp__close');
      const toggle = document.querySelector<HTMLElement>('.a11yp__toggle');
      if (!closes || toggle?.getAttribute('aria-expanded') !== 'true') return;
      if (getComputedStyle(toggle).display !== 'none') return;
      window.setTimeout(() =>
        document.querySelector<HTMLElement>('[data-open-accessibility]')?.focus(),
      );
    }
    document.addEventListener('keydown', giveFocusBack, true);
    document.addEventListener('click', giveFocusBack, true);
    return () => {
      document.removeEventListener('keydown', giveFocusBack, true);
      document.removeEventListener('click', giveFocusBack, true);
    };
  }, []);

  return null;
}
