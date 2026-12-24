/**
 * Titles and descriptions for search results, written by hand for every indexed page in both
 * languages. `npm run check:site` keeps titles at 50 to 60 characters with the shop name, and
 * descriptions at 140 to 160, and fails when two pages share one.
 */
import type { Localized } from '@/lib/types';

export type SeoText = Localized<{ title: string; description: string }>;

export const pageSeo = {
  home: {
    en: {
      title: 'Tuning parts listed by model and year',
      description:
        'Splitters, spoilers, diffusers, wheels and suspension listed by car model and year. Choose your car and see only the parts that name it on their list.',
    },
    pl: {
      title: 'Części do tuningu według modelu auta',
      description:
        'Splittery, spoilery, dyfuzory, felgi i zawieszenie opisane modelem auta i rocznikiem. Wybierz swoje auto i zobacz części, które mają je na liście.',
    },
  },
  categories: {
    en: {
      title: 'All tuning parts, filtered by your car',
      description:
        'The whole BodyKit catalogue in one list. Filter it by make, model and year, by material and by stock, then compare prices and the way each part is fitted.',
    },
    pl: {
      title: 'Wszystkie części, filtr według auta',
      description:
        'Cały katalog BodyKit na jednej liście. Filtruj według marki, modelu i rocznika, materiału i dostępności, a potem porównaj ceny i sposób montażu części.',
    },
  },
  packages: {
    en: {
      title: 'Tuning sets for Golf, BMW G20 and GR86',
      description:
        'Three sets built from parts listed for the same car: Street Line for the Golf, Carbon Touch for the BMW G20 and G22, Track Day for the GR86 and the BRZ.',
    },
    pl: {
      title: 'Zestawy do Golfa, BMW G20 i Toyoty GR86',
      description:
        'Trzy zestawy z części opisanych do tego samego auta: Street Line do Golfa, Carbon Touch do BMW G20 i G22 oraz Track Day do Toyoty GR86 i Subaru BRZ.',
    },
  },
  business: {
    en: {
      title: 'Tuning parts for workshops and fitters',
      description:
        'Parts that need drilling, riveting, wheel alignment or work under the car, with the fitting method for each, and what to send to open a workshop account.',
    },
    pl: {
      title: 'Części tuningowe dla warsztatów i firm',
      description:
        'Części, które wymagają wiercenia, nitowania, geometrii lub pracy pod autem, ze sposobem montażu każdej z nich i listą danych do konta dla warsztatu.',
    },
  },
  help: {
    en: {
      title: 'Fitting guide for body kits and splitters',
      description:
        'How to check the body code, choose between ABS, FRP and carbon, prepare the surface for tape, and when a part needs a workshop. Plus orders and returns.',
    },
    pl: {
      title: 'Poradnik montażu dokładek i splitterów',
      description:
        'Jak sprawdzić kod nadwozia, wybrać między ABS, FRP i karbonem, przygotować powierzchnię pod taśmę i kiedy jechać do warsztatu. Także dostawa i zwroty.',
    },
  },
  about: {
    en: {
      title: 'About a parts shop that names the car',
      description:
        'BodyKit is a demonstration shop with a sample catalogue. Read why every part lists the exact models and years it fits, and where the photos come from.',
    },
    pl: {
      title: 'O sklepie, w którym część ma model auta',
      description:
        'BodyKit to sklep demonstracyjny z przykładowym katalogiem. Zobacz, dlaczego każda część ma listę modeli i roczników oraz skąd pochodzą zdjęcia w sklepie.',
    },
  },
  contact: {
    en: {
      title: 'Ask about a part for your car model',
      description:
        'Send the make, body code, year and the part you are after. With those four things an answer about fitment, material or lead time can be an exact one.',
    },
    pl: {
      title: 'Zapytaj o część do swojego modelu auta',
      description:
        'Napisz, jaka to marka, kod nadwozia, rocznik i której części szukasz. Z tymi czterema danymi odpowiedź o dopasowaniu lub terminie może być dokładna.',
    },
  },
  terms: {
    en: {
      title: 'Terms of sale, returns and data privacy',
      description:
        'Conditions of sale, delivery, returns, complaints and personal data at BodyKit Shop. A demonstration document written in plain language, not legal advice.',
    },
    pl: {
      title: 'Regulamin, zwroty oraz dane osobowe',
      description:
        'Warunki sprzedaży, dostawa, zwroty, reklamacje i dane osobowe w sklepie BodyKit. Dokument demonstracyjny napisany prostym językiem, nie porada prawna.',
    },
  },
} satisfies Record<string, SeoText>;

