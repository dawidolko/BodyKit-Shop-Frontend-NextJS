/* Two short answers per part type, shown under its products. Only category pages load them. */
import type { Localized } from '@/lib/types';

export type Note = { heading: string; text: string };

export const categoryNotes: Record<string, Localized<Note[]>> = {
  'front-splitters': {
    en: [
      {
        heading: 'How far should a splitter stick out',
        text: 'For a car driven every day 40 to 70 mm is enough to see the line and still clear a ramp. A 95 mm plate with support rods belongs on a circuit, because every kerb is within its reach. Measure from the ground to the lowest edge of the bumper before you order and take away the thickness of the plate.',
      },
      {
        heading: 'Tape alone or tape and screws',
        text: 'A short lip that follows the bumper holds on 3M tape and a few screws in the lower edge. A long plate works like a lever at speed, so it needs brackets or rods fixed to the bumper beam. Canards weigh under a kilogram and stay on tape alone when the paint is clean and warm.',
      },
    ],
    pl: [
      {
        heading: 'Jak daleko powinien wystawać splitter',
        text: 'W aucie na co dzień wystarczy 40 do 70 mm: linię widać, a podjazd nadal jest do pokonania. Płyta 95 mm ze wspornikami to część na tor, bo dosięgnie jej każdy krawężnik. Przed zamówieniem zmierz odległość od ziemi do najniższej krawędzi zderzaka i odejmij grubość płyty.',
      },
      {
        heading: 'Sama taśma czy taśma i wkręty',
        text: 'Krótka dokładka idąca po linii zderzaka trzyma się na taśmie 3M i kilku wkrętach w dolnej krawędzi. Długa płyta przy prędkości działa jak dźwignia, więc potrzebuje wsporników przykręconych do belki. Canardy ważą mniej niż kilogram i zostają na samej taśmie, o ile lakier jest czysty i ciepły.',
      },
    ],
  },
  spoilers: {
    en: [
      {
        heading: 'Lip, ducktail or wing',
        text: 'A lip of 20 to 30 mm finishes the edge of the boot lid and nothing more. A ducktail of about 55 mm changes the silhouette and starts to work on the motorway. A wing on uprights stands in clean air, so it is the only one of the three that makes sense on a circuit, and the only one that needs holes in the lid.',
      },
      {
        heading: 'What to check before you order',
        text: 'The shape of the boot lid decides about the fit, so compare the body code and the model years, not only the name of the car. Check whether the lid already has a factory spoiler, because an overlay is made for it and a ducktail replaces it. A wing adds about 8 kg, so the lid struts may need replacing.',
      },
    ],
    pl: [
      {
        heading: 'Lotka, ducktail czy skrzydło',
        text: 'Lotka 20 do 30 mm wykańcza krawędź klapy i nic więcej. Ducktail o wysokości około 55 mm zmienia sylwetkę i zaczyna pracować na autostradzie. Skrzydło na słupkach stoi w czystym powietrzu, więc jako jedyne z tej trójki ma sens na torze i jako jedyne wymaga otworów w klapie.',
      },
      {
        heading: 'Co sprawdzić przed zamówieniem',
        text: 'O dopasowaniu decyduje kształt klapy, dlatego porównaj kod nadwozia i roczniki, a nie tylko nazwę modelu. Sprawdź, czy auto ma spoiler fabryczny: nakładka powstaje właśnie na niego, a ducktail go zastępuje. Skrzydło dokłada około 8 kg, więc siłowniki klapy mogą wymagać wymiany.',
      },
    ],
  },
  'rear-diffusers': {
    en: [
      {
        heading: 'Which exhaust layout do you have',
        text: 'A diffuser has cut-outs for the tips, so start by counting them. Two tips up to 90 mm go through the Race Fin. With larger tips, or with a single one on the left, the insert has to be trimmed or chosen for another version of the bumper.',
      },
      {
        heading: 'Does a diffuser work on a road car',
        text: 'The fins straighten the air that leaves the floor of the car. The effect depends on how flat and low that floor is, so in a road car on factory suspension the difference is mainly visual. It becomes real together with lower springs and a splitter at the front.',
      },
    ],
    pl: [
      {
        heading: 'Jaki masz układ końcówek wydechu',
        text: 'Dyfuzor ma wycięcia na końcówki, więc zacznij od ich policzenia. Dwie końcówki do 90 mm przejdą przez Race Fin. Przy większych, albo gdy jest tylko jedna po lewej stronie, wkład trzeba dociąć lub wybrać pod inną wersję zderzaka.',
      },
      {
        heading: 'Czy dyfuzor działa w aucie drogowym',
        text: 'Żebra porządkują powietrze, które wychodzi spod podłogi. Efekt zależy od tego, jak płaska i niska jest ta podłoga, dlatego w aucie na fabrycznym zawieszeniu różnicę głównie widać. Zaczyna ją być czuć dopiero z niższymi sprężynami i splitterem z przodu.',
      },
    ],
  },
  'side-skirts': {
    en: [
      {
        heading: 'Why the side comes after the front',
        text: 'A skirt joins the line of the splitter with the line of the diffuser. On its own it looks like an addition, with a lip at the front it looks like part of the body. If you buy in stages, choose the same finish for both from the start, because two blacks from two makers rarely match.',
      },
      {
        heading: 'Skirts or a wide arch kit',
        text: 'Skirt extensions hold on factory points and tape and can be taken off without a trace. Arch flares add 35 mm on each side, need riveting and paint, and only make sense with wider wheels or spacers that fill the new space.',
      },
    ],
    pl: [
      {
        heading: 'Dlaczego progi kupuje się po froncie',
        text: 'Nakładka progowa łączy linię splittera z linią dyfuzora. Sama wygląda jak dodatek, a z dokładką z przodu jak część nadwozia. Jeśli kupujesz na raty, od razu wybierz to samo wykończenie, bo dwie czernie od dwóch producentów rzadko są takie same.',
      },
      {
        heading: 'Nakładki czy poszerzenia nadkoli',
        text: 'Nakładki trzymają się fabrycznych punktów i taśmy, więc zdejmiesz je bez śladu. Poszerzenia dodają 35 mm z każdej strony, wymagają nitowania i lakieru, a sens mają dopiero z szerszymi felgami albo dystansami, które wypełnią nowe miejsce.',
      },
    ],
  },
  wheels: {
    en: [
      {
        heading: 'Four numbers that have to match',
        text: 'Bolt pattern and centre bore decide whether the wheel goes on the hub at all. Width and offset decide whether it clears the damper and the arch. Read them from the inside of a spoke of your present wheel, for example 7.5Jx17 ET45, and compare both wheels in the calculator.',
      },
      {
        heading: 'Spacers instead of new wheels',
        text: 'A 20 mm hubcentric spacer moves the wheel outwards exactly as much as an offset lower by 20. It needs longer bolts and a hub with a clean face. Check the arch with the suspension compressed, since a wheel that clears it on the drive can touch over a bump.',
      },
    ],
    pl: [
      {
        heading: 'Cztery liczby, które muszą się zgadzać',
        text: 'Rozstaw śrub i otwór centralny decydują, czy felga w ogóle wejdzie na piastę. Szerokość i ET decydują, czy zmieści się przy amortyzatorze i nadkolu. Odczytaj je z wewnętrznej strony ramienia obecnej felgi, na przykład 7.5Jx17 ET45, i porównaj oba koła w kalkulatorze.',
      },
      {
        heading: 'Dystanse zamiast nowych felg',
        text: 'Dystans centrujący 20 mm wysuwa koło dokładnie tak samo jak ET mniejsze o 20. Potrzebuje dłuższych śrub i piasty z czystą powierzchnią. Nadkole sprawdź przy ugiętym zawieszeniu, bo koło, które mieści się na podjeździe, może zahaczyć na nierówności.',
      },
    ],
  },
  exhausts: {
    en: [
      {
        heading: 'Tips or a whole cat-back system',
        text: 'Tips change what is seen from behind and leave the sound as it was. A cat-back replaces everything after the catalytic converter, so it changes the tone as well. Tips clamp on in a quarter of an hour, a system needs a lift and a new gasket.',
      },
      {
        heading: 'What to measure for tips',
        text: 'Measure the outer diameter of the pipe that sticks out of the silencer, not the present tip. A clamp for 54 to 70 mm fits most road cars. Then check the cut-out in the bumper: a 101 mm tip needs about 10 mm of free space all around, because the pipe moves with the engine.',
      },
    ],
    pl: [
      {
        heading: 'Końcówki czy cały układ cat-back',
        text: 'Końcówki zmieniają to, co widać z tyłu, a dźwięk zostaje taki jak był. Cat-back zastępuje wszystko za katalizatorem, więc zmienia też brzmienie. Końcówki zaciśniesz w kwadrans, układ wymaga podnośnika i nowej uszczelki.',
      },
      {
        heading: 'Co zmierzyć przed zakupem końcówek',
        text: 'Zmierz zewnętrzną średnicę rury wychodzącej z tłumika, a nie obecną końcówkę. Obejma na 54 do 70 mm pasuje do większości aut drogowych. Potem sprawdź wycięcie w zderzaku: końcówka 101 mm potrzebuje około 10 mm luzu dookoła, bo rura porusza się razem z silnikiem.',
      },
    ],
  },
  suspension: {
    en: [
      {
        heading: 'How low can a daily car go',
        text: 'About 30 to 35 mm is where most factory dampers still work in their range and speed bumps are not a problem yet. Below that the dampers run out of travel, so coilovers with a matched body are the better choice. Remember that a splitter takes another few centimetres away.',
      },
      {
        heading: 'What has to be done after fitting',
        text: 'Lowering changes camber and toe, so book wheel alignment for the week after, when the springs have settled. Check that the tyres clear the arches with the car loaded, set the headlights again and keep the approval papers in the car.',
      },
    ],
    pl: [
      {
        heading: 'Jak nisko może stać auto na co dzień',
        text: 'Około 30 do 35 mm to granica, przy której większość fabrycznych amortyzatorów pracuje jeszcze w swoim zakresie, a progi zwalniające nie są kłopotem. Niżej zaczyna brakować skoku, więc lepszym wyborem jest gwint z dopasowanym korpusem. Pamiętaj, że splitter zabiera kolejne centymetry.',
      },
      {
        heading: 'Co trzeba zrobić po montażu',
        text: 'Obniżenie zmienia pochylenie i zbieżność kół, więc umów geometrię na kolejny tydzień, gdy sprężyny się ułożą. Sprawdź, czy opony mieszczą się w nadkolach przy obciążonym aucie, ustaw światła i woź ze sobą dokumenty homologacji.',
      },
    ],
  },
  'carbon-parts': {
    en: [
      {
        heading: 'Where carbon makes a difference',
        text: 'A bonnet is the one part here that you can feel, because it takes 9 kg off the front axle and lets hot air out. Mirror caps and sills weigh little to begin with, so in them carbon is a finish. Both are fair reasons to choose it, only the price of the first one buys weight.',
      },
      {
        heading: 'How to keep the weave clear',
        text: 'Sun is what turns carbon yellow, not water. A clear coat with a UV filter slows it down, and a wax with UV protection twice a year does the rest. Wash by hand, keep strong wheel cleaners away and polish only by hand, since the layer over the weave is thin.',
      },
    ],
    pl: [
      {
        heading: 'Gdzie karbon robi różnicę',
        text: 'Maska to jedyna część w tej grupie, którą da się poczuć: zdejmuje 9 kg z przedniej osi i wypuszcza gorące powietrze. Nakładki lusterek i progi same ważą niewiele, więc karbon jest w nich wykończeniem. Jedno i drugie to dobry powód, tylko w pierwszym przypadku płacisz za wagę.',
      },
      {
        heading: 'Jak dbać o splot',
        text: 'Karbon żółknie od słońca, nie od wody. Lakier bezbarwny z filtrem UV spowalnia to zjawisko, a wosk z ochroną UV dwa razy w roku załatwia resztę. Myj ręcznie, trzymaj z daleka mocne środki do felg i poleruj tylko ręką, bo warstwa nad splotem jest cienka.',
      },
    ],
  },
};
