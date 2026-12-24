/*
 * The car of the configurator, drawn as SVG from geometry and from the fitted parts.
 *
 * It holds no state and uses no browser API, so the same drawing is rendered into the
 * static HTML of the set and car pages and redrawn live in the configurator. A part
 * that appears is a new element, which lets CSS slide it into place.
 */
import type { CSSProperties, ReactNode } from 'react';
import { rideDrop, type BodyShape, type DrawnParts, type Slot } from '@/lib/configurator';
import type { Finish } from '@/lib/types';
import { cn } from '@/lib/utils';
import { views } from '@/lib/views';
import {
  ARCH_RADIUS,
  AXLE_Y,
  bodyPath,
  geometry,
  GROUND,
  UNITS_PER_MM,
  WHEEL_RADIUS,
  type CarGeometry,
} from './shapes';
import './car.css';

type CarProps = {
  shape: BodyShape;
  /** Body colour as a CSS colour. */
  paint: string;
  parts?: DrawnParts;
  /** Prefix of gradient ids. Each drawing on a page needs its own. */
  uid: string;
  /** Description for screen readers. Without it the drawing is decorative. */
  label?: string;
  /** Slot to point at, for example while its options are open. */
  highlight?: Slot | null;
  /** Part of the drawing to show, as a viewBox. */
  view?: string;
  className?: string;
};

/** Fill and edge light of a finish. Carbon uses the weave pattern defined in the drawing. */
function finishFill(finish: Finish, uid: string): string {
  switch (finish) {
    case 'carbon-gloss':
    case 'carbon-matte':
      return `url(#${uid}-carbon)`;
    case 'matte-black':
      return '#2c3038';
    case 'primed':
      return '#8d949d';
    case 'gloss-black':
      return `url(#${uid}-gloss)`;
  }
}

const shine: Record<Finish, number> = {
  'gloss-black': 0.55,
  'carbon-gloss': 0.5,
  'carbon-matte': 0.16,
  'matte-black': 0.14,
  primed: 0.3,
};

export function Car({
  shape,
  paint,
  parts = {},
  uid,
  label,
  highlight,
  view = views.whole,
  className,
}: CarProps) {
  const g = geometry[shape];
  const body = bodyPath(g);
  const drop = parts.ride ? (rideDrop[parts.ride.slug] ?? 0) * UNITS_PER_MM : 0;

  return (
    <svg
      viewBox={view}
      className={cn('car', className)}
      style={{ '--paint': paint } as CSSProperties}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <Definitions uid={uid} body={body} shape={g} />

      <ellipse
        cx={(g.nose[0] + g.tail[0]) / 2}
        cy={GROUND + 3}
        rx={(g.tail[0] - g.nose[0]) / 2 + 40}
        ry="17"
        fill={`url(#${uid}-ground)`}
      />

      {/* Wheel wells stay behind the wheels and move with the body. */}
      <g className="car-body" style={{ transform: `translateY(${drop}px)` }}>
        {[g.frontAxle, g.rearAxle].map((x) => (
          <circle key={x} cx={x} cy={AXLE_Y} r={ARCH_RADIUS - 1} fill="#090b0f" />
        ))}
        <path
          d={`M${g.nose[0] + 20} 300H${g.tail[0] - 20}V340H${g.nose[0] + 20}Z`}
          fill="#090b0f"
        />
      </g>

      {[g.frontAxle, g.rearAxle].map((x) => (
        <g key={x} transform={`translate(${x} ${AXLE_Y})`}>
          {parts.wheels ? (
            <g key={parts.wheels.slug + parts.wheels.finish} className="car-wheel">
              <ForgedWheel finish={parts.wheels.finish} uid={uid} />
            </g>
          ) : (
            <g key="stock" className="car-wheel">
              <StockWheel uid={uid} />
            </g>
          )}
        </g>
      ))}

      <g className="car-body" style={{ transform: `translateY(${drop}px)` }}>
        <RearParts g={g} parts={parts} uid={uid} layer="behind" />
        <Body g={g} body={body} uid={uid} />
        <Mirror g={g} part={parts.mirrors} uid={uid} />
        <FrontParts g={g} parts={parts} uid={uid} />
        <SideParts g={g} parts={parts} uid={uid} />
        <RearParts g={g} parts={parts} uid={uid} layer="front" />
        {highlight && <Pointer g={g} slot={highlight} />}
      </g>
    </svg>
  );
}

