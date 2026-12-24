/**
 * The car the visitor chose, kept in this browser. It lives outside React in localStorage, so the
 * header, the catalogue and a product page read one value and change together. The parsed value is
 * cached by its text, because useSyncExternalStore needs a stable reference between changes.
 * Removing the car also clears it from the address, or a reload would bring it back.
 */
'use client';

import { useSyncExternalStore } from 'react';
import { listCars, type CarChoice } from './cars';
import { products } from './products';

const STORAGE_KEY = 'bodykit-car-v1';
const CHANGE = 'bodykit-car';

export const cars = listCars(products);

let cachedText: string | null = null;
let cachedCar: CarChoice | null = null;

function read(): CarChoice | null {
  let text: string | null = null;
  try {
    text = localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedCar;
  }
  if (text === cachedText) return cachedCar;
  cachedText = text;
  try {
    const saved = text ? (JSON.parse(text) as CarChoice) : null;
    cachedCar = saved && cars.some((car) => car.make === saved.make) ? saved : null;
  } catch {
    cachedCar = null;
  }
  return cachedCar;
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function setMyCar(car: CarChoice | null): void {
  if (!car && window.location.search.includes('make=')) {
    window.history.replaceState(null, '', window.location.pathname);
  }
  try {
    if (car) localStorage.setItem(STORAGE_KEY, JSON.stringify(car));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    cachedCar = car;
  }
  window.dispatchEvent(new Event(CHANGE));
}

export function useMyCar(): CarChoice | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
