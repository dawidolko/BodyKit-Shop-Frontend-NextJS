/**
 * BodyKit logo: the wordmark, or the B/K monogram on a black square for tight places. The letters
 * take currentColor, so one logo works on paper, on black and in both themes.
 */
import { monogram, wordmark } from './wordmark';

type LogoProps = {
  variant?: 'full' | 'mark';
  className?: string;
  decorative?: boolean;
};

export function Logo({ variant = 'full', className, decorative = false }: LogoProps) {
  const a11y = decorative
    ? ({ 'aria-hidden': true } as const)
    : ({ role: 'img', 'aria-label': 'BodyKit Shop' } as const);

  if (variant === 'mark') {
    return (
      <svg viewBox="0 0 400 400" className={className} {...a11y}>
        <rect width="400" height="400" rx="24" fill="#0f1011" />
        <path transform="translate(50 134) scale(1.3)" d={monogram.b} fill="#ffffff" />
        <path d="M199 134h18l-34 130h-18z" fill="#ff3b22" />
        <path transform="translate(222 134) scale(1.3)" d={monogram.k} fill="#ffffff" />
      </svg>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${wordmark.width} ${wordmark.height}`}
      overflow="visible"
      className={className}
      {...a11y}
    >
      <path d={wordmark.body} fill="currentColor" />
      <path d={wordmark.slash} className="fill-accent-mark" />
      <path d={wordmark.kit} transform={`translate(${wordmark.kitOffset} 0)`} fill="currentColor" />
    </svg>
  );
}
