/* Guide: lip, ducktail or free-standing wing. */
import { variantsOf } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { GuideText } from './types';

const base = { car: 'toyota-gr86', paint: 'yellow' } as const;
const lip = { ...base, parts: variantsOf({ rear: ['slim-spoiler-overlay', 'gloss-black'] }) };
const duck = { ...base, parts: variantsOf({ rear: ['ducktail-classic-spoiler', 'gloss-black'] }) };
const wing = { ...base, parts: variantsOf({ rear: ['gt-wing-1400', 'gloss-black'] }) };

export const spoilerDucktailWing: Localized<GuideText> = {
  en: {
    sections: [
      {
        id: 'side-by-side',
        heading: 'All three on the same car',
        blocks: [
          {
            figures: [
              { build: lip, view: 'tail', caption: 'Lip: 18 mm thick, 30 mm longer' },
              { build: duck, view: 'tail', caption: 'Ducktail: 55 mm up' },
              { build: wing, view: 'tail', caption: 'Wing: 1400 mm wide, on uprights' },
            ],
          },
          'The drawing uses one coupe so that the shapes can be compared. Which of them is made for your model is shown in the configurator.',
          {
            table: {
              caption: 'Lip, ducktail and wing compared',
              head: ['', 'Lip', 'Ducktail', 'Free-standing wing'],
              rows: [
                [
                  'What it does',
                  'draws the edge of the boot',
                  'moves the point where air leaves the body',
                  'makes its own downforce',
                ],
                ['Works from', 'looks only', 'about 100 km/h', 'about 120 km/h, on a circuit'],
                ['Fitting', 'tape', 'tape', 'bolts through the boot lid'],
                ['Can it be undone', 'yes', 'yes', 'holes stay'],
                [
                  'View in the mirror',
                  'no change',
                  'slightly less glass',
                  'the wing crosses the view',
                ],
                ['Price here', 'from 409 PLN', 'from 859 PLN', 'from 2,499 PLN'],
              ],
            },
          },
        ],
      },
      {
        id: 'spoiler-or-wing',
        heading: 'A spoiler spoils, a wing works',
        blocks: [
          'The words are used for the same thing, yet they name two different jobs. A spoiler is attached to the body and changes the air that already flows over it. Without one the stream follows the boot lid down and pulls the rear axle up. A sharp edge breaks it off earlier, so there is less lift.',
          'A wing stands in clean air on uprights and has a profile of its own. Air flows on both sides of it, just like on the wing of a plane turned upside down, so it can press the axle down rather than only stop it from lifting. That force goes through two feet into the boot lid, which is why it needs backing plates.',
        ],
      },
      {
        id: 'by-body',
        heading: 'What suits which body',
        blocks: [
          {
            list: [
              'Saloon: a lip or a low ducktail. The boot lid is short and high, so a big part looks heavy.',
              'Coupe: all three. The falling roof leads the eye to the tail and a wing gets clean air.',
              'Hatchback: a lip on the edge of the roof. There is no boot lid to carry a free-standing wing.',
            ],
          },
        ],
      },
      {
        id: 'angle',
        heading: 'If you choose a wing, start flat',
        blocks: [
          'A larger angle gives more downforce and more drag, up to the point where the air breaks away and the wing only slows the car down. Start at 0 degrees, change by one step and repeat the same corners. A wing makes sense together with a splitter, because load at the back alone leaves the front pushing wide.',
          'On public roads check two more things: the wing must not cover the high brake light, and its edges must be rounded and stay within the outline of the car. If in doubt, ask at the inspection station before you drill.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a ducktail do anything at legal speeds?',
        a: 'A little. It reduces lift at motorway speed, but you will see it far more than you will feel it.',
      },
      {
        q: 'Will a spoiler fitted with tape come off in a car wash?',
        a: 'Not if the tape had a clean, warm surface and 24 to 72 hours to bond. For the first days use neither a pressure washer nor brushes.',
      },
      {
        q: 'Can I put a wing on a hatchback?',
        a: 'Wings for hatchbacks are mounted on the roof edge and made for one model. The universal wing from this shop needs a flat boot lid, so the configurator does not offer it for the Golf and the A3.',
      },
    ],
  },
  pl: {
    sections: [
      {
        id: 'side-by-side',
        heading: 'Wszystkie trzy na tym samym aucie',
        blocks: [
          {
            figures: [
              { build: lip, view: 'tail', caption: 'Lotka: 18 mm grubości, 30 mm dłużej' },
              { build: duck, view: 'tail', caption: 'Ducktail: 55 mm w górę' },
              { build: wing, view: 'tail', caption: 'Skrzydło: 1400 mm, na słupkach' },
            ],
          },
          'Rysunek pokazuje jedno coupé, żeby dało się porównać kształty. To, która część jest zrobiona do twojego modelu, pokaże konfigurator.',
          {
            table: {
              caption: 'Porównanie lotki, ducktaila i skrzydła',
              head: ['', 'Lotka', 'Ducktail', 'Wolnostojące skrzydło'],
              rows: [
                [
                  'Co robi',
                  'rysuje krawędź klapy',
                  'przesuwa miejsce, w którym odrywa się powietrze',
                  'samo tworzy docisk',
                ],
                ['Działa od', 'tylko wygląd', 'ok. 100 km/h', 'ok. 120 km/h, na torze'],
                ['Montaż', 'taśma', 'taśma', 'śruby przez klapę'],
                ['Czy da się cofnąć', 'tak', 'tak', 'zostają otwory'],
                ['Widok w lusterku', 'bez zmian', 'trochę mniej szyby', 'skrzydło przecina widok'],
                ['Cena tutaj', 'od 409 zł', 'od 859 zł', 'od 2499 zł'],
              ],
            },
          },
        ],
      },
      {
        id: 'spoiler-or-wing',
        heading: 'Spoiler zaburza przepływ, skrzydło pracuje',
        blocks: [
          'Tych słów używa się zamiennie, a nazywają dwa różne zadania. Spoiler jest przyklejony do nadwozia i zmienia powietrze, które już po nim płynie. Bez niego strumień schodzi po klapie w dół i ciągnie tylną oś do góry. Ostra krawędź odrywa go wcześniej, więc tył jest mniej unoszony.',
          'Skrzydło stoi w czystym powietrzu na słupkach i ma własny profil. Powietrze opływa je z obu stron, jak skrzydło samolotu odwrócone do góry nogami, dlatego może dociskać oś, a nie tylko powstrzymywać unoszenie. Ta siła idzie przez dwie stopy w klapę, stąd płyty wzmacniające od spodu.',
        ],
      },
      {
        id: 'by-body',
        heading: 'Co pasuje do jakiego nadwozia',
        blocks: [
          {
            list: [
              'Sedan: lotka albo niski ducktail. Klapa jest krótka i wysoka, więc duży element wygląda ciężko.',
              'Coupé: wszystkie trzy. Opadający dach prowadzi wzrok do tyłu, a skrzydło dostaje czyste powietrze.',
              'Hatchback: lotka na krawędzi dachu. Nie ma klapy, która uniosłaby wolnostojące skrzydło.',
            ],
          },
        ],
      },
      {
        id: 'angle',
        heading: 'Jeśli skrzydło, to zacznij od zera',
        blocks: [
          'Większy kąt daje większy docisk i większy opór, aż do momentu, w którym powietrze się odrywa i skrzydło tylko hamuje. Zacznij od 0 stopni, zmieniaj o jeden krok i przejeżdżaj te same zakręty. Skrzydło ma sens razem ze splitterem, bo sam docisk z tyłu sprawia, że przód zaczyna wyjeżdżać na zewnątrz.',
          'Na drogach publicznych sprawdź jeszcze dwie rzeczy: skrzydło nie może zasłaniać trzeciego światła stop, a jego krawędzie muszą być zaokrąglone i mieścić się w obrysie auta. W razie wątpliwości zapytaj na stacji kontroli, zanim zaczniesz wiercić.',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy ducktail coś daje przy przepisowej prędkości?',
        a: 'Trochę. Zmniejsza unoszenie tyłu przy prędkości autostradowej, ale dużo bardziej go widać, niż czuć.',
      },
      {
        q: 'Czy spoiler na taśmie odpadnie w myjni?',
        a: 'Nie, jeśli taśma dostała czystą, ciepłą powierzchnię i od 24 do 72 godzin na związanie. Przez pierwsze dni omijaj myjkę ciśnieniową i szczotki.',
      },
      {
        q: 'Czy da się założyć skrzydło do hatchbacka?',
        a: 'Skrzydła do hatchbacków mocuje się na krawędzi dachu i robi pod konkretny model. Uniwersalne skrzydło z tego sklepu potrzebuje płaskiej klapy, dlatego konfigurator nie proponuje go do Golfa i A3.',
      },
    ],
  },
};
