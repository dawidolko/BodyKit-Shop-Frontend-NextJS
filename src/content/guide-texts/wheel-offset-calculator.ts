/* Guide: wheel offset, with the calculator in the middle of the text. */
import { variantsOf } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { GuideText } from './types';

const base = { car: 'subaru-brz-zd8', paint: 'blue' } as const;
const wheels = { ...base, parts: variantsOf({ wheels: ['rs01-forged-wheels-19', 'matte-black'] }) };

export const wheelOffset: Localized<GuideText> = {
  en: {
    sections: [
      {
        id: 'calculator',
        heading: 'Work out the change',
        blocks: [
          { tool: 'offset' },
          'The numbers are stamped on the inside of a spoke or by the hub, for example 7.5Jx17 ET45. A spacer lowers the offset by its own thickness, so a wheel with ET45 and a 20 mm spacer sits like one with ET25.',
        ],
      },
      {
        id: 'what-is-et',
        heading: 'What ET means',
        blocks: [
          'ET is the distance in millimetres between the middle of the rim and the face that touches the hub. A larger ET pulls the wheel inside the arch, a smaller one pushes it out. A change of width adds half of the difference on each side. That is why a rim one inch wider with the same ET moves by 12.7 mm in both directions.',
          'The formula is short. The outer edge sits at half of the width minus ET, the inner edge at half of the width plus ET. Compare the two values for the old and the new wheel.',
          {
            table: {
              caption: 'Examples against a 7.5J ET45 wheel',
              head: ['New wheel', 'Towards the arch', 'Towards the damper'],
              rows: [
                ['7.5J ET45 with a 15 mm spacer', '15 mm out', '15 mm away'],
                ['8J ET45', '6.4 mm out', '6.4 mm closer'],
                ['8.5J ET45', '12.7 mm out', '12.7 mm closer'],
                ['8.5J ET35', '22.7 mm out', '2.7 mm closer'],
              ],
            },
          },
          {
            figures: [
              {
                build: { ...base, parts: {} },
                view: 'wheel',
                caption: 'Factory wheel, tall sidewall',
              },
              {
                build: wheels,
                view: 'wheel',
                caption: '19 inches, low sidewall, same outer diameter',
              },
            ],
          },
        ],
      },
      {
        id: 'room',
        heading: 'How much room you really have',
        blocks: [
          {
            list: [
              'Towards the damper keep at least 5 mm between the tyre or the rim and the strut.',
              'Towards the arch measure from the edge of the tyre, not of the rim, with the suspension compressed.',
              'On the front axle turn the wheel to both ends and look at the inner liner.',
              'After lowering the car the arch comes down to the tyre, so do both calculations together.',
            ],
          },
          'If the change towards the arch is more than 15 mm, check on the car before you buy. Put a straight edge against the arch and measure the distance to the tyre you have now.',
        ],
      },
      {
        id: 'other',
        heading: 'What else has to match',
        blocks: [
          'Bolt pattern and centre bore decide whether the wheel goes on at all. The bore can be larger than the hub, because a ring fills the gap, but never smaller. Load rating must be at least half of the permitted axle load. The outer diameter of the tyre should stay within about 2 percent of the factory one, otherwise the speedometer and the driver aids read wrong.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is a lower ET better?',
        a: 'It fills the arch, but only up to a point. A wheel moved far out loads the bearing more and pulls at the steering wheel in ruts. Stay within 15 mm of the factory position if you drive every day.',
      },
      {
        q: 'Are spacers safe?',
        a: 'Hub-centric ones with bolts of the right length are. The bolt has to be longer by the thickness of the spacer, and you should check the torque after about 50 km.',
      },
      {
        q: 'May the tyre stick out of the arch?',
        a: 'On a road car the tread should stay covered by the body. If the calculation shows more than the room you have, choose a higher ET or arch flares.',
      },
    ],
  },
  pl: {
    sections: [
      {
        id: 'calculator',
        heading: 'Policz zmianę',
        blocks: [
          { tool: 'offset' },
          'Liczby są wybite po wewnętrznej stronie ramienia albo przy piaście, na przykład 7.5Jx17 ET45. Dystans zmniejsza ET o swoją grubość, więc felga ET45 z dystansem 20 mm siedzi tak samo jak ET25.',
        ],
      },
      {
        id: 'what-is-et',
        heading: 'Co oznacza ET',
        blocks: [
          'ET to odległość w milimetrach między środkiem felgi a płaszczyzną, która styka się z piastą. Większe ET wciąga koło do środka nadkola, mniejsze wypycha je na zewnątrz. Zmiana szerokości dokłada po połowie różnicy z każdej strony. Dlatego felga szersza o cal przy tym samym ET przesuwa się o 12,7 mm w obu kierunkach.',
          'Wzór jest krótki. Krawędź zewnętrzna leży w odległości połowy szerokości minus ET, wewnętrzna w odległości połowy szerokości plus ET. Porównaj obie wartości dla starego i nowego koła.',
          {
            table: {
              caption: 'Przykłady względem felgi 7.5J ET45',
              head: ['Nowe koło', 'W stronę błotnika', 'W stronę amortyzatora'],
              rows: [
                ['7.5J ET45 z dystansem 15 mm', '15 mm na zewnątrz', '15 mm dalej'],
                ['8J ET45', '6,4 mm na zewnątrz', '6,4 mm bliżej'],
                ['8.5J ET45', '12,7 mm na zewnątrz', '12,7 mm bliżej'],
                ['8.5J ET35', '22,7 mm na zewnątrz', '2,7 mm bliżej'],
              ],
            },
          },
          {
            figures: [
              {
                build: { ...base, parts: {} },
                view: 'wheel',
                caption: 'Koło fabryczne, wysoki profil opony',
              },
              {
                build: wheels,
                view: 'wheel',
                caption: '19 cali, niski profil, ta sama średnica zewnętrzna',
              },
            ],
          },
        ],
      },
      {
        id: 'room',
        heading: 'Ile miejsca masz naprawdę',
        blocks: [
          {
            list: [
              'Od strony amortyzatora zostaw co najmniej 5 mm między oponą lub felgą a kolumną.',
              'Od strony błotnika mierz od krawędzi opony, nie felgi, przy ugiętym zawieszeniu.',
              'Na przedniej osi skręć koła do końca w obie strony i obejrzyj nadkole.',
              'Po obniżeniu auta błotnik zbliża się do opony, więc policz oba tematy razem.',
            ],
          },
          'Jeśli zmiana w stronę błotnika przekracza 15 mm, sprawdź to na aucie przed zakupem. Przyłóż prostą listwę do krawędzi błotnika i zmierz odległość do obecnej opony.',
        ],
      },
      {
        id: 'other',
        heading: 'Co jeszcze musi się zgadzać',
        blocks: [
          'Rozstaw śrub i otwór centrujący decydują o tym, czy koło w ogóle da się założyć. Otwór może być większy od piasty, bo różnicę wypełnia pierścień, ale nigdy mniejszy. Nośność felgi musi wynosić co najmniej połowę dopuszczalnego nacisku na oś. Średnica zewnętrzna opony powinna mieścić się w około 2 procentach od fabrycznej, inaczej prędkościomierz i systemy wspomagania dostają złe dane.',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy niższe ET jest lepsze?',
        a: 'Wypełnia nadkole, ale tylko do pewnego momentu. Koło mocno wysunięte bardziej obciąża łożysko i szarpie kierownicą w koleinach. Przy codziennej jeździe trzymaj się w granicach 15 mm od pozycji fabrycznej.',
      },
      {
        q: 'Czy dystanse są bezpieczne?',
        a: 'Hubcentryczne, ze śrubami o właściwej długości, tak. Śruba musi być dłuższa o grubość dystansu, a po około 50 km trzeba sprawdzić moment dokręcenia.',
      },
      {
        q: 'Czy opona może wystawać poza błotnik?',
        a: 'W aucie drogowym bieżnik powinien być zakryty nadwoziem. Jeśli z obliczeń wychodzi więcej, niż masz miejsca, wybierz wyższe ET albo poszerzenia nadkoli.',
      },
    ],
  },
};
