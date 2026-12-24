/* The car on its stage, with buttons placed over the spots where parts are mounted. */
import type { ReactNode } from 'react';
import { Car, slotPoint } from '@/components/car/Car';
import { CheckIcon, PlusIcon } from '@/components/ui/Icon';
import {
  buildLines,
  carName,
  drawnParts,
  getPaint,
  type CarModel,
  type PaintId,
  type Parts,
  type Slot,
  type SlotGroup,
} from '@/lib/configurator';
import { cn, t } from '@/lib/utils';
import type { Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { views } from '@/lib/views';
import './configurator.css';

export type Spot = { slot: Slot; label: string; pressed: boolean; onClick: () => void };

const [left, top, width, height] = views.whole.split(' ').map(Number) as [
  number,
  number,
  number,
  number,
];

export function describeBuild(
  car: CarModel,
  paint: PaintId,
  parts: Parts,
  locale: Locale,
  dict: Dictionary,
): string {
  return dict.configurator.drawing(
    carName(car, locale),
    t(getPaint(paint).name, locale),
    buildLines(parts)
      .map((line) => t(line.product.name, locale))
      .join(', '),
  );
}

export function Showroom({
  car,
  paint,
  parts,
  label,
  uid,
  focus,
  highlight,
  spots = [],
  className,
  cameraClassName,
  children,
}: {
  car: CarModel;
  paint: PaintId;
  parts: Parts;
  label: string;
  uid: string;
  /** Side of the car the camera moves to. The whole car when missing. */
  focus?: SlotGroup | null;
  highlight?: Slot | null;
  spots?: Spot[];
  className?: string;
  cameraClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('showroom stage', focus && `showroom--${focus}`, className)}>
      <div className={cn('showroom__camera', cameraClassName)}>
        <Car
          shape={car.shape}
          paint={getPaint(paint).hex}
          parts={drawnParts(parts)}
          uid={uid}
          label={label}
          highlight={highlight}
        />
        {spots.map((spot) => {
          const [x, y] = slotPoint(car.shape, spot.slot);
          return (
            <button
              key={spot.slot}
              type="button"
              aria-pressed={spot.pressed}
              aria-label={spot.label}
              onClick={spot.onClick}
              className="hotspot"
              style={{
                left: `${((x - left) / width) * 100}%`,
                top: `${((y - top) / height) * 100}%`,
              }}
            >
              <span className="hotspot__dot">
                {spot.pressed ? (
                  <CheckIcon className="size-3.5" />
                ) : (
                  <PlusIcon className="size-3.5" />
                )}
              </span>
              <span className="hotspot__name" aria-hidden="true">
                {spot.label}
              </span>
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}