export const categorySeo: Record<string, SeoText> = {
  'front-splitters': {
    en: {
      title: 'Front splitters and canards by car model',
      description:
        'Front splitters for the BMW G20 and G22, Audi A4 B9, Toyota GR86 and Subaru BRZ in ABS, FRP and carbon, with overhang, weight and the way each one is fitted.',
    },
    pl: {
      title: 'Splittery przednie i canardy do aut',
      description:
        'Splittery przednie do BMW G20 i G22, Audi A4 B9, Toyoty GR86 i Subaru BRZ z ABS, FRP i karbonu. Podane wysunięcie, waga i sposób montażu każdej części.',
    },
  },
  spoilers: {
    en: {
      title: 'Boot spoilers, ducktails and a GT wing',
      description:
        'A ducktail for the Golf and Audi A3, a slim lip for the BMW G20 and Mercedes W205, and a 1400 mm GT wing on uprights. See height, weight and fitting method.',
    },
    pl: {
      title: 'Spoilery, ducktail i skrzydło GT 1400',
      description:
        'Ducktail do Golfa i Audi A3, cienka lotka do BMW G20 i Mercedesa W205 oraz skrzydło GT 1400 mm na słupkach. Sprawdź wysokość, wagę i sposób montażu.',
    },
  },
  'rear-diffusers': {
    en: {
      title: 'Rear diffusers in ABS and carbon fibre',
      description:
        'A five-fin ABS diffuser for the Audi A4 B9 and Passat B8 with a twin exhaust, and a prepreg carbon one for the BMW M3 F80, M4 F82 and 4 Series G22 coupe.',
    },
    pl: {
      title: 'Dyfuzory tylne z ABS i z karbonu prepreg',
      description:
        'Dyfuzor z pięcioma żebrami do Audi A4 B9 i Passata B8 z podwójnym wydechem oraz dyfuzor z karbonu prepreg do BMW M3 F80, M4 F82 i serii 4 w wersji G22.',
    },
  },
  'side-skirts': {
    en: {
      title: 'Side skirt extensions and arch flares',
      description:
        'Side skirt extensions for the Golf VII, Golf VIII and Octavia IV, and riveted arch flares for the GR86, BRZ and MX-5 that add 35 mm on each side of the car.',
    },
    pl: {
      title: 'Nakładki progowe i poszerzenia nadkoli',
      description:
        'Nakładki progowe do Golfa VII, Golfa VIII i Octavii IV oraz nitowane poszerzenia nadkoli do GR86, BRZ i MX-5, które dodają 35 mm z każdej strony auta.',
    },
  },
  wheels: {
    en: {
      title: 'Forged wheels 19" and wheel spacers',
      description:
        'Forged 19x8.5 ET35 wheels for BMW 5x120 and Audi 5x112, and a pair of hubcentric 20 mm spacers with bolts. Check the bolt pattern and hub bore first.',
    },
    pl: {
      title: 'Felgi kute 19 cali i dystanse do kół',
      description:
        'Felgi kute 19x8.5 ET35 do BMW 5x120 i Audi 5x112 oraz para dystansów hubcentrycznych 20 mm ze śrubami. Najpierw sprawdź rozstaw śrub i otwór piasty.',
    },
  },
  exhausts: {
    en: {
      title: 'Cat-back exhausts and carbon exhaust tips',
      description:
        'A 304 stainless cat-back with a remote-controlled valve for the BMW G20 and G22, and carbon sleeves that clamp onto exhaust tips from 54 to 70 mm wide.',
    },
    pl: {
      title: 'Wydechy cat-back i końcówki z karbonu',
      description:
        'Cat-back ze stali 304 z klapą sterowaną pilotem do BMW G20 i G22 oraz nakładki karbonowe na obejmę, na końcówki wydechu o średnicy od 54 do 70 mm.',
    },
  },
  suspension: {
    en: {
      title: 'Coilovers and lowering springs by car',
      description:
        'Coilovers with 30 to 70 mm of height adjustment for the Golf and Audi A3, and springs that lower the BMW G20 and Mercedes W205 by 35 mm front and rear.',
    },
    pl: {
      title: 'Zawieszenie gwintowane i sprężyny do aut',
      description:
        'Zawieszenie gwintowane z regulacją od 30 do 70 mm do Golfa i Audi A3 oraz sprężyny, które obniżają BMW G20 i Mercedesa W205 o 35 mm z przodu i z tyłu.',
    },
  },
  'carbon-parts': {
    en: {
      title: 'Carbon mirror caps, bonnet and sills',
      description:
        'Clip-on carbon mirror caps for the BMW G20 and G22, a vented bonnet for the M3 F80 and M4 F82, and lit door sill covers that are cut to size for any car.',
    },
    pl: {
      title: 'Karbon: lusterka, maska i listwy progowe',
      description:
        'Karbonowe obudowy lusterek na zatrzaski do BMW G20 i G22, maska z wlotami do M3 F80 i M4 F82 oraz podświetlane listwy progowe docinane do każdego auta.',
    },
  },
};

