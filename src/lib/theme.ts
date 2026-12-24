/**
 * The script that sets the theme before the first paint, and the names it shares with ThemeToggle.
 *
 * It must not live in a file with 'use client'. The document shell is a server component, so the
 * string would then reach the browser as a reference that loads later. React waited for it in the
 * middle of <head>, sometimes lost its place while hydrating (error 418) and drew the page again.
 */
export const STORAGE_KEY = 'bodykit-theme';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

export const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('${STORAGE_KEY}');
    if (stored === 'dark' || (!stored && matchMedia('${DARK_QUERY}').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`.trim();
