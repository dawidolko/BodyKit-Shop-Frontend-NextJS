/* Part types, with the words their pages are found by and the guide that explains them. */
import type { Category } from './types';

/**
 * Product categories. Slugs are English and shared across locales, so a link
 * only ever changes its locale prefix, never the rest of the path.
 */
export const categories: Category[] = [
  {
    slug: 'front-splitters',
    metaTitle: {
      en: 'Front splitters: ABS, FRP and carbon | BodyKit',
      pl: 'Splittery przednie i dokładki zderzaka | BodyKit',
    },
    metaDescription: {
      en: 'Front splitters for BMW, Audi, VW, GR86 and BRZ in ABS, FRP and carbon. Overhang, fitting and price of each one, with a preview on the car.',
      pl: 'Splittery przednie i dokładki zderzaka do BMW, Audi, VW, GR86 i BRZ: ABS, laminat i karbon. Wysunięcie, montaż, cena i podgląd na aucie.',
    },
    guide: 'front-splitter',
    code: 'SPL',
    name: {
      en: 'Front splitters',
      pl: 'Splittery przednie',
    },
    tagline: {
      en: 'Front axle downforce and a sharper nose',
      pl: 'Dociążenie przedniej osi i ostrzejszy front',
    },
    description: {
      en: 'A front splitter guides air under the body and adds downforce to the front axle at speed. We stock ABS versions ready for paint, lightweight FRP and full prepreg carbon with a visible 2x2 twill weave.',
      pl: 'Splitter przedni prowadzi powietrze pod nadwoziem i zwiększa docisk przedniej osi przy wyższych prędkościach. W ofercie mamy wersje ABS pod lakier, lekkie FRP oraz pełny karbon prepreg z widoczną teksturą 2x2 twill.',
    },
    image: 'cat-splittery',
  },
  {
    slug: 'spoilers',
    metaTitle: {
      en: 'Car spoilers, ducktails and GT wings | BodyKit',
      pl: 'Spoilery, lotki i skrzydła na klapę | BodyKit',
    },
    metaDescription: {
      en: 'A slim lip, a ducktail or a 1400 mm wing on uprights. Height, weight, fitting and model list of each spoiler, plus a preview on your car.',
      pl: 'Dyskretna lotka, ducktail albo skrzydło 1400 mm na słupkach. Wysokość, waga, montaż i lista modeli, do tego podgląd na twoim aucie.',
    },
    guide: 'spoiler-ducktail-wing',
    code: 'SPO',
    name: {
      en: 'Spoilers and wings',
      pl: 'Spoilery i skrzydła',
    },
    tagline: {
      en: 'From a subtle ducktail to a GT wing',
      pl: 'Od dyskretnej lotki po skrzydło typu GT',
    },
    description: {
      en: 'Boot lid ducktails, overlays for factory spoilers and free-standing GT wings on uprights. Every model is matched to a specific boot lid shape, so it sits flush without filler or trimming.',
      pl: 'Lotki na klapę bagażnika, nakładki na spoiler fabryczny i wolnostojące skrzydła GT na słupkach. Każdy model dobierany jest pod konkretny kształt klapy, więc przylega bez szpachlowania i dopasowywania.',
    },
    image: 'cat-spoilery',
  },
  {
    slug: 'rear-diffusers',
    metaTitle: {
      en: 'Rear diffusers in ABS and carbon | BodyKit',
      pl: 'Dyfuzory tylne ABS i karbon | BodyKit',
    },
    metaDescription: {
      en: 'Rear diffusers with five or seven fins for BMW, Audi and VW bumpers. Exhaust cut-outs, weight, fitting time and a preview on the car.',
      pl: 'Dyfuzory z pięcioma lub siedmioma żebrami do zderzaków BMW, Audi i VW. Wycięcia pod wydech, waga, czas montażu i podgląd na aucie.',
    },
    guide: 'abs-frp-carbon',
    code: 'DIF',
    name: {
      en: 'Rear diffusers',
      pl: 'Dyfuzory tylne',
    },
    tagline: {
      en: 'Ordered airflow leaving the underbody',
      pl: 'Uporządkowany przepływ powietrza z tyłu auta',
    },
    description: {
      en: 'Diffusers with guiding fins close off the underbody airflow and visually lower the rear end. Available for single and twin exhaust outlets, plus a version for sport bumpers.',
      pl: 'Dyfuzory z żebrami kierującymi domykają przepływ pod podłogą i wizualnie obniżają tył nadwozia. Dostępne w wariantach pod jedną i dwie końcówki wydechu oraz w wersji pod zderzak sportowy.',
    },
    image: 'cat-dyfuzory',
  },
  {
    slug: 'side-skirts',
    metaTitle: {
      en: 'Side skirt extensions and arch flares | BodyKit',
      pl: 'Dokładki progów i poszerzenia nadkoli | BodyKit',
    },
    metaDescription: {
      en: 'Side skirt extensions for the Golf, A3 and Octavia and arch flares for the GR86 and BRZ. Fitting with tape, screws or rivets, all listed.',
      pl: 'Dokładki progów do Golfa, A3 i Octavii oraz poszerzenia nadkoli do GR86 i BRZ. Montaż na taśmę, wkręty lub nity, wszystko opisane.',
    },
    guide: 'fitting-with-3m-tape',
    code: 'SKT',
    name: {
      en: 'Side skirt extensions',
      pl: 'Nakładki progowe',
    },
    tagline: {
      en: 'A visually lower, continuous side profile',
      pl: 'Optyczne obniżenie i spójna linia boczna',
    },
    description: {
      en: 'Side skirt extensions tie the front splitter and rear diffuser into one line. They mount on 3M VHB tape and screws into existing points, with no drilling into the structural sill.',
      pl: 'Dokładki progów łączą splitter przedni z dyfuzorem w jedną linię. Montaż na taśmę 3M VHB i wkręty w istniejące punkty, bez wiercenia w progu nośnym.',
    },
    image: 'cat-progi',
  },
  {
    slug: 'wheels',
    metaTitle: {
      en: '19 inch forged wheels and spacers | BodyKit',
      pl: 'Felgi kute 19 cali i dystanse | BodyKit',
    },
    metaDescription: {
      en: 'Forged 19x8.5 wheels with ET35 and 20 mm hub-centric spacers. Bolt patterns, weight, load rating and an offset calculator to check the fit.',
      pl: 'Felgi kute 19x8.5 z ET35 i dystanse hubcentryczne 20 mm. Rozstawy śrub, waga, nośność i kalkulator ET, który sprawdzi dopasowanie.',
    },
    guide: 'wheel-offset-calculator',
    code: 'WHL',
    name: {
      en: 'Wheels and spacers',
      pl: 'Felgi i dystanse',
    },
    tagline: {
      en: 'Filling the arch with the right offset',
      pl: 'Wypełnienie nadkola i właściwy offset',
    },
    description: {
      en: 'Forged and cast wheels from 17 to 20 inches, plus certified spacers. Every size lists its offset, backspacing and any arch rolling it requires.',
      pl: 'Felgi kute i odlewane w rozmiarach 17-20 cali oraz dystanse z certyfikatem. Do każdego rozmiaru podajemy ET, wylot i wymagane przetłoczenie nadkola.',
    },
    image: 'cat-felgi',
  },
  {
    slug: 'exhausts',
    metaTitle: {
      en: 'Cat-back exhausts and carbon tips | BodyKit',
      pl: 'Wydechy cat-back i końcówki karbonowe | BodyKit',
    },
    metaDescription: {
      en: 'A 304 stainless cat-back with a valve for the BMW G20 and G22, and carbon tips for pipes from 54 to 70 mm. Sizes, contents and prices.',
      pl: 'Cat-back ze stali 304 z klapą do BMW G20 i G22 oraz karbonowe końcówki na rury od 54 do 70 mm. Wymiary, zawartość i ceny.',
    },
    guide: 'abs-frp-carbon',
    code: 'EXH',
    name: {
      en: 'Exhaust systems',
      pl: 'Układy wydechowe',
    },
    tagline: {
      en: 'Sound, and tips you can see',
      pl: 'Dźwięk i końcówki, które widać',
    },
    description: {
      en: 'Rear silencers, 304 stainless cat-back systems and carbon tips. Valve-controlled versions let you change the character of the sound without swapping parts.',
      pl: 'Tłumiki końcowe, systemy cat-back ze stali 304 i końcówki karbonowe. Warianty z klapą sterowaną pilotem pozwalają zmieniać charakter dźwięku bez wymiany elementów.',
    },
    image: 'cat-wydechy',
  },
  {
    slug: 'suspension',
    metaTitle: {
      en: 'Lowering springs and coilovers | BodyKit',
      pl: 'Sprężyny obniżające i zawieszenia gwintowane | BodyKit',
    },
    metaDescription: {
      en: 'Springs that lower the car by 35 mm and coilovers set from 30 to 70 mm. See the new ride height drawn to scale before you order.',
      pl: 'Sprężyny obniżające o 35 mm i gwint z regulacją od 30 do 70 mm. Zobacz nową wysokość auta na rysunku w skali, zanim zamówisz.',
    },
    guide: 'springs-or-coilovers',
    code: 'SUS',
    name: {
      en: 'Suspension',
      pl: 'Zawieszenie',
    },
    tagline: {
      en: 'Ride height and geometry under control',
      pl: 'Prześwit i geometria pod kontrolą',
    },
    description: {
      en: 'Coilover kits, lowering springs and air suspension. Drop heights are chosen so body parts keep a safe clearance over kerbs.',
      pl: 'Zestawy gwintowane, sprężyny obniżające i poduszki powietrzne. Obniżenie dobierane tak, by dokładki zachowały bezpieczny prześwit nad krawężnikiem.',
    },
    image: 'cat-zawieszenie',
  },
  {
    slug: 'carbon-parts',
    metaTitle: {
      en: 'Carbon fibre car parts and trims | BodyKit',
      pl: 'Elementy karbonowe do auta | BodyKit',
    },
    metaDescription: {
      en: 'Mirror caps, a vented bonnet and door sills in 2x2 twill prepreg with a UV clear coat. Weight, fitting and the models each part suits.',
      pl: 'Obudowy lusterek, maska z wlotami i nakładki progów z prepregu 2x2 z lakierem UV. Waga, montaż i modele, do których pasują.',
    },
    guide: 'abs-frp-carbon',
    code: 'CBN',
    name: {
      en: 'Carbon parts',
      pl: 'Elementy karbonowe',
    },
    tagline: {
      en: '2x2 twill prepreg with UV clear coat',
      pl: 'Prepreg 2x2 twill z lakierem UV',
    },
    description: {
      en: 'Bonnets, mirror caps, roof overlays and trims in autoclaved carbon fibre. The surface is protected with a UV-filtering clear coat that keeps the resin from yellowing.',
      pl: 'Maski, obudowy lusterek, nakładki na dach i listwy z włókna węglowego autoklawowanego. Powierzchnia zabezpieczona lakierem z filtrem UV, który zapobiega żółknięciu żywicy.',
    },
    image: 'cat-karbon',
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