export const productSeo: Record<string, SeoText> = {
  'street-gt-front-splitter': {
    en: {
      title: 'Front splitter for BMW G20, G22, Audi B9',
      description:
        'Street GT front splitter for the BMW 3 Series G20, 4 Series G22 and Audi A4 B9. 65 mm of overhang, ABS or carbon, fitted with screws and tape in 45 minutes.',
    },
    pl: {
      title: 'Splitter przedni do BMW G20 i Audi A4 B9',
      description:
        'Splitter Street GT do BMW serii 3 G20, serii 4 G22 i Audi A4 B9. Wysunięcie 65 mm, ABS lub karbon, montaż na wkręty i taśmę 3M VHB w około 45 minut.',
    },
  },
  'track-lip-aero-splitter': {
    en: {
      title: 'Track splitter for Toyota GR86 and BRZ',
      description:
        'Track Lip Aero splitter for the GR86 and BRZ ZD8 from 2021. 95 mm of overhang, a full underplate and two steel support rods that set the angle up to 4 degrees.',
    },
    pl: {
      title: 'Splitter torowy do Toyoty GR86 i BRZ',
      description:
        'Splitter Track Lip Aero do GR86 i BRZ ZD8 od 2021 roku. Wysunięcie 95 mm, pełna płyta dolna i dwa stalowe wsporniki do ustawienia kąta do 4 stopni.',
    },
  },
  'aero-fin-canards': {
    en: {
      title: 'Universal front bumper canards, set of 4',
      description:
        'Aero Fin canards: two pairs of fins for the front bumper, 240x90 mm and 180x70 mm, in ABS or carbon. They hold on 3M VHB tape and are placed in a workshop.',
    },
    pl: {
      title: 'Uniwersalne canardy na zderzak, 4 sztuki',
      description:
        'Canardy Aero Fin: dwie pary płetw na zderzak przedni, 240x90 mm i 180x70 mm, z ABS lub karbonu. Trzymają się na taśmie 3M VHB, montaż w warsztacie.',
    },
  },
  'ducktail-classic-spoiler': {
    en: {
      title: 'Ducktail spoiler for Golf and Audi A3',
      description:
        'Ducktail Classic for the Volkswagen Golf VII and VIII and the Audi A3 8V and 8Y. 55 mm high, 1.7 kg, held on tape with no drilling, fitted in 25 minutes.',
    },
    pl: {
      title: 'Spoiler ducktail do Golfa i Audi A3',
      description:
        'Ducktail Classic do Volkswagena Golfa VII i VIII oraz Audi A3 8V i 8Y. Wysokość 55 mm, waga 1,7 kg, montaż na taśmę bez wiercenia w około 25 minut.',
    },
  },
  'gt-wing-1400': {
    en: {
      title: 'GT Wing 1400 mm on aluminium uprights',
      description:
        'A free-standing 1400 mm wing with a 200 mm chord, set from -2 to +12 degrees in steps of two. For a flat or slightly curved boot lid, in aluminium or carbon.',
    },
    pl: {
      title: 'Skrzydło GT 1400 mm z regulacją kąta',
      description:
        'Wolnostojące skrzydło 1400 mm o cięciwie 200 mm z regulacją kąta od -2 do +12 stopni. Na płaską lub lekko wygiętą klapę, z aluminium albo z karbonu.',
    },
  },
  'slim-spoiler-overlay': {
    en: {
      title: 'Slim boot lip for BMW G20 and C-Class',
      description:
        'A slim lip that bonds over the factory spoiler of the BMW 3 Series G20 and the Mercedes C-Class W205. It adds 30 mm, weighs 0.8 kg and needs no drilling.',
    },
    pl: {
      title: 'Lotka Slim do BMW G20 i Mercedesa W205',
      description:
        'Cienka lotka naklejana na fabryczny spoiler BMW serii 3 G20 i Mercedesa klasy C W205. Dodaje 30 mm, waży 0,8 kg i trzyma się na taśmie 3M VHB.',
    },
  },
  'race-fin-rear-diffuser': {
    en: {
      title: 'Rear diffuser for Audi A4 B9, Passat B8',
      description:
        'Race Fin rear diffuser for the Audi A4 B9 and Volkswagen Passat B8 with a twin exhaust. Five fins, two 90 mm cut-outs, screwed into the existing points.',
    },
    pl: {
      title: 'Dyfuzor tylny do Audi A4 B9, Passata B8',
      description:
        'Dyfuzor Race Fin do Audi A4 B9 i Volkswagena Passata B8 z podwójnym wydechem. Pięć żeber, dwa wycięcia do 90 mm, montaż na wkręty w istniejące punkty.',
    },
  },
  'vortex-carbon-diffuser': {
    en: {
      title: 'Carbon diffuser for BMW M3, M4 and G22',
      description:
        'Vortex rear diffuser in 2x2 twill prepreg carbon for the BMW M3 F80, M4 F82 and 4 Series G22. Seven fins, six vortex generators and a weight of 2.1 kg.',
    },
    pl: {
      title: 'Dyfuzor karbonowy do BMW M3, M4 i G22',
      description:
        'Dyfuzor Vortex z karbonu prepreg 2x2 twill do BMW M3 F80, M4 F82 i serii 4 G22. Siedem żeber, sześć generatorów wirów, waga 2,1 kg i lakier z filtrem UV.',
    },
  },
  'street-line-side-skirts': {
    en: {
      title: 'Side skirts for Golf and Octavia IV',
      description:
        'Street Line side skirt extensions for the Golf VII and VIII and the Skoda Octavia IV. They bring the side line down by 40 mm and use the factory points.',
    },
    pl: {
      title: 'Nakładki progowe do Golfa i Octavii IV',
      description:
        'Nakładki progowe Street Line do Golfa VII i VIII oraz Skody Octavii IV. Obniżają linię boku o 40 mm, montaż w fabrycznych punktach i na taśmę 3M.',
    },
  },
  'widebody-flare-kit': {
    en: {
      title: 'Widebody arch flares, GR86, BRZ, MX-5',
      description:
        'Four riveted arch flares for the Toyota GR86, Subaru BRZ ZD8 and Mazda MX-5 ND. They add 35 mm per side, weigh 8.6 kg and have to be painted before fitting.',
    },
    pl: {
      title: 'Poszerzenia nadkoli do GR86, BRZ i MX-5',
      description:
        'Cztery nitowane poszerzenia nadkoli do Toyoty GR86, Subaru BRZ ZD8 i Mazdy MX-5 ND. Dodają 35 mm na stronę, ważą 8,6 kg, lakierowanie przed montażem.',
    },
  },
  'rs01-forged-wheels-19': {
    en: {
      title: 'Forged wheels 19x8.5 for BMW and Audi',
      description:
        'RS-01, a set of four forged wheels in 19x8.5 ET35 with a 5x120 pattern for BMW or 5x112 for Audi. 9.2 kg each and rated for 750 kg. Check the hub bore first.',
    },
    pl: {
      title: 'Felgi kute 19x8.5 ET35 do BMW i Audi',
      description:
        'RS-01, komplet czterech felg kutych 19x8.5 ET35 z rozstawem 5x120 do BMW lub 5x112 do Audi. Waga 9,2 kg za sztukę i nośność 750 kg na jedno koło.',
    },
  },
  'hubcentric-spacers-20mm': {
    en: {
      title: 'Hubcentric wheel spacers 20 mm, a pair',
      description:
        'A pair of 20 mm wheel spacers in 7075-T6 aluminium with a centring lip and longer bolts in the box. Chosen by bolt pattern and hub bore, not by car model.',
    },
    pl: {
      title: 'Dystanse hubcentryczne do kół 20 mm',
      description:
        'Para dystansów 20 mm z aluminium 7075-T6 z pierścieniem centrującym i dłuższymi śrubami w zestawie. Dobierane po rozstawie śrub i otworze piasty koła.',
    },
  },
  'sport-304-catback-exhaust': {
    en: {
      title: 'Cat-back exhaust for BMW G20 and G22',
      description:
        'Sport 304 cat-back for the BMW 320i and 330i G20 and the 4 Series G22. Stainless steel, 63.5 mm pipe, two 114 mm tips and a valve worked from a remote.',
    },
    pl: {
      title: 'Wydech cat-back 304 do BMW G20 i G22',
      description:
        'Sport 304 do BMW 320i i 330i G20 oraz serii 4 G22. Stal nierdzewna 304, rura 63,5 mm, dwie końcówki 114 mm i klapa sterowana pilotem z kabiny auta.',
    },
  },
  'carbon-101-exhaust-tips': {
    en: {
      title: 'Carbon exhaust tips, 101 mm, clamp-on',
      description:
        'Carbon 101: a pair of carbon sleeves with a steel liner that clamp onto exhaust tips from 54 to 70 mm. The outlet is 101 mm wide. Measure the tips first.',
    },
    pl: {
      title: 'Końcówki wydechu z karbonu, 101 mm, para',
      description:
        'Carbon 101: para karbonowych nakładek ze stalowym wkładem, zakładanych na obejmę na końcówki od 54 do 70 mm. Średnica wylotu 101 mm. Najpierw zmierz.',
    },
  },
  'street-comfort-coilovers': {
    en: {
      title: 'Coilovers for Golf VII, VIII and Audi A3',
      description:
        'Street Comfort coilovers for the Volkswagen Golf VII and VIII and the Audi A3 8V and 8Y. They drop the car by 30 to 70 mm and have 32 damping settings.',
    },
    pl: {
      title: 'Gwint do Golfa VII i VIII oraz Audi A3',
      description:
        'Zawieszenie gwintowane Street Comfort do Golfa VII i VIII oraz Audi A3 8V i 8Y. Obniża auto od 30 do 70 mm i ma 32 ustawienia tłumienia amortyzatora.',
    },
  },
  'sport-lowering-springs-35': {
    en: {
      title: 'Lowering springs for BMW G20 and W205',
      description:
        'Sport springs that lower the BMW 3 Series G20 and the Mercedes C-Class W205 by 35 mm front and rear. Four progressive springs with a road type approval.',
    },
    pl: {
      title: 'Sprężyny obniżające do BMW G20 i W205',
      description:
        'Sprężyny Sport obniżają BMW serii 3 G20 i Mercedesa klasy C W205 o 35 mm z przodu i z tyłu. Komplet czterech progresywnych sprężyn z homologacją.',
    },
  },
  'carbon-mirror-caps': {
    en: {
      title: 'Carbon mirror caps for BMW G20 and G22',
      description:
        'A pair of mirror caps in 2x2 twill prepreg carbon for the BMW 3 Series G20 and 4 Series G22. They clip on in place of the factory caps, with no bonding.',
    },
    pl: {
      title: 'Obudowy lusterek karbonowe do BMW G20',
      description:
        'Para obudów lusterek z karbonu prepreg 2x2 twill do BMW serii 3 G20 i serii 4 G22. Wchodzą na zatrzaski w miejsce fabrycznych obudów, bez klejenia.',
    },
  },
  'vented-carbon-bonnet': {
    en: {
      title: 'Vented carbon bonnet for BMW F80, F82',
      description:
        'Autoclaved carbon bonnet for the BMW M3 F80 and M4 F82 from 2014 to 2020. Two vents let the heat out, the bonnet is 9 kg lighter and the pins are included.',
    },
    pl: {
      title: 'Maska karbonowa do BMW M3 F80 i M4 F82',
      description:
        'Maska z karbonu z autoklawu do BMW M3 F80 i M4 F82 z lat 2014-2020. Dwa wloty odprowadzają ciepło, maska jest lżejsza o 9 kg, a zapinki są w zestawie.',
    },
  },
  'carbon-led-door-sills': {
    en: {
      title: 'Carbon door sill covers with LED light',
      description:
        'Four illuminated carbon covers for the inner door sills, cut to size for any car. Cool white light from USB or 12 V wiring, held in place with 3M tape.',
    },
    pl: {
      title: 'Listwy progowe z karbonu z LED, 4 szt.',
      description:
        'Cztery podświetlane nakładki z karbonu na progi wewnętrzne, docinane do każdego auta. Zimne białe światło z USB lub instalacji 12 V, montaż na taśmę 3M.',
    },
  },
};
