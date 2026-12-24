/*
 * Geometry of the three drawn body types, seen from the left side on a 1200 x 420 sheet.
 *
 * The ground is at y = 372 and one real metre is about 235 units, so wheelbase, height
 * and overhangs keep the proportions of a real coupe, saloon and hatchback. The shapes
 * are our own drawings of a body type, not copies of a particular model.
 */
import type { BodyShape } from '@/lib/configurator';

export const GROUND = 372;
export const WHEEL_RADIUS = 76;
export const AXLE_Y = GROUND - WHEEL_RADIUS;
export const ARCH_RADIUS = 87;
/** Units per real millimetre, used to lower the body by a true amount. */
export const UNITS_PER_MM = 0.2;

export type CarGeometry = {
  frontAxle: number;
  rearAxle: number;
  /** Upper outline, from the front bumper's lower edge over the roof to the rear one. */
  outline: string;
  /** Lowest points of the bumpers: x, y. */
  nose: [number, number];
  tail: [number, number];
  glass: string;
  /** Upright bars that divide the side glass. */
  pillars: string[];
  doors: string[];
  handles: [number, number][];
  /** Line of light along the shoulder and the pressed line above the sill. */
  shoulder: string;
  lowerCrease: string;
  bonnetLine: string;
  /** Seams between the bumpers and the body. */
  seams: string[];
  headlight: string;
  daylight: string;
  taillight: string;
  intake: string;
  rearInsert: string;
  mirror: string;
  fuel: [number, number];
  /** Where a spoiler sits: x, y and slope of the boot edge in degrees. */
  deck: [number, number, number];
  exhaust: [number, number];
  canards: [number, number];
};

