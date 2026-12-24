import type { Dictionary } from './en';

/**
 * Polish dictionary. Typed against the English one so a missing or renamed
 * key fails the build instead of silently falling back.
 */
export const pl: Dictionary = {
  meta: {
    siteTitle: 'Dokładki do auta i konfigurator tuningu | BodyKit Shop',
    siteDescription:
      'Wybierz auto, załóż splitter, progi, spoiler i felgi i zobacz cały zestaw, zanim trafi do koszyka. Dokładki opisane modelem i rocznikiem.',
  },

  nav: {
    catalog: 'Części',
    configurator: 'Konfigurator',
    packages: 'Gotowe zestawy',
    guides: 'Poradniki',
    cars: 'Według auta',
    about: 'O projekcie',
    business: 'Do twojego sklepu',
    help: 'Pomoc',
    contact: 'Kontakt',
    search: 'Szukaj',
    account: 'Zapisane w przeglądarce',
    cart: 'Koszyk',
    cartEmpty: 'Koszyk, pusty',
    cartCount: (count: number) => `Koszyk, produktów: ${count}`,
    openMenu: 'Otwórz menu',
    closeMenu: 'Zamknij menu',
    menu: 'Menu',
    home: 'BodyKit Shop: strona główna',
    mobileNav: 'Menu strony',
    mainNav: 'Nawigacja główna',
    categoriesLabel: 'Części według rodzaju',
    carsLabel: 'Części według auta',
    allParts: 'Wszystkie części',
    allCars: 'Wszystkie auta',
    more: 'Więcej',
    preferences: 'Ustawienia',
    accessibility: 'Ustawienia dostępności',
    skipToContent: 'Przejdź do treści',
    breadcrumb: 'Ścieżka nawigacyjna',
    homeLabel: 'Strona główna',
    configuratorNote: 'Załóż części na rysunek swojego auta i zobacz cenę',
    packagesNote: 'Trzy gotowe wyglądy z listą wszystkich części',
    guidesNote: 'Materiały, montaż, ET felg i obniżenie bez tajemnic',
  },

  theme: {
    toLight: 'Włącz motyw jasny',
    toDark: 'Włącz motyw ciemny',
  },

  language: {
    label: 'Język',
  },

  home: {
    headline: 'Dokładki i spoilery od razu na Twoim aucie',
    lead: 'Wybierz auto, załóż części i patrz, jak powstaje zestaw razem z ceną. Pokazujemy tylko elementy, które mamy na liście dla tego modelu.',
    openConfigurator: 'Otwórz konfigurator',
    addSet: 'Dodaj zestaw do koszyka',
    fitsHeading: (car: string) => `Części do ${car}`,
    fitsLink: (count: number) => `Wszystkie części do tego auta (${count})`,
    categoriesHeading: 'Wybierz rodzaj części',
    categoriesLink: 'Wszystkie części',
    setsHeading: 'Trzy zestawy, które tworzą całość',
    setsLead:
      'Każdy zestaw jest narysowany z części, które zawiera. Otwórz go w konfiguratorze i zmień, co chcesz.',
    setsLink: 'Porównaj zestawy',
    guidesHeading: 'Zanim kupisz albo zaczniesz wiercić',
    guidesLink: 'Wszystkie poradniki',
    carsHeading: 'Znajdź swoje auto',
    demoHeading: 'To jest sklep pokazowy',
    demoText:
      'Części, ceny i stany magazynowe są wymyślone, żeby pokazać, jak taki sklep może działać. Zamówienia nigdzie nie trafiają i nic nie jest pobierane. Konfigurator, poradniki i kod są prawdziwe.',
    demoLink: 'O projekcie',
  },

  configurator: {
    metaTitle: 'Konfigurator tuningu auta online | BodyKit Shop',
    metaDescription:
      'Konfigurator dokładek: wybierz auto i kolor, załóż splitter, progi, spoiler, dyfuzor i felgi, zobacz efekt i cenę, wyślij link do zestawu.',
    title: 'Konfigurator tuningu auta',
    lead: 'Załóż części na auto, zmień materiał i kolor, a potem dodaj cały zestaw do koszyka.',
    car: 'Auto',
    paint: 'Kolor nadwozia',
    parts: 'Części',
    groups: { front: 'Przód', side: 'Bok', rear: 'Tył', wheels: 'Koła' },
    slots: {
      front: 'Splitter przedni',
      canards: 'Canardy na zderzak',
      side: 'Nakładki progowe',
      arches: 'Poszerzenia nadkoli',
      rear: 'Spoiler tylny',
      diffuser: 'Dyfuzor',
      exhaust: 'Wydech',
      wheels: 'Felgi',
      ride: 'Zawieszenie',
      mirrors: 'Lusterka',
    },
    stock: 'Bez zmian',
    soldOut: 'brak',
    details: 'Opis części',
    finish: 'Materiał i wykończenie',
    yourSet: 'Twój zestaw',
    partCount: (count: number) => `${count} ${count === 1 ? 'część' : 'części'}`,
    empty: 'Auto jest seryjne. Wybierz pierwszą część.',
    addToCart: 'Dodaj do koszyka',
    added: (count: number) => `Dodano do koszyka, części: ${count}`,
    goToCart: 'Zobacz koszyk',
    compare: 'Pokaż seryjne',
    compareOff: 'Pokaż zestaw',
    share: 'Kopiuj link',
    shared: 'Link do zestawu jest w schowku',
    shareFailed: 'Nie udało się skopiować. Adres zestawu jest w pasku przeglądarki.',
    picture: 'Zapisz obraz',
    reset: 'Wyczyść',
    remove: (name: string) => `Zdejmij: ${name}`,
    moved: (car: string) =>
      `Zestaw przeniesiony na ${car}. Zostały tylko części z listy tego modelu.`,
    drawing: (car: string, paint: string, parts: string) =>
      `Rysunek auta ${car}, kolor: ${paint}. ${parts ? `Założone: ${parts}.` : 'Bez dodatkowych części.'}`,
    drawingNote:
      'Rysunek pokazuje typ nadwozia i kształt części, nie jest wizualizacją konkretnego modelu.',
    drop: (mm: number) => `Obniżenie ${mm} mm`,
    howHeading: 'Jak działa konfigurator',
    how: [
      {
        title: 'Lista dopasowania decyduje',
        text: 'Do każdego auta pokazujemy tylko części, które mają ten model w tabeli dopasowania. Gdy zmienisz auto, element, który nie pasuje, zamieniamy na odpowiednik albo zdejmujemy.',
      },
      {
        title: 'Obniżenie jest w skali',
        text: 'Sprężyny obniżają rysunek o 35 mm, a gwint o 50 mm, czyli środek zakresu 30-70 mm. Prześwit między oponą a nadkolem zmienia się w tej samej proporcji.',
      },
      {
        title: 'Link zawiera cały zestaw',
        text: 'Auto, kolor i części są zapisane w adresie strony. Skopiuj go i wyślij znajomemu albo do warsztatu, otworzy się dokładnie ten sam zestaw.',
      },
    ],
    faqHeading: 'Pytania o konfigurator',
    faq: [
      {
        q: 'Czy na rysunku jest dokładnie moje auto?',
        a: 'Nie. Rysunek pokazuje typ nadwozia: coupé, sedan albo hatchback. Części mają prawdziwe proporcje względem siebie, ale linie nadwozia konkretnego modelu wyglądają inaczej.',
      },
      {
        q: 'Dlaczego do mojego auta jest mniej części?',
        a: 'Bo pokazujemy tylko te, które mają ten model na liście dopasowania. Splitter do zderzaka Golfa nie przylgnie do zderzaka BMW, nawet jeśli szerokość jest podobna.',
      },
      {
        q: 'Czy mogę kupić ten zestaw?',
        a: 'Nie, to sklep pokazowy. Zestaw trafi do koszyka i przejdziesz całe zamówienie, ale nic nie zostanie wysłane ani pobrane.',
      },
    ],
  },

  cars: {
    metaTitle: 'Dokładki do konkretnego modelu auta | BodyKit Shop',
    metaDescription:
      'Wybierz markę i model: Golf, Audi A3 i A4, BMW Seria 3 i 4, GR86, BRZ, Klasa C. Lista części, które pasują, i podgląd zestawu na aucie.',
    title: 'Dokładki do Twojego modelu auta',
    lead: 'Osiem modeli z listą części, które do nich pasują, i gotowym zestawem do obejrzenia w konfiguratorze.',
    howHeading: 'Jak część trafia na listę auta',
    how: [
      {
        heading: 'Najpierw kod nadwozia, potem nazwa',
        text: 'Seria 3 z 2017 i z 2019 roku ma tę samą nazwę i ani jednego wspólnego zderzaka. Lista idzie po kodach nadwozia, takich jak G20, B9 czy W205, a przy każdej części są roczniki.',
      },
      {
        heading: 'Felgi dobiera się do piasty',
        text: 'Przy felgach decyduje rozstaw śrub i otwór centralny, dlatego są przypisane do marki. Szerokość i ET trzeba jeszcze sprawdzić, a kalkulator zrobi to w minutę.',
      },
      {
        heading: 'Części uniwersalne są oznaczone',
        text: 'Canardy, końcówki wydechu i dystanse pasują do wielu aut po zmierzeniu. Są na każdej liście, a wymiary do sprawdzenia znajdziesz na stronie części.',
      },
    ],
    partCount: (count: number) => `Części: ${count}`,
    carMetaTitle: (car: string) => `Dokładki ${car}: co pasuje`,
    carMetaDescription: (car: string, count: number) =>
      `${count} części pasujących do ${car}: roczniki, sposób montażu i ceny. Załóż je na rysunku auta i zobacz cały zestaw.`,
    carTitle: (car: string) => `Dokładki i spoilery do ${car}`,
    intro: {
      coupe:
        'W coupé najwięcej widać z boku: długie drzwi, nisko opadający dach i krótki tył. Dlatego zestaw zaczyna się zwykle od splittera i linii progów, a dopiero potem dochodzi tył. Skrzydło ma tu sens, bo klapa jest płaska i nośna.',
      sedan:
        'Sedan ma długą, spokojną linię boczną, więc drobne elementy działają lepiej niż duże. Splitter, delikatna nakładka na klapę i niższe zawieszenie zmieniają proporcje, a auto nadal nadaje się na co dzień.',
      hatch:
        'W hatchbacku tył kończy się tuż za kołem, więc każdy dodany centymetr widać. Dobrze pracuje lotka na krawędzi dachu, nakładki progowe i dyfuzor, który domyka zderzak od dołu.',
    },
    allHeading: (car: string) => `Wszystkie części do ${car}`,
    tableHeading: 'Co trzeba wiedzieć o montażu',
    columns: { part: 'Część', years: 'Roczniki', fitting: 'Montaż', price: 'Cena od' },
    askFitting: 'opis na stronie części',
    anyYear: 'wszystkie',
    open: 'Złóż ten zestaw',
    setHeading: 'Przykładowy zestaw',
    otherHeading: 'Inne auta',
    faqHeading: (car: string) => `Pytania o części do ${car}`,
    faq: (car: string, years: string, drilling: string) => [
      {
        q: `Jakich roczników ${car} dotyczy ta lista?`,
        a: `Lista obejmuje roczniki ${years}. Przy części z węższym zakresem podajemy go w tabeli, bo lifting często zmienia kształt zderzaka.`,
      },
      {
        q: `Czy montaż części do ${car} wymaga wiercenia?`,
        a: drilling
          ? `Wiercenia albo nitowania wymagają: ${drilling}. Pozostałe elementy montuje się na taśmę i istniejące punkty.`
          : 'Nie. Elementy z tej listy montuje się na taśmę 3M VHB, wkręty i istniejące punkty mocowania.',
      },
    ],
  },

  guides: {
    metaTitle: 'Poradniki o dokładkach, felgach i montażu | BodyKit Shop',
    metaDescription:
      'Jak dobrać splitter i spoiler, ABS czy karbon, montaż na taśmę 3M, kalkulator ET felg, sprężyny czy gwint. Konkretne liczby i tabele.',
    title: 'Poradniki o dokładkach i felgach',
    lead: 'Sześć tekstów, które odpowiadają na pytania zadawane przed zakupem: co to daje, co pasuje i co trzeba umieć.',
    minutes: (count: number) => `${count} min czytania`,
    partsHeading: 'Części z tego poradnika',
    relatedHeading: 'Czytaj dalej',
    faqHeading: 'Częste pytania',
    tryIt: 'Zobacz to na aucie',
    contents: 'W tym tekście',
  },

  offset: {
    heading: 'Kalkulator ET i szerokości felgi',
    now: 'Felga, którą masz',
    next: 'Felga, którą chcesz',
    width: 'Szerokość (cale)',
    et: 'ET (mm)',
    spacer: 'Dystans (mm)',
    outside: 'Od strony błotnika',
    inside: 'Od strony amortyzatora',
    outwards: (mm: string) => `${mm} mm na zewnątrz`,
    inwards: (mm: string) => `${mm} mm do środka`,
    closer: (mm: string) => `${mm} mm bliżej amortyzatora`,
    further: (mm: string) => `${mm} mm dalej od amortyzatora`,
    same: 'bez zmian',
    note: 'Wynik dotyczy samej felgi. Szersza opona dodaje jeszcze połowę różnicy szerokości z każdej strony.',
  },

  product: {
    partNumber: 'Nr kat.',
    fitsLabel: 'Pasuje do',
    universal: 'Część uniwersalna',
    moreModels: (count: number) => `+${count} więcej`,
    make: 'Marka',
    model: 'Model',
    yearsColumn: 'Roczniki',
    descriptionHeading: 'O tej części',
    onCarHeading: 'Zobacz na aucie',
    onCarText:
      'Rysunek na autach, do których ta część jest przewidziana. Otwórz jedno i dołóż resztę zestawu.',
    openWith: (car: string) => `Otwórz ${car} z tą częścią`,
    available: 'Dostępny',
    unavailable: 'Chwilowo niedostępny',
    outOfStockShort: 'Niedostępny',
    listPrice: 'Cena katalogowa:',
    materialAndFinish: 'Materiał i wykończenie',
    quantity: 'Ilość',
    decrease: 'Zmniejsz ilość',
    increase: 'Zwiększ ilość',
    addToCart: 'Dodaj do koszyka',
    addedToCart: (name: string, qty: number) => `Dodano do koszyka: ${name} (${qty} szt.)`,
    specs: 'Dane techniczne',
    fitment: 'Pasuje do',
    included: 'W zestawie',
    notListed: 'Nie widzisz swojego modelu?',
    notListedLink: 'Zobacz listę aut',
    related: 'Inne części',
    gallery: 'Miniatury zdjęć produktu',
    galleryAlt: (name: string, index: number, total: number) =>
      `${name}, zdjęcie ${index} z ${total}`,
    showImage: (index: number) => `Pokaż zdjęcie ${index}`,
    imageAlt: (name: string) => `${name}, zdjęcie produktu`,
    from: 'od',
    warranty: '24 miesiące gwarancji',
    instructions: 'Instrukcja montażu PL',
  },

  shipping: {
    fast: 'Wysyłka w 24–48 h',
    days: (days: number) => `Wysyłka w ${days} dni roboczych`,
    leadTime: (days: number) => `Realizacja ${days} dni roboczych`,
  },

  catalog: {
    car: 'Auto',
    anyCar: 'Dowolne auto',
    type: 'Rodzaj części',
    allTypes: 'Wszystkie rodzaje',
    partsHeading: 'Wszystkie części, także do twojego auta',
    otherTypes: 'Inne rodzaje części',
    metaTitle: 'Części tuningowe według rodzaju i auta | BodyKit',
    metaDescription:
      'Splittery, spoilery, dyfuzory, progi, felgi, wydechy, zawieszenie i karbon. Wybierz auto i zobacz pasujące części, ceny, materiały i roczniki.',
    title: 'Dokładki i części tuningowe',
    description:
      'Osiem rodzajów części. Każda ma listę modeli i roczników, więc wybierz auto, a zostaną tylko pasujące.',
    productCount: (count: number) => {
      const lastTwo = count % 100;
      const last = count % 10;
      if (count === 1) return '1 produkt';
      if (lastTwo >= 12 && lastTwo <= 14) return `${count} produktów`;
      if (last >= 2 && last <= 4) return `${count} produkty`;
      return `${count} produktów`;
    },
    showResults: (count: number) => `Pokaż wyniki (${count})`,
    filters: 'Filtry',
    material: 'Materiał',
    inStockOnly: 'Tylko dostępne od ręki',
    clearFilters: 'Wyczyść filtry',
    viewLabel: 'Widok',
    viewWall: 'Zdjęcia',
    viewList: 'Lista',
    compareHeading: 'Porównanie parametrów',
    columnFacts: 'Najważniejsze dane',
    columnPart: 'Część',
    columnPrice: 'Cena',
    sortBy: 'Sortowanie',
    sortOptions: {
      featured: 'Polecane',
      priceAsc: 'Cena: od najniższej',
      priceDesc: 'Cena: od najwyższej',
      name: 'Nazwa A–Z',
    },
    noResults: 'Żaden produkt nie pasuje do wybranych filtrów',
    noResultsHint: 'Spróbuj usunąć część kryteriów albo zajrzyj do innej kategorii.',
  },

  search: {
    short: 'Szukaj części',
    close: 'Zamknij wyszukiwanie',
    categoryHint: 'rodzaj części',
    title: 'Wyszukiwarka',
    description: 'Szukaj po nazwie części, materiale albo marce i modelu auta.',
    placeholder: 'Wpisz nazwę części, markę lub model auta…',
    examples: 'Przykłady:',
    exampleTerms: ['splitter BMW', 'karbon', 'GR86', 'dyfuzor'],
    label: 'Szukaj produktów',
    results: (count: number, query: string) => {
      const lastTwo = count % 100;
      const last = count % 10;
      let noun = 'wyników';
      if (count === 1) noun = 'wynik';
      else if (lastTwo < 12 || lastTwo > 14) {
        if (last >= 2 && last <= 4) noun = 'wyniki';
      }
      return `${count} ${noun} dla „${query}”`;
    },
    noResults: (query: string) => `Brak wyników dla „${query}”`,
    noResultsHint: 'Spróbuj ogólniejszej frazy albo przejrzyj katalog według kategorii.',
    clear: 'Wyczyść wyszukiwanie',
    browseByCategory: 'Przeglądaj według kategorii',
  },

  cart: {
    title: 'Koszyk',
    metaDescription: 'Zawartość koszyka w BodyKit Shop.',
    loading: 'Wczytywanie koszyka',
    empty: 'Twój koszyk jest pusty',
    emptyHint:
      'Wybierz części z katalogu: przy każdej znajdziesz listę pasujących modeli i roczników.',
    browse: 'Przeglądaj katalog',
    itemsHeading: 'Produkty w koszyku',
    remove: (name: string) => `Usuń z koszyka: ${name}`,
    decrease: (name: string) => `Zmniejsz ilość: ${name}`,
    increase: (name: string) => `Zwiększ ilość: ${name}`,
    quantityLabel: (qty: number) => `Ilość: ${qty}`,
    perUnit: '/ szt.',
    continueShopping: 'Kontynuuj zakupy',
    clearCart: 'Wyczyść koszyk',
    summary: 'Podsumowanie',
    products: (count: number) => `Produkty (${count} szt.)`,
    delivery: 'Dostawa',
    free: 'Gratis',
    grandTotal: 'Razem',
    freeShippingGap: (amount: string) => `Do darmowej dostawy brakuje ${amount}.`,
    checkout: 'Przejdź do zamówienia',
    demoNote:
      'To sklep demonstracyjny: zamówienia nie są realizowane, a płatności nie są pobierane.',
  },

  checkout: {
    title: 'Zamówienie',
    description: 'Wypełnij dane do wysyłki. Pola oznaczone gwiazdką są wymagane.',
    emptyCart: 'Koszyk jest pusty',
    emptyCartHint: 'Dodaj produkty do koszyka, żeby złożyć zamówienie.',
    errorSummary: (count: number) => {
      const lastTwo = count % 100;
      const last = count % 10;
      let noun = 'błędów';
      if (count === 1) noun = 'błąd';
      else if (lastTwo < 12 || lastTwo > 14) {
        if (last >= 2 && last <= 4) noun = 'błędy';
      }
      return `Formularz zawiera ${count} ${noun} do poprawienia:`;
    },
    step1: 'Dane kontaktowe',
    step2: 'Adres dostawy',
    step3: 'Sposób dostawy',
    step4: 'Podsumowanie',
    firstName: 'Imię',
    lastName: 'Nazwisko',
    email: 'E-mail',
    phone: 'Telefon',
    street: 'Ulica i numer',
    postalCode: 'Kod pocztowy',
    city: 'Miejscowość',
    wantInvoice: 'Chcę fakturę VAT na firmę',
    company: 'Nazwa firmy',
    taxId: 'NIP',
    acceptTerms: 'Akceptuję',
    termsLink: 'regulamin',
    andPrivacy: 'i politykę prywatności',
    submit: 'Złóż zamówienie',
    yourOrder: 'Twoje zamówienie',
    demoNote:
      'Sklep demonstracyjny: zamówienie nie zostanie zrealizowane, a dane nie są nigdzie wysyłane.',
    deliveryOptions: {
      courier: { label: 'Kurier', time: '1–2 dni robocze' },
      locker: { label: 'Paczkomat', time: '1–2 dni robocze' },
      pickup: { label: 'Odbiór osobisty (Rzeszów)', time: 'Po potwierdzeniu' },
    },
    validation: {
      required: 'To pole jest wymagane',
      email: 'Podaj poprawny adres e-mail, np. jan@example.pl',
      phone: 'Podaj 9-cyfrowy numer telefonu',
      postalCode: 'Kod pocztowy w formacie 00-000',
      taxId: 'NIP powinien mieć 10 cyfr',
      terms: 'Zaakceptuj regulamin, aby złożyć zamówienie',
    },
  },

  thankYou: {
    title: 'Zamówienie przeszło',
    lead: 'W tym miejscu działający sklep pokazałby potwierdzenie. Numer poniżej powstał w Twojej przeglądarce.',
    orderNumber: 'Przykładowy numer zamówienia',
    demoNote: 'Nic nie zostało wysłane, żadne dane nie zostały zapisane i nie pobrano płatności.',
    demoNoteStrong: 'To jest sklep pokazowy.',
    stepsHeading: 'Co zrobiłby teraz działający sklep',
    steps: [
      {
        title: 'Potwierdzenie e-mailem',
        text: 'Podsumowanie z częściami, wykończeniem i adresem dostawy.',
      },
      {
        title: 'Ponowne sprawdzenie dopasowania',
        text: 'Przed pakowaniem rocznik i wersja zderzaka są porównywane z zamówieniem.',
      },
      {
        title: 'Wysyłka części z instrukcją',
        text: 'Mocowania, taśma przycięta na wymiar i instrukcja jadą w tym samym pudełku.',
      },
    ],
    backToCatalog: 'Wróć do części',
    configurator: 'Złóż kolejny zestaw',
  },

  notFound: {
    title: 'Ta strona wypadła z zakrętu',
    lead: 'Nie znaleźliśmy strony, której szukasz. Mogła zostać przeniesiona albo adres zawiera literówkę.',
    home: 'Strona główna',
    search: 'Szukaj produktu',
    popular: 'Popularne kategorie',
  },

  about: {
    metaTitle: 'O projekcie BodyKit Shop, sklepie pokazowym',
    metaDescription:
      'Co w BodyKit Shop jest prawdziwe, a co wymyślone, jak konfigurator sprawdza dopasowanie części, gdzie zostają Twoje dane i kto zrobił projekt.',
    title: 'O tym sklepie pokazowym',
    description:
      'BodyKit Shop pokazuje, jak sklep z częściami może odpowiedzieć na dwa najważniejsze pytania: czy będzie pasować i jak to będzie wyglądać.',
    imageAlt: 'Samochody z poszerzonymi nadkolami w hali warsztatowej',
    sections: [
      {
        title: 'Co jest wymyślone',
        text: [
          'Firma, części, ich ceny, stany magazynowe i terminy wysyłki są zmyślone. Żadne zamówienie nie opuszcza przeglądarki, nic nie jest pobierane i nie wychodzi żaden e-mail.',
          'Nazwy marek i modeli służą tylko do opisania, do czego część by pasowała. Projekt nie ma związku z ich właścicielami.',
        ],
      },
      {
        title: 'Co jest prawdziwe',
        text: [
          'Konfigurator, reguły dopasowania, koszyk i formularz zamówienia działają tak, jak w prawdziwym sklepie. Poradniki opierają się na ogólnej wiedzy o materiałach, montażu i felgach i sprawdzają się w prawdziwych autach.',
          'Zdjęcia przedstawiają prawdziwe samochody, a ich autorzy są wymienieni w spisie. Auta w konfiguratorze są narysowane w kodzie, kształt po kształcie.',
        ],
      },
      {
        title: 'Jak sprawdzane jest dopasowanie',
        text: [
          'Każda część ma listę marek, modeli i roczników. Konfigurator czyta tę samą listę co strona produktu, więc nie zaproponuje niczego, czego na niej nie ma. Felgi są opisane rozstawem śrub i marką, a wolnostojące skrzydło pomijamy w hatchbackach, bo nie mają klapy, która by je utrzymała.',
        ],
      },
      {
        title: 'Gdzie zostają Twoje dane',
        text: [
          'Koszyk i motyw są zapisane w pamięci przeglądarki. Strona nie ma własnego serwera, kont, plików cookie ani liczenia odwiedzin. Wystarczy wyczyścić dane witryny i nic nie zostaje.',
        ],
      },
    ],
    authorHeading: 'Kto to zrobił',
    author: 'Projekt i kod: Dawid Olko. Kod jest otwarty na licencji MIT.',
    authorSite: 'dawidolko.pl',
    authorCode: 'Kod źródłowy na GitHubie',
    asideCta: 'Otwórz konfigurator',
  },

  help: {
    metaTitle: 'Pomoc: dopasowanie, materiały i montaż | BodyKit',
    metaDescription:
      'Czy dokładka pasuje do zderzaka M-Pakiet, czy trzeba wiercić i czy karbon żółknie? Krótkie odpowiedzi o doborze, montażu i pielęgnacji dokładek.',
    title: 'Pomoc w doborze dokładek',
    description: 'Krótkie odpowiedzi o doborze, materiałach i montażu. Dłuższe są w poradnikach.',
    onThisPage: 'Na tej stronie',
    usefulLinks: 'Czytaj dalej',
  },

  contact: {
    title: 'Kontakt',
    description:
      'Działający formularz ze wszystkimi sprawdzeniami. Niczego nie wysyła, więc po prawdziwą odpowiedź pisz na adresy obok.',
    formHeading: 'Formularz kontaktowy',
    asideHeading: 'Stąd nic nie wychodzi',
    asideText:
      'Formularz sprawdza wpisane dane i pokazuje, co odpowiedziałby działający sklep. Do autora projektu napiszesz pod jednym z tych adresów.',
    authorSite: 'Strona autora',
    authorIssues: 'Zgłoś błąd na GitHubie',
    name: 'Imię i nazwisko',
    email: 'E-mail',
    topic: 'Temat',
    topicPlaceholder: 'Wybierz temat…',
    car: 'Auto',
    carPlaceholder: 'Wybierz auto…',
    carOther: 'Inne auto',
    privacyShort: 'Zgoda',
    message: 'Wiadomość',
    privacy: 'Zgadzam się na przetwarzanie moich danych w celu udzielenia odpowiedzi',
    submit: 'Wyślij wiadomość',
    fixFields: (count: number) => {
      const lastTwo = count % 100;
      const last = count % 10;
      let noun = 'pól';
      if (count === 1) noun = 'pole';
      else if (lastTwo < 12 || lastTwo > 14) {
        if (last >= 2 && last <= 4) noun = 'pola';
      }
      return `Popraw ${count} ${noun}:`;
    },
    sentHeading: 'Formularz wypełniony poprawnie',
    sentText:
      'To jest sklep demonstracyjny, więc wiadomość nie została nigdzie wysłana ani zapisana. W działającym sklepie w tym miejscu pojawiłoby się potwierdzenie z numerem zgłoszenia.',
    fillAgain: 'Wypełnij ponownie',
    validation: {
      required: 'To pole jest wymagane',
      email: 'Podaj poprawny adres e-mail',
      message: (length: number) => `Opisz sprawę nieco szerzej (min. 20 znaków, masz ${length})`,
      privacy: 'Zgoda na przetwarzanie danych jest wymagana',
    },
    topics: [
      'Dobór części do mojego auta',
      'Pytanie o dostępność i termin',
      'Montaż i instrukcja',
      'Reklamacja lub zwrot',
      'Współpraca B2B',
      'Inne',
    ],
  },

  business: {
    title: 'Ten konfigurator w twoim sklepie',
    description:
      'Kod jest otwarty na licencji MIT. Warsztat albo sklep może wstawić do niego własne części i auta i opublikować go jako zwykłe pliki.',
    imageAlt: 'Samochody przygotowane do modyfikacji w profesjonalnym warsztacie',
    whatHeading: 'Co dostajesz',
    what: [
      {
        title: 'Dopasowanie zapisane jako dane',
        text: 'Każda część ma listę marek, modeli i roczników w jednym pliku. Z tej samej listy korzysta konfigurator, karta produktu i strona auta.',
      },
      {
        title: 'Auta narysowane w kodzie',
        text: 'Trzy typy nadwozia z punktów i krzywych. Nowa część to kształt i miejsce na aucie, więc nie trzeba retuszować zdjęć.',
      },
      {
        title: 'Bez serwera',
        text: 'Po zbudowaniu powstają pliki HTML, CSS i JavaScript. Można je wgrać na dowolny hosting, także darmowy.',
      },
    ],
    stepsHeading: 'Od kodu do twojego sklepu',
    steps: [
      'Skopiuj repozytorium i uruchom je u siebie poleceniami npm install i npm run dev.',
      'Zamień części w src/lib/products.ts i zdjęcia w public/images na własne.',
      'Ustaw auta i miejsca na części w src/lib/configurator.ts.',
      'Podłącz formularz zamówienia do swojego systemu albo poczty. W tym projekcie niczego nie wysyła.',
      'Uruchom npm run build i opublikuj folder out.',
    ],
    cta: 'Zobacz kod na GitHubie',
  },

  account: {
    title: 'Zapisane w tej przeglądarce',
    description:
      'Nie ma tu konta ani serwera. Na tej stronie widzisz wszystko, co strona zapamiętuje, i to wyłącznie na twoim urządzeniu.',
    setHeading: 'Twój zestaw',
    setOpen: 'Wróć do konfiguratora',
    cartHeading: 'Twój koszyk',
    cartEmpty: 'Koszyk jest pusty.',
    cartOpen: 'Przejdź do koszyka',
    clearHeading: 'Usuń wszystko',
    clearText: 'Usuwa z tej przeglądarki zestaw, koszyk i wybrany motyw.',
    clear: 'Usuń zapisane dane',
    cleared: 'Zapisane dane zostały usunięte',
  },

  packages: {
    metaTitle: 'Kompletny bodykit: trzy gotowe zestawy | BodyKit Shop',
    metaDescription:
      'Kompletny bodykit do Golfa, BMW Serii 4 i GR86: zestaw na ulicę, karbonowy i torowy. Lista części, ceny i czas montażu każdego z nich.',
    title: 'Kompletny bodykit, gotowy do montażu',
    description:
      'Trzy zestawy z części, które mają wspólną linię krawędzi i jedno wykończenie. Cena to suma części, więc każdą możesz zdjąć.',
    fits: 'Pokazany na',
    open: 'Otwórz w konfiguratorze',
    add: 'Dodaj zestaw do koszyka',
    compareHeading: 'Trzy zestawy obok siebie',
    compareColumns: {
      set: 'Zestaw',
      car: 'Auto',
      parts: 'Części',
      fitting: 'Montaż',
      price: 'Cena',
    },
    footerLink: 'Zacznij od seryjnego auta',
    footer:
      'Jeździsz czymś innym? Wybierz swoje auto i złóż zestaw z części, które do niego pasują.',
    items: {
      'street-line': {
        name: 'Street Line',
        tagline: 'Jedna ciemna linia dookoła auta, bez cięcia i wiercenia',
        note: 'Taśma i wkręty w istniejących punktach, około 3 godzin na cztery elementy.',
      },
      'carbon-touch': {
        name: 'Carbon Touch',
        tagline: 'Cztery elementy z karbonu o tym samym splocie 2x2',
        note: 'Taśma i zatrzaski. Dyfuzor zastępuje dolną wkładkę zderzaka.',
      },
      'track-day': {
        name: 'Track Day',
        tagline: 'Poszerzone nadwozie, splitter, canardy i skrzydło na tor',
        note: 'Praca dla blacharza: wiercenie w belce zderzaka, nitowane poszerzenia, mocowania skrzydła w klapie.',
      },
    },
  },

  terms: {
    metaDescription:
      'Co demonstracyjny BodyKit Shop robi z twoimi danymi (nic nie opuszcza przeglądarki), jakie licencje obowiązują i dlaczego zamówienie nie wiąże.',
    title: 'Regulamin i prywatność',
    description: 'Krótko, bo ta strona niczego nie sprzedaje i niczego nie zbiera.',
    updated: 'Ostatnia zmiana:',
    sections: [
      {
        id: 'demo',
        title: 'To nie jest prawdziwy sklep',
        text: [
          'BodyKit Shop to demonstracja przygotowana do portfolio. Części, ceny, stany magazynowe i terminy są zmyślone. Złożenie zamówienia nie jest zawarciem umowy, niczego nie pobieramy i niczego nie wysyłamy.',
          'Poradniki są napisane rzetelnie, ale ogólnie. Zanim zmienisz coś w prawdziwym aucie, sprawdź instrukcję kupionej części i przepisy w swoim kraju.',
        ],
      },
      {
        id: 'data',
        title: 'Twoje dane',
        text: [
          'To, co wpiszesz w formularzu zamówienia albo kontaktu, jest sprawdzane w przeglądarce i zapominane. Nie jest wysyłane ani zapisywane.',
          'Przeglądarka pamięta cztery rzeczy: koszyk, ostatni zestaw z konfiguratora, motyw i ustawienia panelu dostępności. Zostają na twoim urządzeniu. Usuniesz je na stronie o zapisanych danych albo w ustawieniach przeglądarki.',
          'Strona nie używa ciasteczek, nie liczy odwiedzin i nie pobiera niczego od innych firm. Dostawca hostingu, jak każdy serwer, może prowadzić techniczny dziennik żądań.',
        ],
      },
      {
        id: 'licences',
        title: 'Licencje i nazwy',
        text: [
          'Kod jest dostępny na licencji MIT. Zdjęcia pochodzą od autorów wymienionych na liście. Krój pisma Saira jest używany na licencji SIL Open Font License.',
          'Marki i modele aut są znakami towarowymi swoich właścicieli. Służą tylko do opisania, do czego pasowałaby część.',
        ],
      },
    ],
    savedLink: 'Zobacz, co jest zapisane w tej przeglądarce',
    creditsLink: 'Autorzy zdjęć',
  },

  styleGuide: {
    title: 'System projektowy',
    description:
      'Kolory, pismo i komponenty, z których zbudowana jest strona, w wybranym teraz motywie.',
    brandMark: 'Logo',
    brandMarkNote:
      'Numer startowy na tabliczce pochylonej o 12 stopni. Ten sam kąt wraca pod otwartą pozycją menu i w pasach stopki.',
    colors: 'Kolory',
    colorsNote: 'Pary tekstu mają kontrast co najmniej 4,5:1, kontrolki 3:1, w obu motywach.',
    typography: 'Pismo',
    typographyNote:
      'Szeroka pochylona Saira do jednego tytułu na stronie i do cen, prosta Saira do całej reszty. Oba pliki są podawane z tej strony.',
    buttons: 'Przyciski',
    forms: 'Pola formularza',
    badges: 'Etykiety',
    icons: 'Ikony',
    car: 'Rysowane auta',
    carNote: 'Trzy typy nadwozia przyjmują te same części. Kolor to jedna zmienna.',
    sampleText: 'Pole tekstowe',
    sampleError: 'Pole z błędem',
    sampleErrorMessage: 'Podaj poprawny adres e-mail',
    sampleSelect: 'Lista wyboru',
    sampleArea: 'Dłuższy tekst',
    sampleCheckbox: 'Pole wyboru z opisem',
    sampleSwitch: 'Przełącznik',
    sampleQuantity: 'Ilość',
    sampleButton: 'Przycisk',
    sampleDisabled: 'Niedostępny',
  },

  support: {
    label: 'Wesprzyj',
    lead: 'Podoba Ci się? Wesprzyj rozwój',
    install: 'Zainstaluj aplikację',
    newTab: '(otwiera się w nowej karcie)',
    hint: 'Na iPhonie lub iPadzie stuknij Udostępnij, a potem „Do ekranu początkowego”.',
    gh: 'co miesiąc lub jednorazowo',
    bc: 'jednorazowo, BLIK lub kartą',
  },

  footer: {
    tagline:
      'Sklep pokazowy z dokładkami, spoilerami, felgami i karbonem oraz konfigurator, który zakłada je na Twoje auto.',
    columns: {
      parts: 'Części',
      read: 'Poradniki',
      project: 'Projekt',
    },
    links: {
      allCategories: 'Wszystkie części',
      packages: 'Gotowe zestawy',
      cars: 'Części według auta',
      help: 'Centrum pomocy',
      contact: 'Formularz kontaktowy',
      account: 'Zapisane w przeglądarce',
      terms: 'Regulamin i prywatność',
      about: 'O projekcie',
      business: 'Do twojego sklepu',
      styleGuide: 'System projektowy',
      photos: 'Autorzy zdjęć',
    },
    copyright: (year: number) => `© ${year} Dawid Olko`,
    demoNote: 'Sklep pokazowy: zamówienia nie są realizowane, a płatności nie są pobierane.',
  },

  materials: {
    abs: 'ABS',
    carbon: 'Karbon',
    frp: 'FRP',
    pu: 'Poliuretan',
    aluminium: 'Aluminium',
    steel: 'Stal',
  },

  finishes: {
    'gloss-black': 'Czarny połysk',
    'matte-black': 'Czarny mat',
    'carbon-gloss': 'Karbon połysk',
    'carbon-matte': 'Karbon mat',
    primed: 'Pod lakier',
  },

  badges: {
    new: 'Nowość',
    sale: 'Promocja',
  },

  common: {
    close: 'Zamknij',
    required: '(pole wymagane)',
  },
};
