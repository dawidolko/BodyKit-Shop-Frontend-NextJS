/*
 * Theme storage key and the script that applies the theme before first paint.
 *
 * This module must stay free of 'use client'. The document layout puts the script
 * into <head>, and a value imported from a client module makes React wait for that
 * chunk in the middle of <head>. React then hydrates <head> twice, loses its place
 * in the document and reports error 418 on about every fourth visit.
 */
export const THEME_STORAGE_KEY = 'bodykit-theme';

/** Without it the page would flash light before React could apply the class. */
export const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`.trim();
