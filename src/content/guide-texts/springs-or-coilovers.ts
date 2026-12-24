/* Guide: lowering springs or coilovers. */
import { variantsOf } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { GuideText } from './types';

const base = { car: 'volkswagen-golf-7-8', paint: 'graphite' } as const;
const low = { ...base, parts: variantsOf({ ride: ['street-comfort-coilovers', 'gloss-black'] }) };

export const springsOrCoilovers: Localized<GuideText> = {
  en: {
    sections: [
      {
        id: 'compare',
        heading: 'Springs and coilovers side by side',
        blocks: [
          {
            table: {
              caption: 'Lowering springs and coilovers compared',
              head: ['', 'Lowering springs', 'Coilovers'],
              rows: [
                ['Price here', '1,199 PLN', '4,299 PLN'],
                ['Lowering', 'one value, 35 mm', 'you set it, 30 to 70 mm'],
                ['Damping', 'the factory dampers stay', '32 settings'],
                ['Comfort', 'close to factory', 'depends on the setting'],
                [
                  'Work',
                  'one day, spring compressor needed',
                  'one day and an evening of adjusting',
                ],
                [
                  'Good for',
                  'a daily car that should look lower',
                  'circuit days, a car changed often',
                ],
              ],
            },
          },
          {
            figures: [
              { build: { ...base, parts: {} }, view: 'stance', caption: 'Factory height' },
              { build: low, view: 'stance', caption: 'Coilovers at 50 mm, drawn to scale' },
            ],
          },
        ],
      },
      {
        id: 'springs',
        heading: 'When springs are enough',
        blocks: [
          'A progressive spring is soft at the start of its travel and stiffens as it is pressed. On a smooth road the car feels almost like before, in a corner it leans less. You keep the factory dampers, so the bill stays low.',
          'There is a condition: the dampers must be healthy. A shorter spring makes them work lower in their travel, and a worn one gives up within months. With more than about 80,000 km on the clock, plan new dampers in the same visit, because taking the strut apart costs the same either way.',
        ],
      },
      {
        id: 'coilovers',
        heading: 'What you pay for in coilovers',
        blocks: [
          'A threaded body lets you set the height of each corner, and a knob sets how firmly the damper resists. You can raise the car for winter, level it after adding a wing and lower it for a show. Spring and damper come from one maker, so they match.',
          'It also asks something of you. The thread needs cleaning before winter, otherwise the collar seizes. Every change of height moves the camber and toe, so a geometry check follows. If you will set it once and never touch it again, springs do the same for a quarter of the price.',
        ],
      },
      {
        id: 'after',
        heading: 'What to do after lowering',
        blocks: [
          {
            list: [
              'Drive about 100 km so the springs settle, then have the wheel geometry set.',
              'Check the headlight level, because the car now shines lower or higher.',
              'Cars with radar or a camera behind the windscreen may need them calibrated.',
              'Measure the clearance again before you add a splitter: 35 mm off the height is 35 mm off the ramp angle.',
              'In a wheel with a low ET check that the tyre does not touch the arch with four people on board.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'How much can I lower a daily car?',
        a: 'From 25 to 35 mm is a value most roads and car parks accept. Below that you start to plan routes around speed bumps, especially with a splitter.',
      },
      {
        q: 'Do lowering springs wear the dampers out?',
        a: 'They shorten their life, because the damper works in a lower part of its travel and has less room before the bump stop. The larger the drop, the more it matters.',
      },
      {
        q: 'Does lowering have to be recorded in the documents?',
        a: 'Rules differ by country. Keep the approval papers for the springs or the kit and ask at an inspection station before the work, not after it.',
      },
    ],
  },
  pl: {
    sections: [
      {
        id: 'compare',
        heading: 'Sprężyny i gwint obok siebie',
        blocks: [
          {
            table: {
              caption: 'Porównanie sprężyn obniżających i gwintu',
              head: ['', 'Sprężyny obniżające', 'Gwint'],
              rows: [
                ['Cena tutaj', '1199 zł', '4299 zł'],
                ['Obniżenie', 'jedna wartość, 35 mm', 'ustawiasz sam, od 30 do 70 mm'],
                ['Tłumienie', 'zostają fabryczne amortyzatory', '32 stopnie'],
                ['Komfort', 'zbliżony do fabrycznego', 'zależy od ustawienia'],
                [
                  'Praca',
                  'jeden dzień, potrzebny ściągacz do sprężyn',
                  'jeden dzień i wieczór regulacji',
                ],
                [
                  'Dla kogo',
                  'auto na co dzień, które ma być niższe',
                  'dni torowe, auto często zmieniane',
                ],
              ],
            },
          },
          {
            figures: [
              { build: { ...base, parts: {} }, view: 'stance', caption: 'Wysokość fabryczna' },
              { build: low, view: 'stance', caption: 'Gwint ustawiony na 50 mm, rysunek w skali' },
            ],
          },
        ],
      },
      {
        id: 'springs',
        heading: 'Kiedy wystarczą sprężyny',
        blocks: [
          'Sprężyna progresywna jest miękka na początku skoku i twardnieje w miarę ściskania. Na równej drodze auto jeździ prawie jak wcześniej, a w zakręcie mniej się przechyla. Zostają fabryczne amortyzatory, więc rachunek jest niski.',
          'Jest jeden warunek: amortyzatory muszą być sprawne. Krótsza sprężyna każe im pracować niżej w skoku i zużyty poddaje się w kilka miesięcy. Przy przebiegu powyżej około 80 tysięcy kilometrów zaplanuj nowe amortyzatory przy tej samej wizycie, bo rozebranie kolumny i tak kosztuje tyle samo.',
        ],
      },
      {
        id: 'coilovers',
        heading: 'Za co płacisz przy gwincie',
        blocks: [
          'Gwintowany korpus pozwala ustawić wysokość każdego narożnika, a pokrętło siłę tłumienia. Możesz podnieść auto na zimę, wyrównać je po dołożeniu skrzydła i obniżyć na zlot. Sprężyna i amortyzator są od jednego producenta, więc do siebie pasują.',
          'Gwint czegoś też wymaga. Przed zimą trzeba go czyścić, inaczej pierścień się zapiecze. Każda zmiana wysokości rusza pochylenie i zbieżność kół, więc potem trzeba sprawdzić geometrię. Jeśli ustawisz go raz i już nie dotkniesz, sprężyny zrobią to samo za jedną czwartą ceny.',
        ],
      },
      {
        id: 'after',
        heading: 'Co zrobić po obniżeniu',
        blocks: [
          {
            list: [
              'Przejedź około 100 km, żeby sprężyny osiadły, i dopiero wtedy ustaw geometrię.',
              'Sprawdź ustawienie świateł, bo auto świeci teraz inaczej.',
              'Auta z radarem albo kamerą za szybą mogą wymagać kalibracji.',
              'Zmierz prześwit jeszcze raz, zanim dołożysz splitter: 35 mm niżej to mniejszy kąt najazdu na podjazd.',
              'Przy feldze z niskim ET sprawdź, czy opona nie dotyka błotnika z czterema osobami w środku.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'O ile można obniżyć auto na co dzień?',
        a: 'Od 25 do 35 mm to wartość, którą wybacza większość dróg i parkingów. Niżej zaczynasz planować trasę z myślą o progach, zwłaszcza ze splitterem.',
      },
      {
        q: 'Czy sprężyny obniżające niszczą amortyzatory?',
        a: 'Skracają ich życie, bo amortyzator pracuje w niższej części skoku i ma mniej miejsca do odboju. Im większe obniżenie, tym bardziej to widać.',
      },
      {
        q: 'Czy obniżenie trzeba wpisać w dokumenty?',
        a: 'Przepisy zależą od kraju. Zachowaj dokumenty homologacyjne sprężyn albo zestawu i zapytaj na stacji kontroli przed montażem, a nie po nim.',
      },
    ],
  },
};
