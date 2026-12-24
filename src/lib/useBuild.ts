'use client';

/*
 * The set the visitor is building, shared by the home page and the configurator.
 *
 * The address wins, so a shared link always opens exactly what was sent. Without one the
 * last set from this browser returns, and a first visit gets the default. The server
 * renders the default too, so the first paint never waits for the browser.
 */
import { useCallback, useMemo, useSyncExternalStore } from 'react';
import {
  buildFromQuery,
  buildToQuery,
  defaultCar,
  getCar,
  moveToCar,
  variantsOf,
  type Build,
  type PaintId,
  type Parts,
  type Slot,
} from './configurator';

const STORAGE_KEY = 'bodykit-build-v1';
const CHANGE = 'bodykit-build';

const defaultBuild: Build = {
  car: defaultCar.slug,
  paint: 'red',
  parts: variantsOf({
    front: ['track-lip-aero-splitter', 'gloss-black'],
    rear: ['gt-wing-1400', 'gloss-black'],
    wheels: ['rs01-forged-wheels-19', 'matte-black'],
  }),
};

function subscribe(onChange: () => void) {
  const events = ['popstate', 'storage', CHANGE];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
}

function readQuery(): string {
  if (new URLSearchParams(window.location.search).has('car')) return window.location.search;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function useBuild({ inAddress = false }: { inAddress?: boolean } = {}) {
  const query = useSyncExternalStore(subscribe, readQuery, () => '');
  const build = useMemo(() => buildFromQuery(query) ?? defaultBuild, [query]);

  const save = useCallback(
    (next: Build) => {
      const text = buildToQuery(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, text);
      } catch {
        // Storage is blocked. The set still works, it only is not remembered.
      }
      if (inAddress) window.history.replaceState(window.history.state, '', `?${text}`);
      window.dispatchEvent(new Event(CHANGE));
    },
    [inAddress],
  );

  return {
    build,
    car: getCar(build.car) ?? defaultCar,
    setPart: (slot: Slot, variantId: string | undefined) => {
      const parts = { ...build.parts };
      if (variantId) parts[slot] = variantId;
      else delete parts[slot];
      save({ ...build, parts });
    },
    setParts: (parts: Parts) => save({ ...build, parts }),
    setPaint: (paint: PaintId) => save({ ...build, paint }),
    setCar: (slug: string) => {
      const next = getCar(slug);
      if (next) save({ ...build, car: slug, parts: moveToCar(next, build.parts) });
    },
  };
}

/** Forgets the set of this browser. The next visit starts from the default one. */
export function clearSavedBuild() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked, so there was nothing to remove.
  }
  window.dispatchEvent(new Event(CHANGE));
}
