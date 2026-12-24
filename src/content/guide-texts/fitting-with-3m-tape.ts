/* Guide: fitting a part with 3M VHB tape. The steps are also published as a HowTo list. */
import { variantsOf } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { GuideText } from './types';

const golf = { car: 'volkswagen-golf-7-8', paint: 'blue' } as const;
const roof = { ...golf, parts: variantsOf({ rear: ['ducktail-classic-spoiler', 'gloss-black'] }) };
const sill = { ...golf, parts: variantsOf({ side: ['street-line-side-skirts', 'gloss-black'] }) };

export const fittingWithTape: Localized<GuideText> = {
  en: {
    sections: [
      {
        id: 'before',
        heading: 'What you need',
        blocks: [
          'VHB is an acrylic foam tape. It does not work like glue that dries, it slowly flows into the surface, so it needs three things: a clean panel, warmth and pressure. Skip one of them and the part will hold in the garage and leave on the motorway.',
          {
            list: [
              'Isopropyl alcohol mixed half and half with water, and two lint-free cloths',
              'Masking tape and a pencil for marking the position',
              'A hair dryer or a heat gun on a low setting',
              'A small hand roller, or a firm thumb',
              'A second pair of hands for anything longer than a metre',
            ],
          },
          {
            figures: [
              { build: roof, view: 'tail', caption: 'Spoiler: tape along the whole edge' },
              {
                build: sill,
                view: 'sill',
                caption: 'Side skirts: tape plus screws from below',
              },
            ],
          },
        ],
      },
      {
        id: 'steps',
        heading: 'Fitting in seven steps',
        blocks: [
          {
            steps: [
              {
                title: 'Warm the car up',
                text: 'The panel and the part should be at 21 to 38°C. Below 10°C the tape hardly sticks at all, so in winter leave the car in a heated garage overnight.',
              },
              {
                title: 'Try the part on dry',
                text: 'Set it in place without removing any film. Check the gaps on both sides and mark the edges with masking tape on the body.',
              },
              {
                title: 'Clean twice',
                text: 'Wash off dirt and wax, then wipe with the alcohol mix in one direction and dry with the second cloth. Do not touch the panel afterwards, a fingerprint is grease.',
              },
              {
                title: 'Lift only the ends of the film',
                text: 'Peel about 5 cm of the red film at each end and fold it outwards, so you can still move the part.',
              },
              {
                title: 'Set the part to the marks',
                text: 'Rest it on the masking tape lines. When the position is right, press the ends and pull the rest of the film out from under the part at a flat angle.',
              },
              {
                title: 'Press hard',
                text: 'Go along the whole length with a roller or a thumb, about 10 seconds per spot. It is pressure that makes the bond, not time under a weight.',
              },
              {
                title: 'Leave it alone',
                text: 'At room temperature the tape has about half of its strength after 20 minutes, about 90 percent after a day and all of it after three days.',
              },
            ],
          },
        ],
      },
      {
        id: 'when',
        heading: 'When can you drive and wash',
        blocks: [
          {
            table: {
              caption: 'Time after fitting at about 20°C',
              head: ['Time', 'What is allowed'],
              rows: [
                ['1 hour', 'Moving the car around the yard'],
                ['24 hours', 'Normal driving in town'],
                ['72 hours', 'Motorway, rain, hand washing'],
                ['7 days', 'Pressure washer, from at least 50 cm and never into the gap'],
              ],
            },
          },
          'In a colder place the times get longer. If it is 12°C, double them.',
        ],
      },
      {
        id: 'removal',
        heading: 'How to take a taped part off',
        blocks: [
          'Warm the edge up to 50 or 60°C, slide fishing line or dental floss behind the part and saw through the foam. Roll the rest of the tape off with your thumb and clean the panel with a glue remover that is safe for paint. Never pull a cold part: the paint may give way before the tape does.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I reuse the tape after moving a part?',
        a: 'No. Once pressed and lifted, the foam is stretched and dusty. Cut the rest off and use a new strip of the same thickness.',
      },
      {
        q: 'Is tape enough for a splitter?',
        a: 'For a short one tape holds the shape and screws carry the load. A long plate needs bolts and support rods, because air and kerbs pull it down.',
      },
      {
        q: 'Do I need an adhesion promoter?',
        a: 'On clean factory paint usually not. It helps on textured plastic, powder coating and fresh paint, which should first harden for about 30 days.',
      },
    ],
  },
  pl: {
    sections: [
      {
        id: 'before',
        heading: 'Co przygotować',
        blocks: [
          'VHB to taśma z pianki akrylowej. Nie działa jak klej, który wysycha, tylko powoli wpływa w powierzchnię, dlatego potrzebuje trzech rzeczy: czystej blachy, ciepła i docisku. Pomiń jedną z nich, a dokładka będzie trzymać w garażu i odpadnie na autostradzie.',
          {
            list: [
              'Alkohol izopropylowy zmieszany pół na pół z wodą i dwie ściereczki bez włókien',
              'Taśma malarska i ołówek do zaznaczenia położenia',
              'Suszarka do włosów albo opalarka na niskim biegu',
              'Mały wałek dociskowy albo mocny kciuk',
              'Druga osoba do wszystkiego, co ma ponad metr długości',
            ],
          },
          {
            figures: [
              { build: roof, view: 'tail', caption: 'Spoiler: taśma na całej krawędzi' },
              { build: sill, view: 'sill', caption: 'Progi: taśma i wkręty od spodu' },
            ],
          },
        ],
      },
      {
        id: 'steps',
        heading: 'Montaż w siedmiu krokach',
        blocks: [
          {
            steps: [
              {
                title: 'Ogrzej auto',
                text: 'Blacha i dokładka powinny mieć od 21 do 38°C. Poniżej 10°C taśma prawie nie łapie, więc zimą zostaw auto na noc w ogrzewanym garażu.',
              },
              {
                title: 'Przymierz na sucho',
                text: 'Przyłóż część bez zrywania folii. Sprawdź szczeliny po obu stronach i zaznacz krawędzie taśmą malarską na nadwoziu.',
              },
              {
                title: 'Odtłuść dwa razy',
                text: 'Zmyj brud i wosk, potem przetrzyj roztworem alkoholu w jednym kierunku i wytrzyj drugą ściereczką. Nie dotykaj już blachy, odcisk palca to tłuszcz.',
              },
              {
                title: 'Odklej tylko końce folii',
                text: 'Odsłoń po około 5 cm z każdej strony i wywiń czerwoną folię na zewnątrz, żeby część dała się jeszcze przesunąć.',
              },
              {
                title: 'Ustaw część na znakach',
                text: 'Oprzyj ją na liniach z taśmy malarskiej. Gdy położenie się zgadza, dociśnij końce i wyciągnij resztę folii spod dokładki pod płaskim kątem.',
              },
              {
                title: 'Mocno dociśnij',
                text: 'Przejedź całą długość wałkiem albo kciukiem, około 10 sekund na każde miejsce. Wiąże docisk, a nie leżenie pod ciężarem.',
              },
              {
                title: 'Zostaw w spokoju',
                text: 'W temperaturze pokojowej taśma ma około połowy wytrzymałości po 20 minutach, około 90 procent po dobie i całość po trzech dniach.',
              },
            ],
          },
        ],
      },
      {
        id: 'when',
        heading: 'Kiedy można jeździć i myć auto',
        blocks: [
          {
            table: {
              caption: 'Czas od montażu przy ok. 20°C',
              head: ['Czas', 'Co już można'],
              rows: [
                ['1 godzina', 'Przestawić auto na podwórku'],
                ['24 godziny', 'Normalnie jeździć po mieście'],
                ['72 godziny', 'Autostrada, deszcz, mycie ręczne'],
                ['7 dni', 'Myjka ciśnieniowa, z co najmniej 50 cm i nigdy w szczelinę'],
              ],
            },
          },
          'W chłodniejszym miejscu czasy się wydłużają. Przy 12°C licz podwójnie.',
        ],
      },
      {
        id: 'removal',
        heading: 'Jak zdjąć dokładkę na taśmie',
        blocks: [
          'Podgrzej krawędź do 50 lub 60°C, wsuń za część żyłkę wędkarską albo nić dentystyczną i przetnij piankę ruchem piły. Resztki taśmy zroluj kciukiem, a blachę umyj środkiem do usuwania kleju, bezpiecznym dla lakieru. Nigdy nie odrywaj zimnej części: lakier może puścić szybciej niż taśma.',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy po przesunięciu części taśmy można użyć drugi raz?',
        a: 'Nie. Raz dociśnięta i oderwana pianka jest rozciągnięta i zakurzona. Usuń resztki i naklej nowy pasek o tej samej grubości.',
      },
      {
        q: 'Czy taśma wystarczy do splittera?',
        a: 'Przy krótkim taśma trzyma kształt, a obciążenie przejmują wkręty. Długa płyta potrzebuje śrub i wsporników, bo powietrze i krawężniki ciągną ją w dół.',
      },
      {
        q: 'Czy potrzebny jest primer do taśmy?',
        a: 'Na czystym lakierze fabrycznym zwykle nie. Pomaga na chropowatym plastiku, lakierze proszkowym i świeżym lakierze, który najpierw powinien twardnieć około 30 dni.',
      },
    ],
  },
};