function Definitions({ uid, body, shape }: { uid: string; body: string; shape: CarGeometry }) {
  return (
    <defs>
      <clipPath id={`${uid}-clip`}>
        <path d={body} />
      </clipPath>
      <clipPath id={`${uid}-glassclip`}>
        <path d={shape.glass} />
      </clipPath>
      {/* Light from above: a bright upper side, a dark band under the shoulder, a lit floor. */}
      <linearGradient
        id={`${uid}-shade`}
        x1="0"
        y1="60"
        x2="0"
        y2="342"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#fff" stopOpacity=".24" />
        <stop offset=".3" stopColor="#fff" stopOpacity=".13" />
        <stop offset=".46" stopColor="#fff" stopOpacity=".05" />
        <stop offset=".5" stopColor="#000" stopOpacity=".1" />
        <stop offset=".74" stopColor="#000" stopOpacity=".16" />
        <stop offset="1" stopColor="#000" stopOpacity=".52" />
      </linearGradient>
      <linearGradient
        id={`${uid}-ends`}
        x1={shape.nose[0] - 14}
        y1="0"
        x2={shape.tail[0] + 16}
        y2="0"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#000" stopOpacity=".34" />
        <stop offset=".1" stopColor="#000" stopOpacity="0" />
        <stop offset=".88" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".4" />
      </linearGradient>
      <linearGradient
        id={`${uid}-glass`}
        x1="0"
        y1="60"
        x2="0"
        y2="160"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#4d6076" />
        <stop offset=".5" stopColor="#1d2836" />
        <stop offset="1" stopColor="#0d131c" />
      </linearGradient>
      <linearGradient id={`${uid}-gloss`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#474e59" />
        <stop offset=".45" stopColor="#14171c" />
        <stop offset="1" stopColor="#07090c" />
      </linearGradient>
      <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f5f7f9" />
        <stop offset=".5" stopColor="#aeb6c0" />
        <stop offset="1" stopColor="#737c88" />
      </linearGradient>
      <radialGradient id={`${uid}-ground`}>
        <stop offset="0" stopColor="#04070d" stopOpacity=".62" />
        <stop offset=".62" stopColor="#04070d" stopOpacity=".34" />
        <stop offset="1" stopColor="#04070d" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${uid}-tyre`}>
        <stop offset=".72" stopColor="#0d0f13" />
        <stop offset=".86" stopColor="#2a2e36" />
        <stop offset=".97" stopColor="#15181d" />
        <stop offset="1" stopColor="#0b0d10" />
      </radialGradient>
      <pattern id={`${uid}-carbon`} width="8" height="8" patternUnits="userSpaceOnUse">
        <path fill="#14171c" d="M0 0h8v8H0z" />
        <path fill="#3b424d" d="M0 0h4L0 4zM8 0v4L4 8H0z" />
        <path fill="#262b33" d="M4 0h4L0 8V4z" />
      </pattern>
      <filter id={`${uid}-soft`} x="-10%" y="-60%" width="120%" height="220%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>
  );
}

function Body({ g, body, uid }: { g: CarGeometry; body: string; uid: string }) {
  return (
    <g>
      <path d={body} className="car-paint" />
      <g clipPath={`url(#${uid}-clip)`}>
        <path d={body} fill={`url(#${uid}-shade)`} />
        <path d={body} fill={`url(#${uid}-ends)`} />
        {/* The shoulder catches the light, the metal below it falls into shade. */}
        <path
          d={g.shoulder}
          fill="none"
          stroke="#000"
          strokeOpacity=".34"
          strokeWidth="14"
          transform="translate(0 15)"
          filter={`url(#${uid}-soft)`}
        />
        <path
          d={g.shoulder}
          fill="none"
          stroke="#fff"
          strokeOpacity=".62"
          strokeWidth="9"
          transform="translate(0 -4)"
          filter={`url(#${uid}-soft)`}
        />
        <path d={g.shoulder} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" />
        <path
          d={g.lowerCrease}
          fill="none"
          stroke="#fff"
          strokeOpacity=".2"
          strokeWidth="9"
          transform="translate(0 9)"
          filter={`url(#${uid}-soft)`}
        />
        <path d={g.lowerCrease} fill="none" stroke="#000" strokeOpacity=".3" strokeWidth="1.6" />
        {g.seams.map((d) => (
          <path key={d} d={d} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.8" />
        ))}
        {/* The outline is lit where it faces the sky and dark where it faces the road. */}
        <path d={g.bonnetLine} fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="1.4" />
        {[g.frontAxle, g.rearAxle].map((x) => (
          <g key={x} fill="none">
            <circle
              cx={x}
              cy={AXLE_Y}
              r={ARCH_RADIUS + 5}
              stroke="#fff"
              strokeOpacity=".3"
              strokeWidth="2.4"
            />
            <circle
              cx={x}
              cy={AXLE_Y}
              r={ARCH_RADIUS + 1.6}
              stroke="#000"
              strokeOpacity=".5"
              strokeWidth="4"
            />
          </g>
        ))}
        <path
          d={`M${g.nose[0]} ${g.nose[1]}${g.outline}`}
          fill="none"
          stroke="#fff"
          strokeOpacity=".5"
          strokeWidth="3.4"
        />
        <path
          d={`M${g.nose[0] - 30} 338H${g.tail[0] + 30}`}
          stroke="#000"
          strokeOpacity=".55"
          strokeWidth="12"
        />
      </g>

      <path d={g.intake} fill="#0b0e13" />
      <path d={g.intake} fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="1.4" />
      <path d={g.rearInsert} fill="#14171d" />

      <path d={g.glass} fill="#07090d" stroke="#07090d" strokeWidth="8" strokeLinejoin="round" />
      <path
        d={g.glass}
        fill="none"
        stroke="#8b95a1"
        strokeOpacity=".55"
        strokeWidth="1.2"
        transform="translate(0 3.4)"
      />
      <path d={g.glass} fill={`url(#${uid}-glass)`} />
      <g clipPath={`url(#${uid}-glassclip)`}>
        <path
          d="M520 40L600 40L520 170L430 170ZM628 40L650 40L570 170L546 170ZM800 40L880 40L800 170L722 170Z"
          fill="#dcebfa"
          opacity=".13"
        />
        {/* Seats, seen through the glass. */}
        <path
          d="M592 160C590 128 598 112 616 112C632 112 636 130 638 160ZM770 160C768 130 776 116 792 116C808 116 812 132 814 160Z"
          fill="#05070a"
          opacity=".72"
        />
      </g>
      {g.pillars.map((d) => (
        <path key={d} d={d} fill="#0a0c10" />
      ))}

      {g.doors.map((d) => (
        <g key={d} fill="none">
          <path d={d} stroke="#000" strokeOpacity=".52" strokeWidth="2.2" />
          <path
            d={d}
            stroke="#fff"
            strokeOpacity=".22"
            strokeWidth="1"
            transform="translate(2 0)"
          />
        </g>
      ))}
      {g.handles.map(([x, y]) => (
        <g key={x}>
          <rect x={x - 3} y={y - 2} width="50" height="12" rx="6" fill="#000" opacity=".26" />
          <rect x={x} y={y - 3} width="44" height="8" rx="4" className="car-paint" />
          <rect x={x} y={y - 3} width="44" height="8" rx="4" fill="#fff" opacity=".34" />
        </g>
      ))}
      <circle
        cx={g.fuel[0]}
        cy={g.fuel[1] + 16}
        r="13"
        fill="none"
        stroke="#000"
        strokeOpacity=".26"
        strokeWidth="1.4"
      />

      <path d={g.headlight} fill="#10151d" stroke="#000" strokeOpacity=".5" strokeWidth="1.5" />
      <path d={g.headlight} fill="#d9ecff" opacity=".2" />
      <path d={g.daylight} fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
      <path d={g.taillight} fill="#7c0b1a" stroke="#000" strokeOpacity=".45" strokeWidth="1.4" />
      <path
        d={g.taillight}
        fill="none"
        stroke="#ff4a55"
        strokeWidth="3"
        strokeLinejoin="round"
        transform={`translate(${g.tail[0] * 0.04} 8) scale(.96)`}
      />
    </g>
  );
}

function Mirror({ g, part, uid }: { g: CarGeometry; part: DrawnParts['mirrors']; uid: string }) {
  return (
    <g>
      <path d={g.mirror} transform="translate(2 5)" fill="#000" opacity=".3" />
      <path d={g.mirror} className="car-paint" />
      <path d={g.mirror} fill={`url(#${uid}-shade)`} stroke="#000" strokeOpacity=".35" />
      {part && (
        <g key={part.finish} className="car-part car-part--pop">
          <path d={g.mirror} fill={finishFill(part.finish, uid)} stroke="#000" strokeOpacity=".5" />
          <path
            d={g.mirror}
            fill="none"
            stroke="#fff"
            strokeOpacity={shine[part.finish]}
            strokeWidth="1.4"
          />
        </g>
      )}
    </g>
  );
}

/** A part: its body in the chosen finish, and a thin line of light on its edge. */
function Part({
  d,
  edge,
  finish,
  uid,
  from,
  children,
}: {
  d: string;
  /** The edge that catches light. Defaults to no line. */
  edge?: string;
  finish: Finish;
  uid: string;
  from: 'left' | 'right' | 'below' | 'above' | 'pop';
  children?: ReactNode;
}) {
  return (
    <g className={`car-part car-part--${from}`}>
      <path
        d={d}
        fill={finishFill(finish, uid)}
        stroke="#05070a"
        strokeOpacity=".7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {edge && (
        <path
          d={edge}
          fill="none"
          stroke="#fff"
          strokeOpacity={shine[finish]}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {children}
    </g>
  );
}

type PartsProps = { g: CarGeometry; parts: DrawnParts; uid: string };

const archHalf = Math.sqrt(ARCH_RADIUS ** 2 - (340 - AXLE_Y) ** 2);

function FrontParts({ g, parts, uid }: PartsProps) {
  const [x] = g.nose;
  const end = g.frontAxle - archHalf;
  const { front, canards } = parts;
  const [cx, cy] = g.canards;
  return (
    <>
      {front?.slug === 'street-gt-front-splitter' && (
        <Part
          key={front.slug + front.finish}
          from="left"
          finish={front.finish}
          uid={uid}
          d={`M${x - 20} 341C${x - 12} 334 ${x + 2} 330 ${x + 14} 331L${end} 334V345L${x - 6} 349C${x - 16} 349 ${x - 22} 346 ${x - 20} 341Z`}
          edge={`M${x - 17} 341C${x - 8} 336 ${x + 4} 333 ${x + 14} 334L${end - 2} 337`}
        />
      )}
      {front?.slug === 'track-lip-aero-splitter' && (
        <Part
          key={front.slug + front.finish}
          from="left"
          finish={front.finish}
          uid={uid}
          d={`M${x - 42} 343L${x + 8} 336L${end} 336V350L${x - 38} 351C${x - 45} 351 ${x - 47} 344 ${x - 42} 343Z`}
          edge={`M${x - 40} 344L${x + 8} 338L${end - 2} 338`}
        >
          {/* Adjustable rods hold the plate, a fin closes its outer end. */}
          <path
            d={`M${x - 24} 342L${x - 3} 296M${x - 6} 340L${x + 10} 300`}
            stroke="#c9d0d8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={`M${x + 32} 336L${x + 40} 308H${x + 78}L${end - 3} 318V336Z`}
            fill={finishFill(front.finish, uid)}
            stroke="#05070a"
            strokeOpacity=".6"
          />
          <path
            d={`M${x + 41} 309.5H${x + 78}L${end - 4} 319`}
            fill="none"
            stroke="#fff"
            strokeOpacity={shine[front.finish]}
            strokeWidth="1.4"
          />
        </Part>
      )}
      {canards && (
        <Part
          key={canards.finish}
          from="left"
          finish={canards.finish}
          uid={uid}
          d={`M${cx - 26} ${cy + 14}C${cx - 6} ${cy + 10} ${cx + 22} ${cy - 2} ${cx + 48} ${cy - 20}L${cx + 52} ${cy - 10}C${cx + 34} ${cy + 8} ${cx + 4} ${cy + 20} ${cx - 24} ${cy + 20}ZM${cx - 20} ${cy + 42}C${cx} ${cy + 38} ${cx + 30} ${cy + 26} ${cx + 58} ${cy + 8}L${cx + 62} ${cy + 18}C${cx + 42} ${cy + 36} ${cx + 10} ${cy + 48} ${cx - 18} ${cy + 48}Z`}
          edge={`M${cx - 24} ${cy + 14}C${cx - 4} ${cy + 10} ${cx + 22} ${cy - 2} ${cx + 48} ${cy - 19}M${cx - 18} ${cy + 42}C${cx + 2} ${cy + 38} ${cx + 32} ${cy + 26} ${cx + 58} ${cy + 9}`}
        />
      )}
    </>
  );
}

function SideParts({ g, parts, uid }: PartsProps) {
  const { side, arches } = parts;
  const start = g.frontAxle + archHalf;
  const end = g.rearAxle - archHalf;
  return (
    <>
      {arches &&
        [g.frontAxle, g.rearAxle].map((x) => (
          <Flare key={x + arches.finish} x={x} finish={arches.finish} uid={uid} />
        ))}
      {side && (
        <Part
          key={side.finish}
          from="below"
          finish={side.finish}
          uid={uid}
          d={`M${start - 2} 330L${start + 30} 333H${end - 56}L${end - 12} 318L${end + 2} 320V349H${start + 6}Q${start - 4} 349 ${start - 2} 330Z`}
          edge={`M${start + 2} 332L${start + 30} 335H${end - 55}L${end - 11} 320`}
        >
          <path
            d={`M${start + 8} 343H${end - 4}`}
            stroke="#fff"
            strokeOpacity={shine[side.finish] * 0.4}
            strokeWidth="1.2"
          />
        </Part>
      )}
    </>
  );
}

/** A bolted arch flare: a band around the wheel arch with its rivets. */
function Flare({ x, finish, uid }: { x: number; finish: Finish; uid: string }) {
  const point = (radius: number, degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    return [x + radius * Math.cos(angle), AXLE_Y - radius * Math.sin(angle)].map((v) =>
      v.toFixed(1),
    );
  };
  const inner = ARCH_RADIUS - 3;
  const outer = ARCH_RADIUS + 19;
  const a = point(outer, -25);
  const b = point(outer, 205);
  const c = point(inner, 209);
  const d = point(inner, -29);
  const line = [point(outer - 2, 8), point(outer - 2, 172)];
  return (
    <Part
      from="pop"
      finish={finish}
      uid={uid}
      d={`M${a.join(' ')}A${outer} ${outer} 0 1 0 ${b.join(' ')}L${c.join(' ')}A${inner} ${inner} 0 1 1 ${d.join(' ')}Z`}
      edge={`M${line[0]!.join(' ')}A${outer - 2} ${outer - 2} 0 0 0 ${line[1]!.join(' ')}`}
    >
      {[0, 30, 60, 90, 120, 150, 180].map((degrees) => {
        const [px, py] = point(outer - 9, degrees);
        return (
          <g key={degrees}>
            <circle cx={px} cy={py} r="3.4" fill="#05070a" opacity=".6" />
            <circle cx={px} cy={py} r="2.2" fill="#d5dbe2" />
          </g>
        );
      })}
    </Part>
  );
}

function RearParts({ g, parts, uid, layer }: PartsProps & { layer: 'behind' | 'front' }) {
  const [dx, dy, slope] = g.deck;
  const [tx] = g.tail;
  const [ex, ey] = g.exhaust;
  const start = g.rearAxle + archHalf;
  const { rear, diffuser, exhaust } = parts;

  if (layer === 'behind') {
    return (
      <>
        {exhaust && (
          <g key={exhaust.slug + exhaust.finish} className="car-part car-part--right">
            <Tip
              x={ex}
              y={ey}
              big={exhaust.slug.startsWith('sport')}
              finish={exhaust.finish}
              uid={uid}
            />
          </g>
        )}
      </>
    );
  }

  return (
    <>
      {diffuser?.slug === 'race-fin-rear-diffuser' && (
        <Part
          key={diffuser.slug + diffuser.finish}
          from="right"
          finish={diffuser.finish}
          uid={uid}
          d={`M${start} 330C${start + 40} 322 ${tx - 30} 312 ${tx + 12} 308C${tx + 10} 322 ${tx + 6} 332 ${tx - 2} 340L${tx - 18} 350H${start + 8}Q${start} 350 ${start} 340Z`}
          edge={`M${start + 2} 331C${start + 40} 324 ${tx - 30} 314 ${tx + 10} 310`}
        >
          {[0, 22, 44].map((step) => (
            <path
              key={step}
              d={`M${tx - 62 + step} ${325 - step * 0.16}L${tx - 58 + step} 348`}
              stroke="#fff"
              strokeOpacity=".22"
              strokeWidth="2"
            />
          ))}
        </Part>
      )}
      {diffuser?.slug === 'vortex-carbon-diffuser' && (
        <Part
          key={diffuser.slug + diffuser.finish}
          from="right"
          finish={diffuser.finish}
          uid={uid}
          d={`M${start} 326L${tx - 40} 308L${tx + 14} 304L${tx + 20} 322L${tx - 2} 342L${tx - 20} 356H${start + 10}L${start} 342Z`}
          edge={`M${start + 2} 327L${tx - 40} 310L${tx + 13} 306`}
        >
          {[0, 20, 40, 60].map((step) => (
            <path
              key={step}
              d={`M${tx - 72 + step} ${320 - step * 0.2}L${tx - 76 + step} 355L${tx - 66 + step} 355Z`}
              fill="#05070a"
              fillOpacity=".55"
              stroke="#fff"
              strokeOpacity=".28"
            />
          ))}
        </Part>
      )}
      {rear?.slug === 'slim-spoiler-overlay' && (
        <g key={rear.slug + rear.finish} transform={`translate(${dx} ${dy}) rotate(${slope})`}>
          <Part
            from="above"
            finish={rear.finish}
            uid={uid}
            d="M-46 1C-22 -3 0 -8 20 -15L23 -10C14 0 0 6 -18 7Z"
            edge="M-42 0C-20 -4 0 -9 19 -14"
          />
        </g>
      )}
      {rear?.slug === 'ducktail-classic-spoiler' && (
        <g key={rear.slug + rear.finish} transform={`translate(${dx} ${dy}) rotate(${slope})`}>
          <Part
            from="above"
            finish={rear.finish}
            uid={uid}
            d="M-84 2C-46 -4 -8 -16 30 -34L36 -27C34 -12 26 4 14 14C-10 12 -50 9 -84 2Z"
            edge="M-80 1C-44 -5 -6 -17 30 -33"
          />
        </g>
      )}
      {rear?.slug === 'gt-wing-1400' && (
        <g key={rear.slug + rear.finish} transform={`translate(${dx - 26} ${dy})`}>
          <Part
            from="above"
            finish={rear.finish}
            uid={uid}
            d="M-22 2L-10 -46C-7 -58 4 -62 16 -62L22 -54C12 -54 6 -50 4 -42L-4 2Z"
          >
            <path
              d="M12 2L22 -48L34 -52L27 2Z"
              fill="#20242b"
              stroke="#05070a"
              strokeOpacity=".6"
            />
            {/* The blade is seen end-on, behind its end plate. */}
            <path
              d="M-34 -58C-14 -74 26 -78 66 -86L70 -76C46 -62 0 -52 -30 -52Z"
              fill={finishFill(rear.finish, uid)}
              stroke="#05070a"
            />
            <path
              d="M-38 -80L62 -100C68 -101 72 -98 73 -93L77 -62C78 -56 74 -53 69 -52L-24 -42C-31 -41 -34 -44 -36 -49L-43 -71C-44 -76 -43 -79 -38 -80Z"
              fill={finishFill(rear.finish, uid)}
              stroke="#05070a"
              strokeOpacity=".8"
            />
            <path
              d="M-37 -78L62 -98C67 -99 70 -96 71 -92"
              fill="none"
              stroke="#fff"
              strokeOpacity={shine[rear.finish]}
              strokeWidth="1.8"
            />
            <path d="M-20 -60L56 -74" stroke="#fff" strokeOpacity=".2" strokeWidth="1.4" />
          </Part>
        </g>
      )}
    </>
  );
}

function Tip({
  x,
  y,
  big,
  finish,
  uid,
}: {
  x: number;
  y: number;
  big: boolean;
  finish: Finish;
  uid: string;
}) {
  const r = big ? 10 : 7.5;
  const length = big ? 34 : 26;
  const fill = finish.startsWith('carbon') ? `url(#${uid}-carbon)` : `url(#${uid}-metal)`;
  return (
    <g transform={`translate(${x - 6} ${y})`}>
      <rect
        x="0"
        y={-r}
        width={length}
        height={r * 2}
        rx="2"
        fill={fill}
        stroke="#05070a"
        strokeOpacity=".7"
      />
      <path d={`M2 ${-r + 3}H${length - 3}`} stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" />
      <ellipse cx={length} cy="0" rx="4" ry={r} fill="#07090c" stroke="#d5dbe2" strokeWidth="1.8" />
    </g>
  );
}

const turn = (count: number) => Array.from({ length: count }, (_, index) => (360 / count) * index);

function Tyre({ uid, rim }: { uid: string; rim: number }) {
  return (
    <>
      <circle r={WHEEL_RADIUS} fill={`url(#${uid}-tyre)`} />
      <circle
        r={(WHEEL_RADIUS + rim) / 2 + 2}
        fill="none"
        stroke="#fff"
        strokeOpacity=".08"
        strokeWidth="1.4"
      />
      <circle r={rim + 1.5} fill="#050608" />
      {/* Disc and caliper stay still behind the spokes. */}
      <circle r={rim * 0.72} fill="#7f8792" />
      <circle r={rim * 0.72} fill="none" stroke="#5a626d" strokeWidth="5" strokeDasharray="2 5" />
      <circle r={rim * 0.32} fill="#3a4049" />
    </>
  );
}

/** Factory wheel: five wide silver spokes on a tall tyre. */
function StockWheel({ uid }: { uid: string }) {
  const rim = 54;
  return (
    <>
      <Tyre uid={uid} rim={rim} />
      {turn(5).map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M-7 -10L-15 -51H-3L0 -34L3 -51H15L7 -10Z"
          fill={`url(#${uid}-metal)`}
          stroke="#4d555f"
          strokeWidth=".8"
        />
      ))}
      <circle r={rim - 1.5} fill="none" stroke={`url(#${uid}-metal)`} strokeWidth="4" />
      <Hub fill={`url(#${uid}-metal)`} />
    </>
  );
}

