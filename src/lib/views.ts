/* Named close-ups of the drawn car, each as an SVG viewBox. */
export const views = {
  whole: '20 24 1160 372',
  nose: '20 150 560 270',
  tail: '640 70 560 270',
  wheel: '40 190 420 203',
  side: '250 150 640 309',
  sill: '330 210 420 203',
  stance: '20 150 1160 245',
  coverNose: '24 118 400 300',
  coverTail: '716 30 472 354',
  coverWheel: '80 150 360 270',
  coverSill: '330 176 336 252',
  coverMirror: '330 96 320 240',
} as const;

export type View = keyof typeof views;