export const geometry: Record<BodyShape, CarGeometry> = {
  coupe: {
    frontAxle: 295,
    rearAxle: 902,
    outline:
      'C104 322 100 302 101 280C102 256 108 238 126 224C150 206 190 194 232 187C300 175 364 167 430 161C470 131 522 93 578 77C630 63 700 61 752 69C824 80 890 109 950 135C982 138 1020 136 1052 135C1072 134 1088 135 1094 138C1096 146 1090 152 1090 162C1092 182 1097 202 1102 214C1108 226 1108 246 1106 262C1104 290 1099 314 1086 334',
    nose: [114, 336],
    tail: [1088, 334],
    glass:
      'M466 160C504 128 548 100 594 91C642 81 700 81 745 88C800 97 852 119 892 142C872 150 842 154 802 156C690 162 560 164 466 160Z',
    pillars: ['M716 84L742 84L748 160L726 161Z'],
    doors: [
      'M456 166C442 202 438 262 448 316L720 320C742 314 752 282 755 242C757 212 753 182 747 161',
    ],
    handles: [[684, 200]],
    shoulder: 'M150 226C300 200 500 204 700 200C860 196 980 186 1092 180',
    lowerCrease: 'M392 304C520 282 700 282 806 306',
    bonnetLine: 'M168 214C250 196 350 184 438 178',
    seams: ['M206 224C204 236 208 246 214 252', 'M988 262C1016 240 1060 226 1108 222'],
    headlight: 'M121 236C138 218 176 206 226 201C218 216 194 228 164 235C148 239 130 241 121 236Z',
    daylight: 'M132 234C154 222 184 212 212 207',
    taillight: 'M1094 176C1062 171 1030 172 1010 178C1026 193 1062 200 1099 200Z',
    intake: 'M103 290L146 280C158 292 157 312 146 324L111 322C106 312 104 302 103 290Z',
    rearInsert: 'M984 326C1020 318 1062 312 1099 310C1096 322 1092 330 1085 337L1066 342H976Z',
    mirror: 'M470 168C472 154 486 148 508 149C518 150 522 156 520 164C517 172 500 176 482 176Z',
    fuel: [836, 196],
    deck: [1074, 136, 2],
    exhaust: [1078, 326],
    canards: [128, 268],
  },
  sedan: {
    frontAxle: 250,
    rearAxle: 908,
    outline:
      'C62 318 58 296 59 270C60 246 66 227 84 213C112 195 160 185 210 178C286 167 350 159 404 153C446 118 500 76 556 60C610 46 690 44 748 50C820 58 886 90 952 126C988 129 1050 127 1100 127C1122 127 1136 128 1141 131C1143 139 1136 146 1136 156C1138 178 1143 198 1148 210C1154 222 1154 244 1152 260C1150 288 1146 312 1132 332',
    nose: [74, 334],
    tail: [1134, 332],
    glass:
      'M440 153C478 116 522 83 566 75C620 65 690 63 742 69C800 76 852 102 900 134C880 144 850 148 800 150C680 156 550 157 440 153Z',
    pillars: ['M640 66L660 66L664 154L646 155Z', 'M806 82L816 87L826 148L818 149Z'],
    doors: [
      'M428 160C416 196 412 258 420 316L646 320L652 156',
      'M652 156L648 320L814 318C812 290 824 256 846 230C850 200 848 176 842 150',
    ],
    handles: [
      [592, 194],
      [786, 191],
    ],
    shoulder: 'M108 218C270 192 470 197 660 193C850 189 1000 180 1138 174',
    lowerCrease: 'M348 304C480 282 690 282 812 306',
    bonnetLine: 'M128 204C220 187 320 175 410 169',
    seams: ['M168 216C164 230 166 242 170 250', 'M994 262C1030 240 1090 224 1154 220'],
    headlight: 'M80 226C98 210 138 199 190 194C182 210 156 222 124 228C106 232 88 232 80 226Z',
    daylight: 'M92 225C114 213 146 204 176 200',
    taillight: 'M1140 172C1106 166 1068 167 1042 173C1052 190 1096 199 1145 199Z',
    intake: 'M61 284L106 274C118 286 117 308 106 320L69 318C64 308 62 296 61 284Z',
    rearInsert: 'M990 326C1040 316 1100 309 1147 307C1144 320 1139 328 1131 336L1112 342H982Z',
    mirror: 'M448 161C450 147 464 141 486 142C496 143 500 149 498 157C495 165 478 169 460 169Z',
    fuel: [940, 186],
    deck: [1122, 128, 2],
    exhaust: [1122, 324],
    canards: [88, 262],
  },
  hatch: {
    frontAxle: 290,
    rearAxle: 908,
    outline:
      'C100 318 96 296 97 270C98 245 104 225 122 211C148 193 190 183 236 176C300 167 356 159 408 153C450 116 502 74 560 58C620 44 720 40 800 43C880 46 940 53 984 62C1016 78 1046 118 1064 152C1072 158 1076 166 1078 178C1082 192 1090 204 1095 214C1101 226 1101 246 1099 262C1097 290 1093 314 1082 332',
    nose: [112, 334],
    tail: [1084, 332],
    glass:
      'M444 153C482 114 526 81 572 73C640 61 760 58 846 63C888 66 914 72 930 82C946 104 950 122 944 134C890 148 700 157 444 153Z',
    pillars: ['M650 63L672 62L676 154L656 155Z', 'M838 62L850 63L862 146L850 147Z'],
    doors: [
      'M432 160C420 196 416 258 424 316L656 320L662 156',
      'M662 156L658 320L814 318C812 290 824 256 846 230C856 202 862 176 864 146',
    ],
    handles: [
      [602, 194],
      [796, 190],
    ],
    shoulder: 'M146 218C300 193 480 197 670 192C840 187 960 180 1076 176',
    lowerCrease: 'M388 304C510 282 700 282 812 306',
    bonnetLine: 'M166 203C250 187 330 175 414 169',
    seams: ['M206 214C202 228 204 240 209 249', 'M994 262C1020 240 1056 226 1101 221'],
    headlight: 'M118 224C136 208 176 197 226 192C219 208 194 220 162 226C144 230 126 230 118 224Z',
    daylight: 'M130 223C152 211 182 202 212 198',
    taillight: 'M1074 166C1046 164 1018 168 1002 176C1010 192 1048 202 1089 202Z',
    intake: 'M99 284L144 274C156 286 155 308 144 320L107 318C102 308 100 296 99 284Z',
    rearInsert: 'M990 326C1024 317 1062 310 1095 308C1092 320 1088 328 1081 336L1062 342H982Z',
    mirror: 'M452 161C454 147 468 141 490 142C500 143 504 149 502 157C499 165 482 169 464 169Z',
    fuel: [946, 184],
    deck: [976, 60, 10],
    exhaust: [1074, 324],
    canards: [126, 262],
  },
};

/** Closes an outline along the bottom, with both wheel arches cut out. */
export function bodyPath(shape: CarGeometry): string {
  const half = Math.sqrt(ARCH_RADIUS ** 2 - (340 - AXLE_Y) ** 2);
  const arch = (x: number) =>
    `L${x + half} 340A${ARCH_RADIUS} ${ARCH_RADIUS} 0 1 0 ${x - half} 340`;
  const [x, y] = shape.nose;
  return `M${x} ${y}${shape.outline}${arch(shape.rearAxle)}${arch(shape.frontAxle)}L${x + 18} 341Q${x + 4} 341 ${x} ${y}Z`;
}