/** RS-01: ten thin twin spokes on a larger rim, so the tyre is lower. */
function ForgedWheel({ finish, uid }: { finish: Finish; uid: string }) {
  const rim = 63;
  const matte = finish === 'matte-black';
  const face = matte ? '#343942' : '#14171c';
  const light = matte ? 0.28 : 0.72;
  return (
    <>
      <Tyre uid={uid} rim={rim} />
      <path d="M-44 -14A46 46 0 0 1 -18 -43L-13 -33A35 35 0 0 0 -33 -10Z" fill="#c8102e" />
      {turn(10).map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M-4.5 -8L-8.5 -61H-4L-1 -26L1 -26L4 -61H8.5L4.5 -8Z"
            fill={face}
            stroke="#05070a"
            strokeWidth=".7"
          />
          <path
            d="M-7.4 -59L-4.2 -14M5 -59L2.4 -26"
            stroke="#fff"
            strokeOpacity={light}
            strokeWidth="1.1"
          />
        </g>
      ))}
      <circle r={rim - 1} fill="none" stroke={face} strokeWidth="5" />
      <circle r={rim + 1} fill="none" stroke="#fff" strokeOpacity={light} strokeWidth="1.4" />
      <Hub fill={face} light={light} />
    </>
  );
}

function Hub({ fill, light = 0.5 }: { fill: string; light?: number }) {
  return (
    <>
      <circle r="14" fill={fill} stroke="#05070a" strokeOpacity=".5" />
      {turn(5).map((angle) => (
        <circle key={angle} transform={`rotate(${angle + 36})`} cy="-9" r="1.9" fill="#0b0d11" />
      ))}
      <circle r="5" fill="#0b0d11" stroke="#fff" strokeOpacity={light} strokeWidth="1" />
    </>
  );
}

