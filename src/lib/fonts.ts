/**
 * Archivo (SIL OFL, see src/fonts/OFL.txt), self-hosted as one variable family with a width axis:
 * wide and heavy for headings, normal for text, condensed for fitment data.
 *
 * The Polish letters live in a second file, so English pages download one font. Only the Latin
 * file is preloaded. The metric-matched Arial fallback hangs on the second family, which stands
 * last in the stack.
 */
import localFont from 'next/font/local';

export const archivo = localFont({
  src: '../fonts/archivo-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-archivo',
  display: 'swap',
  preload: true,
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  adjustFontFallback: false,
});

export const archivoPolish = localFont({
  src: '../fonts/archivo-pl.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-archivo-pl',
  display: 'swap',
  preload: false,
  declarations: [
    { prop: 'font-stretch', value: '62% 125%' },
    {
      prop: 'unicode-range',
      value: 'U+0104-0107, U+0118-0119, U+0141-0144, U+015A-015B, U+0179-017C',
    },
  ],
  adjustFontFallback: 'Arial',
});

export const fontVariables = `${archivo.variable} ${archivoPolish.variable}`;
