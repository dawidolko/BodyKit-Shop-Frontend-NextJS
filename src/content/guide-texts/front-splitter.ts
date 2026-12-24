/* Guide: what a front splitter does and how to choose one. */
import { variantsOf } from '@/lib/configurator';
import type { Localized } from '@/lib/types';
import type { GuideText } from './types';

const stock = { car: 'bmw-3-series-g20', paint: 'white', parts: {} } as const;
const street = {
  ...stock,
  parts: variantsOf({ front: ['street-gt-front-splitter', 'gloss-black'] }),
};
const track = {
  car: 'toyota-gr86',
  paint: 'red',
  parts: variantsOf({ front: ['track-lip-aero-splitter', 'gloss-black'] }),
} as const;

export const frontSplitter: Localized<GuideText> = {
  en: {
    sections: [
      {
        id: 'what-it-does',
        heading: 'What a front splitter does',
        blocks: [
          'Air that meets the nose of a car has to go somewhere. Part of it is pushed under the bumper, where it lifts the front axle and heats up the underbody. A splitter is a flat plate at the lowest edge of the bumper that divides this stream. Above the plate the air piles up and presses down on it, below it the air speeds up and its pressure drops. The difference between the two is downforce.',
          'The force grows with the square of speed. Twice the speed means four times the load, so what is hard to notice at 60 km/h starts to matter past 120 km/h. That is why a short plate on a road car changes mostly the way it looks: the nose sits lower, the bumper gets a clear bottom edge and the car looks wider.',
        ],
      },
      {
        id: 'overhang',
        heading: 'How far should it stick out',
        blocks: [
          'Overhang is the distance from the bumper to the front edge of the plate. It decides both the effect and how soon you will scrape it.',
          {
            table: {
              caption: 'Overhang and everyday use',
              head: ['Overhang', 'Where it makes sense', 'What to watch for'],
              rows: [
                [
                  'up to 40 mm',
                  'A lowered car, underground car parks',
                  'Almost no aerodynamic effect',
                ],
                [
                  '50 to 70 mm',
                  'Daily driving, a visible change of the nose',
                  'Take ramps at an angle',
                ],
                [
                  '80 to 100 mm',
                  'Circuit days, a car on a trailer',
                  'Needs support rods and drilling',
                ],
              ],
            },
          },
          'Before you order, measure the height from the ground to the lowest point of the bumper and take 10 to 30 mm off it, depending on how the splitter is mounted. If less than 100 mm is left, speed bumps will meet the plate before the tyres do.',
          {
            figures: [
              { build: stock, view: 'nose', caption: 'Factory bumper of a saloon' },
              { build: street, view: 'nose', caption: 'Street GT, 65 mm of overhang, no rods' },
              { build: track, view: 'nose', caption: 'Track Lip Aero, 95 mm with rods' },
            ],
          },
        ],
      },
      {
        id: 'mounting',
        heading: 'Tape, screws or rods',
        blocks: [
          'A short splitter that follows the bumper holds on 3M VHB tape and screws driven into its lower lip. You can fit it on axle stands in under an hour, and it comes off without damage to visible surfaces.',
          'A long plate works as a lever. At speed it pulls the bumper down, so it has to be braced with rods and bolted to the bumper beam. That means drilling, a template and a return to the bolts after the first drive to check their torque.',
          {
            list: [
              'The bumper has to be in one piece and hold on all its clips. A plate will not hide a cracked one.',
              'Check that the plate does not cover the air ducts to the brakes and coolers.',
              'After a facelift the bumper is often a different shape, so the model year matters more than the model name.',
            ],
          },
        ],
      },
      {
        id: 'balance',
        heading: 'Does it need a wing at the back',
        blocks: [
          'On the road, no. With a short splitter the change in balance is smaller than the effect of a full boot. On a circuit it is different: more load at the front alone makes the rear light in fast corners. If you go for a plate with rods, plan a wing or at least a taller lip together with it, and start with the smallest angle on both.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a front splitter increase fuel consumption?',
        a: 'A short one that follows the bumper makes a difference you will not be able to measure on the road. A long plate and a wing add drag, which you notice mostly at motorway speed.',
      },
      {
        q: 'Will a splitter break on a kerb?',
        a: 'ABS and polyurethane bend and usually return to shape with a few scratches. FRP and carbon crack, although a cracked FRP part can be repaired with resin and mat.',
      },
      {
        q: 'Can I fit it on a bumper with parking sensors?',
        a: 'Yes, as long as the plate sits below the lowest sensor and does not enter its field. After fitting, drive slowly up to a wall and check that the sensors do not beep on their own.',
      },
    ],
  },
  pl: {
    sections: [
      {
        id: 'what-it-does',
        heading: 'Co daje splitter przedni',
        blocks: [
          'Powietrze, które trafia na przód auta, musi gdzieś się podziać. Część wpychana jest pod zderzak, gdzie odciąża przednią oś. Splitter to płaska płyta przy najniższej krawędzi zderzaka, która dzieli ten strumień. Nad płytą powietrze się spiętrza i naciska na nią z góry, pod nią przyspiesza i jego ciśnienie spada. Różnica między jednym a drugim to docisk.',
          'Siła rośnie z kwadratem prędkości. Dwa razy szybciej to cztery razy większy docisk, więc to, czego nie czuć przy 60 km/h, zaczyna mieć znaczenie powyżej 120 km/h. Dlatego krótka płyta w aucie drogowym zmienia głównie wygląd: przód siada niżej, zderzak dostaje wyraźną dolną krawędź, a auto wydaje się szersze.',
        ],
      },
      {
        id: 'overhang',
        heading: 'Jak daleko powinien wystawać',
        blocks: [
          'Wysunięcie to odległość od zderzaka do przedniej krawędzi płyty. Od niego zależy efekt i to, jak szybko splitter zahaczy o podjazd.',
          {
            table: {
              caption: 'Wysunięcie a codzienna jazda',
              head: ['Wysunięcie', 'Kiedy ma sens', 'Na co uważać'],
              rows: [
                ['do 40 mm', 'Obniżone auto, garaż podziemny', 'Prawie bez wpływu na aerodynamikę'],
                [
                  '50 do 70 mm',
                  'Jazda na co dzień, wyraźna zmiana przodu',
                  'Podjazdy lepiej brać pod kątem',
                ],
                ['80 do 100 mm', 'Dni torowe, auto na lawecie', 'Potrzebne wsporniki i wiercenie'],
              ],
            },
          },
          'Zanim zamówisz, zmierz wysokość od ziemi do najniższego punktu zderzaka i odejmij od 10 do 30 mm, zależnie od mocowania. Jeśli zostaje mniej niż 100 mm, progi zwalniające poznają się z płytą wcześniej niż z oponami.',
          {
            figures: [
              { build: stock, view: 'nose', caption: 'Fabryczny zderzak sedana' },
              {
                build: street,
                view: 'nose',
                caption: 'Street GT, 65 mm wysunięcia, bez wsporników',
              },
              { build: track, view: 'nose', caption: 'Track Lip Aero, 95 mm, ze wspornikami' },
            ],
          },
        ],
      },
      {
        id: 'mounting',
        heading: 'Taśma, wkręty czy wsporniki',
        blocks: [
          'Krótki splitter, który idzie po linii zderzaka, trzyma się na taśmie 3M VHB i wkrętach w dolnej krawędzi. Założysz go na kobyłkach w niecałą godzinę, a po zdjęciu nie zostaje ślad na widocznych powierzchniach.',
          'Długa płyta działa jak dźwignia. Przy większej prędkości ciągnie zderzak w dół, więc trzeba ją podeprzeć wspornikami i przykręcić do belki. To oznacza wiercenie, szablon i kontrolę śrub po pierwszej jeździe.',
          {
            list: [
              'Zderzak musi być cały i trzymać się na wszystkich zatrzaskach. Płyta nie ukryje pękniętego.',
              'Sprawdź, czy płyta nie zasłania kanałów chłodzenia hamulców i chłodnic.',
              'Po liftingu zderzak często ma inny kształt, dlatego rocznik jest ważniejszy niż nazwa modelu.',
            ],
          },
        ],
      },
      {
        id: 'balance',
        heading: 'Czy trzeba dołożyć skrzydło z tyłu',
        blocks: [
          'Na drodze nie. Przy krótkim splitterze zmiana balansu jest mniejsza niż po załadowaniu bagażnika. Na torze jest inaczej: sam docisk z przodu sprawia, że w szybkich zakrętach tył robi się lekki. Jeśli wybierasz płytę ze wspornikami, zaplanuj razem z nią skrzydło albo przynajmniej wyższą lotkę i zacznij od najmniejszych kątów.',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy splitter zwiększa spalanie?',
        a: 'Krótki, idący po linii zderzaka, daje różnicę, której nie zmierzysz na drodze. Długa płyta i skrzydło dokładają opór, co widać głównie przy prędkości autostradowej.',
      },
      {
        q: 'Czy splitter pęknie na krawężniku?',
        a: 'ABS i poliuretan się uginają i zwykle wracają do kształtu z kilkoma rysami. Laminat i karbon pękają, choć pęknięty laminat da się naprawić żywicą i matą.',
      },
      {
        q: 'Czy można go założyć do zderzaka z czujnikami parkowania?',
        a: 'Tak, jeśli płyta jest poniżej najniższego czujnika i nie wchodzi w jego pole. Po montażu podjedź powoli do ściany i sprawdź, czy czujniki nie odzywają się same.',
      },
    ],
  },
};