/** Centre of a slot on the drawing, for the pointer and for the buttons over the car. */
export function slotPoint(shape: BodyShape, slot: Slot): [number, number] {
  const g = geometry[shape];
  const middle = (g.frontAxle + g.rearAxle) / 2;
  switch (slot) {
    case 'front':
      return [g.nose[0] + 6, 340];
    case 'canards':
      return [g.canards[0] + 20, g.canards[1] + 10];
    case 'side':
      return [middle, 338];
    case 'arches':
      return [g.rearAxle, AXLE_Y - ARCH_RADIUS - 8];
    case 'rear':
      return [g.deck[0], g.deck[1] - 10];
    case 'diffuser':
      return [g.tail[0] - 34, 334];
    case 'exhaust':
      return [g.exhaust[0] + 18, g.exhaust[1]];
    case 'wheels':
      return [g.frontAxle, AXLE_Y];
    case 'ride':
      return [g.rearAxle, AXLE_Y];
    case 'mirrors':
      return [g.nose[0] + 380, 160];
  }
}

function Pointer({ g, slot }: { g: CarGeometry; slot: Slot }) {
  const shape = (Object.keys(geometry) as BodyShape[]).find((key) => geometry[key] === g)!;
  const [x, y] = slotPoint(shape, slot);
  return (
    <g key={slot} className="car-pointer" transform={`translate(${x} ${y})`}>
      <circle r="13" fill="none" stroke="#fff" strokeWidth="5" />
      <circle r="13" fill="none" stroke="#c8102e" strokeWidth="2.6" />
    </g>
  );
}
