/* Guide: which material to choose for a body kit. */
import { variantsOf } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { GuideText } from './types';

const base = { car: 'bmw-4-series-g22', paint: 'silver' } as const;
const finishes = {
  primed: { ...base, parts: variantsOf({ front: ['street-gt-front-splitter', 'primed'] }) },
  gloss: { ...base, parts: variantsOf({ front: ['street-gt-front-splitter', 'gloss-black'] }) },
  carbon: { ...base, parts: variantsOf({ front: ['street-gt-front-splitter', 'carbon-gloss'] }) },
};

export const absFrpCarbon: Localized<GuideText> = {
  en: {
    sections: [
      {
        id: 'short-answer',
        heading: 'The short answer',
        blocks: [
          {
            list: [
              'You drive every day and park by kerbs: take ABS.',
              'You need a wide or unusual shape and have a paint shop anyway: take FRP.',
              'You want a visible weave and the lowest weight, and the budget allows it: take carbon.',
            ],
          },
          {
            table: {
              caption: 'ABS, FRP and carbon compared',
              head: ['', 'ABS', 'FRP (glass fibre)', 'Carbon'],
              rows: [
                ['Density', 'about 1.05 g/cm³', 'about 1.5 to 1.9 g/cm³', 'about 1.6 g/cm³'],
                [
                  'After a light hit',
                  'bends, keeps scratches',
                  'cracks, easy to laminate',
                  'cracks, costly to repair',
                ],
                [
                  'Surface',
                  'gloss, matte or ready for paint',
                  'primer, always needs paint',
                  'weave under clear coat',
                ],
                ['Fit of the edges', 'even from a mould', 'often needs sanding', 'even, stiff'],
                ['Price level', 'lowest', 'middle, plus painting', 'highest'],
              ],
            },
          },
        ],
      },
      {
        id: 'abs',
        heading: 'ABS: plastic that forgives',
        blocks: [
          'ABS is the same family of plastic that trims and grilles are made of. A sheet is heated, drawn over a mould and trimmed, so every copy comes out the same. The material gives way under a kerb and springs back, which is the best argument for a splitter or side skirts.',
          'Its weak side is heat. ABS softens at about 100°C, so it does not belong next to an exhaust tip without a gap or a heat shield. In a cold winter it gets more brittle, so do not press a part into place at minus ten.',
        ],
      },
      {
        id: 'frp',
        heading: 'FRP: for shapes that no one mass-produces',
        blocks: [
          'Glass fibre with polyester or epoxy resin is laid by hand in a mould. The mould is cheap, so this is how wide arches, long splitters and short series are made. The part is stiff and can be sanded, filled and joined.',
          'Plan the painter in the budget from the start. An FRP part arrives in gelcoat or primer with small pinholes, and the edges need a trial fit before paint. A crack is not the end: resin and a piece of mat close it in an afternoon.',
        ],
      },
      {
        id: 'carbon',
        heading: 'Carbon: paying for weight and the weave',
        blocks: [
          'Prepreg carbon is cloth with the resin already in it, cured under pressure in an autoclave. For the same stiffness the part can be thinner, so a splitter that weighs 3.4 kg in ABS comes down to 1.9 kg.',
          'Raw resin yellows in the sun, so look for a clear coat with a UV filter and wax it like the rest of the car. Parts with a carbon film on plastic look similar in photos and cost a third of the price, but they weigh the same as plastic and the film ends at the edge.',
          {
            figures: [
              {
                build: finishes.primed,
                view: 'nose',
                caption: 'ABS primed for paint, 709 PLN',
              },
              { build: finishes.gloss, view: 'nose', caption: 'ABS in gloss black, 749 PLN' },
              { build: finishes.carbon, view: 'nose', caption: 'Prepreg carbon, 1,639 PLN' },
            ],
          },
        ],
      },
      {
        id: 'mixing',
        heading: 'Can you mix them on one car',
        blocks: [
          'Yes, and it is often the sensible choice. Take ABS where the car touches the world: the splitter and the skirts. Keep carbon for the places people look at and nobody kicks: mirror caps, the lip on the boot, the diffuser. Keep to one kind of surface, all gloss or all matte, so the set does not look accidental.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can ABS be painted in the body colour?',
        a: 'Yes. Sand the surface with grade 400 to 600, use a plastic primer and add a flexible additive to the clear coat, so the paint does not crack when the part bends.',
      },
      {
        q: 'Is carbon stronger than ABS?',
        a: 'It is much stiffer and carries more load at a lower weight, but it does not bend. In a hit against a kerb ABS survives more often.',
      },
      {
        q: 'How do I tell real carbon from a film?',
        a: 'Look at the edge and the back. In real carbon the fibres are visible in the cut and the weave has depth when the light moves. A film is flat and wraps around the edge.',
      },
    ],
  },
  pl: {
    sections: [
      {
        id: 'short-answer',
        heading: 'Krótka odpowiedź',
        blocks: [
          {
            list: [
              'Jeździsz codziennie i parkujesz przy krawężnikach: weź ABS.',
              'Potrzebujesz szerokiego albo nietypowego kształtu i i tak jedziesz do lakiernika: weź laminat.',
              'Chcesz widocznego splotu i najmniejszej wagi, a budżet na to pozwala: weź karbon.',
            ],
          },
          {
            table: {
              caption: 'Porównanie ABS, laminatu i karbonu',
              head: ['', 'ABS', 'Laminat (FRP)', 'Karbon'],
              rows: [
                ['Gęstość', 'ok. 1,05 g/cm³', 'ok. 1,5 do 1,9 g/cm³', 'ok. 1,6 g/cm³'],
                [
                  'Po lekkim uderzeniu',
                  'ugina się, zostają rysy',
                  'pęka, łatwo go zalaminować',
                  'pęka, naprawa jest droga',
                ],
                [
                  'Powierzchnia',
                  'połysk, mat albo pod lakier',
                  'podkład, zawsze do lakierowania',
                  'splot pod lakierem bezbarwnym',
                ],
                [
                  'Krawędzie',
                  'równe, prosto z formy',
                  'często wymagają szlifowania',
                  'równe i sztywne',
                ],
                ['Cena', 'najniższa', 'średnia, do tego lakiernik', 'najwyższa'],
              ],
            },
          },
        ],
      },
      {
        id: 'abs',
        heading: 'ABS: tworzywo, które wybacza',
        blocks: [
          'ABS to ta sama rodzina tworzyw, z której robi się listwy i atrapy chłodnicy. Płytę podgrzewa się, naciąga na formę i obcina, więc każda sztuka wychodzi taka sama. Materiał ugina się na krawężniku i wraca do kształtu, a to najlepszy argument przy splitterze i progach.',
          'Słabą stroną jest temperatura. ABS mięknie w okolicach 100°C, więc przy końcówce wydechu potrzebuje odstępu albo osłony. Na mrozie robi się bardziej kruchy, dlatego nie dociskaj dokładki na siłę przy minus dziesięciu.',
        ],
      },
      {
        id: 'frp',
        heading: 'Laminat: kształty, których nikt nie robi masowo',
        blocks: [
          'Matę szklaną z żywicą poliestrową lub epoksydową układa się ręcznie w formie. Forma jest tania, więc tak powstają poszerzenia, długie splittery i krótkie serie. Część jest sztywna, da się ją szlifować, szpachlować i łączyć.',
          'Lakiernika wpisz w budżet od razu. Laminat przychodzi w żelkocie albo podkładzie, z drobnymi porami, a krawędzie trzeba przymierzyć przed malowaniem. Pęknięcie to nie koniec: żywica i kawałek maty zamykają je w jedno popołudnie.',
        ],
      },
      {
        id: 'carbon',
        heading: 'Karbon: płacisz za wagę i splot',
        blocks: [
          'Prepreg to tkanina węglowa, która ma już w sobie żywicę i utwardza się pod ciśnieniem w autoklawie. Przy tej samej sztywności część może być cieńsza, więc splitter ważący 3,4 kg w ABS schodzi do 1,9 kg.',
          'Goła żywica żółknie na słońcu, dlatego szukaj lakieru z filtrem UV i woskuj go jak resztę auta. Dokładki oklejone folią karbonową wyglądają na zdjęciach podobnie i kosztują jedną trzecią ceny, ale ważą tyle co plastik, a folia kończy się na krawędzi.',
          {
            figures: [
              { build: finishes.primed, view: 'nose', caption: 'ABS pod lakier, 709 zł' },
              { build: finishes.gloss, view: 'nose', caption: 'ABS, czarny połysk, 749 zł' },
              { build: finishes.carbon, view: 'nose', caption: 'Karbon prepreg, 1639 zł' },
            ],
          },
        ],
      },
      {
        id: 'mixing',
        heading: 'Czy można je łączyć w jednym aucie',
        blocks: [
          'Tak, i często to rozsądny wybór. ABS daj tam, gdzie auto dotyka świata: splitter i progi. Karbon zostaw na miejsca, na które się patrzy, a nikt ich nie kopie: lusterka, lotkę na klapie, dyfuzor. Trzymaj się jednego rodzaju powierzchni, wszystko w połysku albo wszystko w macie, żeby zestaw nie wyglądał na przypadkowy.',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy ABS da się polakierować w kolor nadwozia?',
        a: 'Tak. Zmatuj powierzchnię papierem 400 do 600, użyj podkładu do tworzyw i dodaj uelastyczniacz do lakieru bezbarwnego, żeby nie popękał, gdy część się ugnie.',
      },
      {
        q: 'Czy karbon jest mocniejszy od ABS?',
        a: 'Jest dużo sztywniejszy i przy mniejszej wadze przenosi większe obciążenie, ale się nie ugina. Przy uderzeniu w krawężnik częściej przetrwa ABS.',
      },
      {
        q: 'Jak odróżnić prawdziwy karbon od folii?',
        a: 'Obejrzyj krawędź i spód. W prawdziwym karbonie widać włókna w przekroju, a splot ma głębię, gdy zmienia się światło. Folia jest płaska i zawija się na krawędzi.',
      },
    ],
  },
};
