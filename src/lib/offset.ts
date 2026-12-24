/* How far the edges of a wheel move when its width, offset or spacer changes. */

export type Wheel = {
  /** Rim width in inches, bead to bead. */
  width: number;
  /** Offset ET in millimetres. */
  et: number;
  /** Spacer thickness in millimetres. */
  spacer: number;
};

const MM_PER_INCH = 25.4;

/** Distances from the hub face to the outer and to the inner edge of the rim. */
function edges({ width, et, spacer }: Wheel) {
  const half = (width * MM_PER_INCH) / 2;
  const offset = et - spacer;
  return { outer: half - offset, inner: half + offset };
}

/** Positive numbers: further out towards the arch, closer to the damper. In millimetres. */
export function compareWheels(now: Wheel, next: Wheel): { outside: number; inside: number } {
  const from = edges(now);
  const to = edges(next);
  const round = (value: number) => Math.round(value * 10) / 10 || 0;
  return { outside: round(to.outer - from.outer), inside: round(to.inner - from.inner) };
}
