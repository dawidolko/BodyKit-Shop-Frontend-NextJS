/*
 * List of guides: addresses, titles, search descriptions and the drawing of each one.
 * The texts live in guide-texts/, so the search box does not have to download them.
 */
import { variantsOf, type Build } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { View } from '@/lib/views';

export type Guide = {
  slug: string;
  title: Localized;
  metaTitle: Localized;
  metaDescription: Localized;
  lead: Localized;
  minutes: number;
  updated: string;
  /** Catalogue parts the text is about. */
  products: string[];
  /** The set drawn on the page and opened by its button. */
  build: Build;
  view?: View;
};

export const guides: Guide[] = [
  {
    slug: 'front-splitter',
    title: {
      en: 'Front splitter: what it does and how to pick one',
      pl: 'Splitter przedni: co daje i jak go dobrać',
    },
    metaTitle: {
      en: 'Front splitter: what it does, how to choose | BodyKit',
      pl: 'Splitter przedni: co daje i jak go dobrać | BodyKit',
    },
    metaDescription: {
      en: 'What a front splitter does at road and track speed, how far it may stick out, how much ground clearance to keep and which version suits your car.',
      pl: 'Co daje splitter przedni na drodze i na torze, jak daleko może wystawać, ile prześwitu zostawić i którą wersję wybrać do swojego auta.',
    },
    lead: {
      en: 'On the road a splitter is mostly about looks, on a circuit it starts to work. The difference is in the overhang, the way it is mounted and the ramp you drive over every day.',
      pl: 'Na drodze splitter to głównie wygląd, na torze zaczyna pracować. Różnicę robi wysunięcie, sposób mocowania i podjazd, po którym jeździsz codziennie.',
    },
    minutes: 5,
    updated: '2026-12-24',
    products: ['street-gt-front-splitter', 'track-lip-aero-splitter', 'aero-fin-canards'],
    build: {
      car: 'bmw-3-series-g20',
      paint: 'white',
      parts: variantsOf({ front: ['street-gt-front-splitter', 'gloss-black'] }),
    },
    view: 'nose',
  },
  {
    slug: 'abs-frp-carbon',
    title: {
      en: 'ABS, FRP or carbon: which material for a body kit',
      pl: 'ABS, laminat czy karbon: z czego wybrać dokładki',
    },
    metaTitle: {
      en: 'ABS vs FRP vs carbon body kit: how to choose | BodyKit',
      pl: 'Dokładki ABS czy karbon? Porównanie z laminatem | BodyKit',
    },
    metaDescription: {
      en: 'ABS bends, FRP is easy to repair, carbon is light and costs the most. Compare weight, price, painting and what happens after hitting a kerb.',
      pl: 'ABS się ugina, laminat łatwo naprawić, karbon jest lekki i najdroższy. Porównanie wagi, ceny, lakierowania i tego, co się dzieje po krawężniku.',
    },
    lead: {
      en: 'The same shape can cost 749 or 1,639 PLN. Here is what you pay for, what survives a kerb and which version needs a paint shop.',
      pl: 'Ten sam kształt może kosztować 749 albo 1639 zł. Sprawdź, za co płacisz, co przeżyje krawężnik i która wersja wymaga lakiernika.',
    },
    minutes: 5,
    updated: '2026-12-24',
    products: ['street-gt-front-splitter', 'vortex-carbon-diffuser', 'carbon-mirror-caps'],
    build: {
      car: 'bmw-4-series-g22',
      paint: 'green',
      parts: variantsOf({
        front: ['street-gt-front-splitter', 'carbon-gloss'],
        mirrors: ['carbon-mirror-caps', 'carbon-gloss'],
        diffuser: ['vortex-carbon-diffuser', 'carbon-gloss'],
      }),
    },
  },
  {
    slug: 'spoiler-ducktail-wing',
    title: {
      en: 'Lip spoiler, ducktail or wing: which one to choose',
      pl: 'Lotka, ducktail czy skrzydło: co wybrać na tył auta',
    },
    metaTitle: {
      en: 'Ducktail vs spoiler vs wing: which to choose | BodyKit',
      pl: 'Lotka, ducktail czy skrzydło? Jaki spoiler | BodyKit',
    },
    metaDescription: {
      en: 'How a lip, a ducktail and a free-standing wing differ in height, work, fitting and price, with all three drawn on the same car for comparison.',
      pl: 'Czym różni się lotka, spoiler ducktail i wolnostojące skrzydło: wysokość, działanie, montaż i cena. Wszystkie trzy na rysunku tego samego auta.',
    },
    lead: {
      en: 'Three parts for the same edge of the boot lid, three different jobs. See all of them on one car before you decide.',
      pl: 'Trzy części na tę samą krawędź klapy i trzy różne zadania. Zobacz je na jednym aucie, zanim zdecydujesz.',
    },
    minutes: 5,
    updated: '2026-12-24',
    products: ['slim-spoiler-overlay', 'ducktail-classic-spoiler', 'gt-wing-1400'],
    build: {
      car: 'toyota-gr86',
      paint: 'yellow',
      parts: variantsOf({ rear: ['gt-wing-1400', 'gloss-black'] }),
    },
    view: 'tail',
  },
  {
    slug: 'fitting-with-3m-tape',
    title: {
      en: 'How to fit a spoiler or side skirts with 3M tape',
      pl: 'Jak przykleić spoiler i dokładki na taśmę 3M',
    },
    metaTitle: {
      en: 'How to fit a spoiler with 3M VHB tape: 7 steps | BodyKit',
      pl: 'Montaż spoilera na taśmę 3M krok po kroku | BodyKit',
    },
    metaDescription: {
      en: 'Fit a spoiler, splitter or side skirts with 3M VHB tape: temperature, cleaning, pressure and how many hours to wait before washing the car.',
      pl: 'Montaż spoilera, splittera i progów na taśmę 3M VHB: temperatura, odtłuszczanie, docisk i ile godzin odczekać przed myjnią.',
    },
    lead: {
      en: 'Most parts that fall off were stuck to a cold or greasy panel. Seven steps, one afternoon and a day of patience.',
      pl: 'Większość dokładek, które odpadły, przyklejono do zimnej albo tłustej blachy. Siedem kroków, jedno popołudnie i doba cierpliwości.',
    },
    minutes: 6,
    updated: '2026-12-24',
    products: ['ducktail-classic-spoiler', 'street-line-side-skirts', 'slim-spoiler-overlay'],
    build: {
      car: 'volkswagen-golf-7-8',
      paint: 'blue',
      parts: variantsOf({
        rear: ['ducktail-classic-spoiler', 'gloss-black'],
        side: ['street-line-side-skirts', 'gloss-black'],
      }),
    },
    view: 'tail',
  },
  {
    slug: 'wheel-offset-calculator',
    title: {
      en: 'Wheel offset calculator: will the new wheel fit',
      pl: 'Kalkulator ET felg: czy nowe koło się zmieści',
    },
    metaTitle: {
      en: 'Wheel offset calculator: ET, width and spacers | BodyKit',
      pl: 'Kalkulator ET felg: szerokość, offset, dystanse | BodyKit',
    },
    metaDescription: {
      en: 'Enter the width and ET of your wheel and the new one. See how many millimetres it moves towards the arch and the damper, spacers included.',
      pl: 'Wpisz szerokość i ET obecnej oraz nowej felgi. Zobacz, o ile milimetrów koło zbliży się do błotnika i do amortyzatora, także z dystansem.',
    },
    lead: {
      en: 'ET says where the hub sits in the wheel. Two numbers from the old rim and two from the new one are enough to know how far the edges move.',
      pl: 'ET mówi, gdzie w feldze siedzi piasta. Dwie liczby ze starej felgi i dwie z nowej wystarczą, żeby wiedzieć, o ile przesuną się krawędzie.',
    },
    minutes: 5,
    updated: '2026-12-24',
    products: ['rs01-forged-wheels-19', 'hubcentric-spacers-20mm', 'widebody-flare-kit'],
    build: {
      car: 'subaru-brz-zd8',
      paint: 'blue',
      parts: variantsOf({ wheels: ['rs01-forged-wheels-19', 'matte-black'] }),
    },
    view: 'wheel',
  },
  {
    slug: 'springs-or-coilovers',
    title: {
      en: 'Lowering springs or coilovers: what to choose',
      pl: 'Sprężyny obniżające czy gwint: co wybrać',
    },
    metaTitle: {
      en: 'Lowering springs vs coilovers: which to choose | BodyKit',
      pl: 'Sprężyny obniżające czy gwint? Porównanie | BodyKit',
    },
    metaDescription: {
      en: 'Springs lower the car once and cost less, coilovers let you set height and damping. Compare the price, comfort, geometry and work involved.',
      pl: 'Sprężyny obniżają raz i kosztują mniej, gwint pozwala ustawić wysokość i tłumienie. Porównanie ceny, komfortu, geometrii i zakresu prac.',
    },
    lead: {
      en: 'Both close the gap over the wheel. One is a single decision for years, the other one is a tool you have to learn to set.',
      pl: 'Jedno i drugie zamyka szparę nad kołem. Sprężyny to jedna decyzja na lata, gwint to narzędzie, które trzeba umieć ustawić.',
    },
    minutes: 5,
    updated: '2026-12-24',
    products: ['sport-lowering-springs-35', 'street-comfort-coilovers', 'hubcentric-spacers-20mm'],
    build: {
      car: 'volkswagen-golf-7-8',
      paint: 'graphite',
      parts: variantsOf({
        ride: ['street-comfort-coilovers', 'gloss-black'],
        side: ['street-line-side-skirts', 'gloss-black'],
      }),
    },
    view: 'side',
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
