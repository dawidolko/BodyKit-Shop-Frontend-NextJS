/*
 * Questions of the help page. The ids are shared by both languages, so an anchor in the
 * address survives a change of language.
 */
import type { Locale } from '@/i18n/config';

type HelpGroup = { id: string; title: string; items: { q: string; a: string }[] };

export const helpGroups: Record<Locale, HelpGroup[]> = {
  en: [
    {
      id: 'fitment',
      title: 'Fitment and choosing parts',
      items: [
        {
          q: 'How do I know whether a part fits my car?',
          a: 'Every product page has a "Fits" section listing makes, models and model-year ranges. It names the body variant (e.g. G20, ND), because the difference between a facelift and a pre-facelift can rule out fitting altogether. The configurator reads the same list and hides everything else.',
        },
        {
          q: 'I have the M Sport / S line version. Does that matter?',
          a: 'It matters a great deal. Sports packages change the bumper shape, so a part made for the base version will not sit flush. If a part says nothing about a package, assume the standard bumper.',
        },
        {
          q: 'Can I mix parts from different lines?',
          a: 'Technically yes, but it rarely looks right. A splitter from one line and a diffuser from another have different edge break angles and edge thicknesses. The ready sets show parts that share one edge line, and the configurator lets you check a mix before you decide.',
        },
      ],
    },
    {
      id: 'materials',
      title: 'Materials and workmanship',
      items: [
        {
          q: 'What is the difference between ABS, FRP and carbon?',
          a: 'ABS is a flexible plastic, impact resistant and cheap to repair, the best choice for daily driving. FRP (glass fibre laminate) is stiffer and lighter, but brittle on kerb contact; it works well on track. Carbon is the lightest and most expensive, with a visible weave and UV clear coat, but damage means a costly repair.',
        },
        {
          q: 'Do the parts need painting?',
          a: 'It depends on the finish. The "gloss black" and "matte black" versions are ready to fit. The "primed for paint" version comes with primer applied and needs painting in your body colour. Carbon is protected with a UV-filtering clear coat and needs no further work.',
        },
        {
          q: 'Does carbon go yellow over time?',
          a: 'Unprotected epoxy resin yellows under UV radiation. A clear coat with a UV filter prevents this, so look for it in the specification. When washing, avoid solvent-based products.',
        },
      ],
    },
    {
      id: 'fitting',
      title: 'Fitting',
      items: [
        {
          q: 'Does fitting require drilling?',
          a: 'For most products, no: they use factory mounting points and 3M VHB tape. The exceptions are track parts (e.g. the Track Lip Aero splitter) and widebody flares, where drilling is unavoidable. It is always stated in the "Specifications" section, in the "Fitting" row.',
        },
        {
          q: 'Can I fit this myself?',
          a: 'Parts mounted on tape and factory points are a 30-60 minute job with basic tools. Parts that need drilling or bumper removal are better left to a workshop: a mistake at that stage is hard to undo.',
        },
        {
          q: 'At what temperature should 3M tape be applied?',
          a: 'Best between 21 and 38°C, on a degreased and dry surface. Below 10°C it hardly bonds at all. It reaches full strength after 72 hours, so do not wash the car earlier.',
        },
      ],
    },
    {
      id: 'demo',
      title: 'Orders in this shop',
      items: [
        {
          q: 'Can I really buy these parts?',
          a: 'No. BodyKit Shop is a demonstration: the parts, prices and stock are invented. You can fill the cart and go through the order form, but nothing is sent, charged or shipped.',
        },
        {
          q: 'Why does my cart remember the parts after I close the page?',
          a: 'The cart and the last set are saved in the memory of your browser, on your device only. You can see and delete them on the page about saved data.',
        },
        {
          q: 'How do I send my set to a friend or a workshop?',
          a: 'Press "Copy link" in the configurator. The address holds the car, the colour and every part, so exactly the same set opens on another device. "Save picture" makes a PNG file with the drawing, the list and the total.',
        },
      ],
    },
  ],
  pl: [
    {
      id: 'fitment',
      title: 'Dopasowanie i dobór części',
      items: [
        {
          q: 'Skąd mam wiedzieć, czy część pasuje do mojego auta?',
          a: 'Na karcie każdego produktu jest sekcja „Pasuje do” z listą marek, modeli i przedziałów rocznikowych. Jest tam wersja nadwozia (np. G20, ND), bo różnice między liftem a przedliftem potrafią wykluczyć montaż. Konfigurator korzysta z tej samej listy i ukrywa całą resztę.',
        },
        {
          q: 'Mam wersję M-Pakiet / S-Line. Czy to ma znaczenie?',
          a: 'Ma, i to bardzo duże. Pakiety sportowe zmieniają kształt zderzaka, więc dokładka pod wersję podstawową nie przylegnie. Jeśli opis nic nie mówi o pakiecie, załóż, że chodzi o zderzak standardowy.',
        },
        {
          q: 'Czy mogę połączyć elementy z różnych serii?',
          a: 'Technicznie tak, ale rzadko wygląda to dobrze. Splitter z jednej linii i dyfuzor z innej mają różne kąty załamania i grubości krawędzi. Gotowe zestawy pokazują części z jedną linią krawędzi, a w konfiguratorze sprawdzisz własne połączenie, zanim zdecydujesz.',
        },
      ],
    },
    {
      id: 'materials',
      title: 'Materiały i wykonanie',
      items: [
        {
          q: 'Czym różni się ABS od FRP i karbonu?',
          a: 'ABS to tworzywo elastyczne, odporne na uderzenia i tanie w naprawie, najlepszy wybór do codziennej jazdy. FRP (laminat szklany) jest sztywniejszy i lżejszy, ale kruchy przy kontakcie z krawężnikiem; sprawdza się na torze. Karbon jest najlżejszy i najdroższy, ma widoczny splot i lakier UV, ale uszkodzenie oznacza kosztowną naprawę.',
        },
        {
          q: 'Czy elementy wymagają lakierowania?',
          a: 'Zależy od wykończenia. Warianty „czarny połysk” i „czarny mat” są gotowe do montażu. Wariant „pod lakier” ma nałożony podkład i wymaga lakierowania w kolorze nadwozia. Karbon jest zabezpieczony lakierem bezbarwnym z filtrem UV i nie wymaga dodatkowej obróbki.',
        },
        {
          q: 'Czy karbon żółknie z czasem?',
          a: 'Nielakierowana żywica epoksydowa żółknie pod wpływem promieniowania UV. Zapobiega temu lakier z filtrem UV, więc szukaj go w danych technicznych. Przy myciu unikaj środków na bazie rozpuszczalników.',
        },
      ],
    },
    {
      id: 'fitting',
      title: 'Montaż',
      items: [
        {
          q: 'Czy montaż wymaga wiercenia?',
          a: 'W większości produktów nie: mocowaniem są punkty fabryczne i taśma 3M VHB. Wyjątkiem są elementy torowe (np. splitter Track Lip Aero) i poszerzenia widebody, gdzie wiercenie jest konieczne. Zawsze jest to podane w sekcji „Dane techniczne”, w wierszu „Montaż”.',
        },
        {
          q: 'Czy dam radę zamontować to samodzielnie?',
          a: 'Dokładki montowane na taśmę i punkty fabryczne to zadanie na 30-60 minut przy podstawowych narzędziach. Elementy wymagające wiercenia albo demontażu zderzaka lepiej zostawić warsztatowi: błąd na tym etapie jest trudny do odkręcenia.',
        },
        {
          q: 'W jakiej temperaturze montować taśmę 3M?',
          a: 'Najlepiej od 21 do 38°C, na odtłuszczonej i suchej powierzchni. Poniżej 10°C prawie nie łapie. Pełną wytrzymałość ma po 72 godzinach, więc wcześniej nie myj auta.',
        },
      ],
    },
    {
      id: 'demo',
      title: 'Zamówienia w tym sklepie',
      items: [
        {
          q: 'Czy te części można naprawdę kupić?',
          a: 'Nie. BodyKit Shop to demonstracja: części, ceny i stany magazynowe są zmyślone. Możesz napełnić koszyk i przejść przez formularz, ale nic nie jest wysyłane, pobierane ani dostarczane.',
        },
        {
          q: 'Dlaczego koszyk pamięta części po zamknięciu strony?',
          a: 'Koszyk i ostatni zestaw są zapisane w pamięci przeglądarki, tylko na twoim urządzeniu. Zobaczysz je i usuniesz na stronie o zapisanych danych.',
        },
        {
          q: 'Jak wysłać zestaw znajomemu albo do warsztatu?',
          a: 'Naciśnij „Kopiuj link” w konfiguratorze. Adres zawiera auto, kolor i każdą część, więc na innym urządzeniu otworzy się dokładnie ten sam zestaw. „Zapisz obraz” tworzy plik PNG z rysunkiem, listą i sumą.',
        },
      ],
    },
  ],
};
