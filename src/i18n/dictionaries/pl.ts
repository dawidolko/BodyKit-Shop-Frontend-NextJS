/**
 * Polish texts. The type comes from the English file, so a missing or extra key fails the type
 * check.
 */
import type { Dictionary } from './en';

export const pl: Dictionary = {
  meta: {
    keywords: [
      'dokładki',
      'splitter przedni',
      'spoiler tylny',
      'dyfuzor tylny',
      'nakładki progowe',
      'elementy karbonowe',
      'zawieszenie gwintowane',
      'felgi kute',
    ],
  },

  nav: {
    parts: 'Części',
    byCar: 'Do Twojego auta',
    sets: 'Zestawy',
    guide: 'Montaż',
    workshops: 'Warsztaty',
    contact: 'Kontakt',
    about: 'O sklepie',
    business: 'Warsztaty',
    help: 'Montaż i pytania',
    search: 'Szukaj części',
    account: 'Panel klienta',
    cart: 'Koszyk',
    cartEmpty: 'Koszyk, pusty',
    cartCount: (count: number) => `Koszyk, produktów: ${count}`,
    openMenu: 'Otwórz menu',
    closeMenu: 'Zamknij menu',
    menu: 'Menu',
    home: 'BodyKit Shop, strona główna',
    mobileNav: 'Nawigacja mobilna',
    mainNav: 'Nawigacja główna',
    categoriesLabel: 'Części',
    groupsLabel: 'Grupy części',
    allParts: 'Wszystkie części',
    allPartsText: 'Cała oferta na jednej liście, z filtrem auta, materiału i dostępności.',
    byCarText: 'Wybierz model i zobacz tylko części, które są do niego opisane.',
    skipToContent: 'Przejdź do treści',
    breadcrumb: 'Ścieżka nawigacyjna',
    homeLabel: 'Strona główna',
  },

  topBar: {
    pause: 'Zatrzymaj ruchomy tekst',
    play: 'Uruchom ruchomy tekst',
    modelsLabel: 'Modele aut w katalogu',
  },

  theme: {
    label: 'Kolory strony',
    light: 'Dzień',
    dark: 'Noc',
    system: 'Jak w urządzeniu',
  },

  language: {
    label: 'Język',
    switchTo: (name: string) => `Zmień język na ${name}`,
  },

  finder: {
    heading: 'Znajdź części do swojego auta',
    make: 'Marka',
    model: 'Model',
    year: 'Rocznik',
    choose: 'Wybierz',
    anyYear: 'Każdy',
    submit: 'Pokaż części',
    yourCar: 'Twoje auto',
    change: 'Zmień auto',
    clear: 'Usuń auto',
    showing: (car: string) => `Części do ${car}`,
    fitsYour: (car: string) => `Pasuje do Twojego ${car}`,
    checkYour: (car: string) => `Część uniwersalna. Sprawdź wymiar do ${car}`,
    noFit: (car: string) => `Nie ma na liście Twojego ${car}`,
    exact: 'Opisane do Twojego auta',
    universal: 'Uniwersalna, sprawdź wymiar',
    universalGroup: 'Uniwersalne, sprawdź wymiar',
  },

  home: {
    headline: 'Części do tuningu opisane modelem i rocznikiem',
    heroLead:
      'Splittery, spoilery, felgi i wydechy. Przy każdej części kody nadwozia i roczniki, do których pasuje.',
    categoriesHeading: 'Od czego zaczynasz?',
    categoriesLead: 'Osiem grup, od splittera pod zderzakiem po sprężyny za kołem.',
    categoriesLink: 'Wszystkie części',
    shelfHeading: 'Jeździsz którymś z nich?',
    shelfLead: 'Wybierz markę. Najpierw są części opisane do jej modeli, potem uniwersalne.',
    shelfLink: (make: string) => `Wszystkie części do ${make}`,
    processHeading: 'Z pudełka na zderzak',
    processLead:
      'Część albo przylega, albo nie. Te trzy rzeczy sprawdzasz, zanim cokolwiek zamówisz.',
    processSteps: [
      {
        title: 'Porównaj kod nadwozia',
        text: 'Zderzak G20 to nie zderzak F30. Tabela dopasowania przy każdej części podaje kod nadwozia i roczniki.',
      },
      {
        title: 'Dobierz materiał do jazdy',
        text: 'ABS się ugina i przeżyje krawężnik. FRP jest sztywny i lekki, na tor. Karbon jest najlżejszy i najdroższy w naprawie.',
      },
      {
        title: 'Przeczytaj wiersz „Montaż”',
        text: 'Mówi, czy to taśma, wkręty czy wiercenie, i ile trwa praca. Wszystko, co wymaga wiercenia, zostaw warsztatowi.',
      },
    ],
    processCta: 'Przeczytaj o montażu',
    processImageAlt: 'Przód auta z nitowanymi poszerzeniami nadkoli w warsztacie',
    setsHeading: 'Zestawy, które do siebie pasują',
    setsLead: 'Części do tego samego auta, więc żadna nie wyklucza pozostałych.',
    setsLink: 'Porównaj zestawy',
    closingHeading: 'Nie ma Twojego auta na liście?',
    closingText: 'Podaj markę, kod nadwozia i rocznik oraz część, której szukasz.',
    closingButton: 'Zapytaj o część',
  },

  product: {
    fitsLabel: 'Pasuje do',
    make: 'Marka',
    model: 'Model',
    yearsColumn: 'Roczniki',
    category: 'Kategoria',
    available: 'Dostępny',
    unavailable: 'Chwilowo niedostępny',
    outOfStockShort: 'Niedostępny',
    materialAndFinish: 'Materiał i wykończenie',
    quantity: 'Ilość',
    decrease: 'Zmniejsz ilość',
    increase: 'Zwiększ ilość',
    total: 'Razem',
    addToCart: 'Dodaj do koszyka',
    goToCart: 'Przejdź do koszyka',
    addedToCart: (name: string, qty: number) => `Dodano do koszyka: ${name} (${qty} szt.)`,
    specs: 'Dane techniczne',
    fitment: 'Pasuje do',
    years: 'Roczniki:',
    included: 'W zestawie',
    availableMaterials: 'Dostępne materiały:',
    notListed: 'Nie widzisz swojego modelu?',
    notListedLink: 'Napisz do nas',
    notListedSuffix: 'i podaj kod nadwozia oraz rocznik.',
    related: 'Zobacz też',
    gallery: 'Miniatury zdjęć produktu',
    galleryAlt: (name: string, index: number, total: number) =>
      `${name}, zdjęcie ${index} z ${total}`,
    showImage: (index: number) => `Pokaż zdjęcie ${index}`,
    swatchAlt: 'Próbka splotu karbonu 2x2 twill',
    photoNote: 'Zdjęcie pokazuje miejsce części na aucie, a nie dokładnie ten egzemplarz.',
    imageAlt: (name: string) => `${name} na aucie`,
    view: 'Zobacz',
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
    title: 'Wszystkie części',
    description:
      'Osiem grup części do nadwozia i podwozia. Najpierw wybierz auto, a lista zostawi części, które je wymieniają.',
    productCount: (count: number) => {
      const lastTwo = count % 100;
      const last = count % 10;
      if (count === 1) return '1 produkt';
      if (lastTwo >= 12 && lastTwo <= 14) return `${count} produktów`;
      if (last >= 2 && last <= 4) return `${count} produkty`;
      return `${count} produktów`;
    },
    filters: 'Filtry',
    material: 'Materiał',
    inStockOnly: 'Tylko dostępne od ręki',
    clearFilters: 'Wyczyść filtry',
    viewLabel: 'Widok',
    viewWall: 'Ściana zdjęć',
    viewList: 'Lista części',
    sortBy: 'Sortuj:',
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
    emptyHint: 'Najpierw wybierz auto, potem części, które mają je na liście.',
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
      'To sklep demonstracyjny. Zamówienia nie są realizowane, a płatności nie są pobierane.',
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
    step1: '1. Dane kontaktowe',
    step2: '2. Adres dostawy',
    step3: '3. Sposób dostawy',
    step4: '4. Podsumowanie',
    firstName: 'Imię',
    lastName: 'Nazwisko',
    email: 'E-mail',
    phone: 'Telefon',
    phoneHint: 'Kurier zadzwoni przed dostawą',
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
      terms: 'Musisz zaakceptować regulamin, żeby złożyć zamówienie',
    },
  },

  thankYou: {
    title: 'Dziękujemy za zamówienie',
    lead: 'Zamówienie zostało przyjęte. Poniżej znajdziesz numer referencyjny. Przyda się, gdybyś chciał dopytać o status.',
    orderNumber: 'Numer zamówienia',
    demoNote:
      'Zamówienie nie zostało nigdzie wysłane, żadne dane nie zostały zapisane i nie pobrano żadnej płatności.',
    demoNoteStrong: 'To sklep demonstracyjny.',
    steps: [
      {
        title: 'Potwierdzenie na e-mail',
        text: 'W ciągu kilku minut wyślemy podsumowanie zamówienia wraz z fakturą proforma.',
      },
      {
        title: 'Kompletacja i wysyłka',
        text: 'Produkty z magazynu pakujemy tego samego dnia roboczego. Numer przesyłki dostaniesz SMS-em.',
      },
      {
        title: 'Wsparcie przy montażu',
        text: 'Instrukcja jest w zestawie, a w razie pytań nasz dział techniczny odbiera telefon do 17:00.',
      },
    ],
    step: 'Krok',
    backToCatalog: 'Wróć do katalogu',
    accountPanel: 'Panel klienta',
  },

  notFound: {
    title: 'Ta strona wypadła z zakrętu',
    lead: 'Nie znaleźliśmy strony, której szukasz. Mogła zostać przeniesiona albo adres zawiera literówkę.',
    home: 'Strona główna',
    search: 'Szukaj produktu',
    popular: 'Popularne kategorie',
  },

  about: {
    title: 'Sklep, który podaje konkretne auto',
    description:
      'BodyKit to sklep demonstracyjny. Katalog jest przykładowy, ale opisany tak, jak powinien być opisany prawdziwy: przy każdej części są auta, do których pasuje.',
    imageAlt: 'Auto rajdowe i auto z poszerzonym nadwoziem obok siebie w hali warsztatowej',
    storyHeading: 'Dlaczego wszystko zaczyna się od auta',
    story: [
      'Splitter opisany „do serii 3” dalej może nie pasować do Twojego auta. Zderzak zmienia się z kodem nadwozia, po liftingu i w pakiecie sportowym, a kilka milimetrów szpary wystarczy, żeby krawędź nie przylegała.',
      'Dlatego katalog zaczyna się od auta. Wybierasz markę, model i rocznik, a na liście zostają części z tym autem w opisie, a po nich uniwersalne, do których trzeba coś zmierzyć.',
      'Ceny, dostępność i terminy są przykładowe. Zamówienia nigdzie nie wychodzą i nie ma żadnych płatności.',
    ],
    factsHeading: 'W katalogu',
    facts: { parts: 'części', models: 'modeli aut', categories: 'grup części' },
    valuesHeading: 'Jak opisujemy część',
    values: [
      {
        title: 'Model i roczniki zamiast „pasuje do większości”',
        text: 'Auto, którego nie ma na liście, dostaje informację, że go nie ma. Części uniwersalne mówią, co trzeba zmierzyć.',
      },
      {
        title: 'Montaż prostymi słowami',
        text: 'Taśma, wkręty, nity albo wiercenie. Wiercenie w belce zderzaka to inna praca niż pasek taśmy, więc karta mówi, która to z nich.',
      },
      {
        title: 'Materiał razem z jego słabą stroną',
        text: 'ABS waży więcej, FRP pęka na krawężniku, karbon jest drogi w naprawie. Poradnik podaje obie strony.',
      },
    ],
    photosHeading: 'O zdjęciach',
    photosText:
      'Zdjęcia pochodzą z Unsplash i pokazują miejsce, w którym część siedzi na aucie. Nie przedstawiają dokładnie tej sztuki z przykładowego katalogu.',
    asideText: 'Jeździsz czymś, czego nie ma na liście? Zobacz, co podać w pytaniu.',
    asideCta: 'Przejdź do kontaktu',
  },

  help: {
    title: 'Poradnik montażu',
    description:
      'Sprawdź kod nadwozia, wybierz materiał, przygotuj powierzchnię. Dwanaście pytań, które warto zadać przed pierwszą śrubą.',
    imageAlt: 'Przedni błotnik piaskowego auta z nitowanymi poszerzeniami',
    onThisPage: 'Na tej stronie',
    noQuestion: 'Nie ma Twojego pytania?',
    noQuestionText: 'Dział techniczny odbiera telefon do 17:00.',
    contact: 'Kontakt',
    usefulLinks: 'Przydatne linki',
    links: {
      terms: 'Regulamin, zwroty i reklamacje',
      business: 'Współpraca dla warsztatów',
      packages: 'Gotowe pakiety montażowe',
    },
  },

  contact: {
    title: 'Kontakt',
    description:
      'Marka, kod nadwozia, rocznik i część, której szukasz. Z tymi czterema rzeczami odpowiedź może być konkretna.',
    formHeading: 'Formularz kontaktowy',
    directContact: 'Kontakt bezpośredni',
    openingHours: 'Godziny pracy',
    hoursValue: 'Poniedziałek – piątek, 8:00 – 17:00',
    hoursNote: 'W weekendy odpisujemy na e-maile w pierwszy dzień roboczy.',
    address: 'Adres',
    departmentsHeading: 'Piszesz w konkretnej sprawie?',
    name: 'Imię i nazwisko',
    email: 'E-mail',
    topic: 'Temat',
    topicPlaceholder: 'Wybierz temat…',
    car: 'Auto (marka, model, rocznik)',
    carHint: 'Np. BMW Seria 3 G20, 2021, M-Pakiet',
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
    sentContactPrefix: 'Jeśli chcesz się z nami skontaktować naprawdę, napisz na',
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
    departments: [
      {
        title: 'Dział techniczny',
        text: 'Dobór części, dopasowanie do modelu, pytania o montaż.',
        email: 'tech@bodykitshop.pl',
      },
      {
        title: 'Zamówienia i wysyłka',
        text: 'Status zamówienia, zmiana adresu, terminy realizacji.',
        email: 'orders@bodykitshop.pl',
      },
      {
        title: 'Reklamacje i zwroty',
        text: 'Zgłoszenia gwarancyjne i odstąpienie od umowy.',
        email: 'returns@bodykitshop.pl',
      },
    ],
  },

  business: {
    title: 'Części, które trafiają na Twój podnośnik',
    description:
      'Niektórych części nie montuje się na podjeździe. Ta strona jest dla warsztatów, które je zakładają.',
    imageAlt: 'Dwa coupe BMW ze spoilerami na klapie, zaparkowane przy porcie',
    jobsHeading: 'Robota dla warsztatu',
    jobsLead:
      'Wiercenie, nitowanie, geometria albo praca pod autem. Każda część podaje, czego wymaga.',
    jobColumn: 'Na czym polega praca',
    benefitsHeading: 'Co dawałoby konto warsztatu',
    benefits: [
      {
        title: 'Wysyłka prosto do Twojego klienta',
        text: 'Neutralne opakowanie, w środku Twoje dokumenty.',
      },
      {
        title: 'Pomoc przy aucie po przeróbkach',
        text: 'Gdy wcześniejsza praca zmieniła punkty mocowania, pytasz, zanim coś utniesz.',
      },
      {
        title: 'Reklamacja bez odsyłania części na start',
        text: 'Na początek wystarczą zdjęcia wady i mocowania.',
      },
    ],
    applyHeading: 'Co wysłać',
    applySteps: [
      'Nazwę firmy, NIP i czym zajmuje się warsztat.',
      'Marki, przy których pracujecie najczęściej.',
      'Części, które chcecie zamówić najpierw.',
    ],
    applyNote: 'To sklep demonstracyjny, więc formularz sprawdza pola i niczego nie wysyła.',
    applyCta: 'Otwórz formularz kontaktowy',
  },

  account: {
    title: 'Panel klienta',
    description: 'Podgląd zamówień, zapisane auta i dane do wysyłki.',
    demoNoticeStrong: 'Widok demonstracyjny.',
    demoNotice:
      'Panel pokazuje przykładowe dane. W tym projekcie nie ma logowania ani zapisu po stronie serwera.',
    orderHistory: 'Historia zamówień',
    deliveryDetails: 'Dane do wysyłki',
    changeDetails: 'Zmień dane',
    savedCars: 'Zapisane auta',
    savedCarsNote: 'Zapisane auto pozwala filtrować katalog tylko do pasujących części.',
    statuses: {
      inTransit: 'W drodze',
      delivered: 'Dostarczone',
    },
  },

  packages: {
    title: 'Trzy zestawy, każdy do konkretnego auta',
    description:
      'Każdy zestaw składa się z części z katalogu opisanych do tego samego modelu. Kwota to suma cen części.',
    fits: 'Pasuje do',
    fitting: 'Montaż',
    contents: 'W zestawie',
    total: 'Razem',
    add: 'Dodaj zestaw do koszyka',
    added: 'Zestaw jest w koszyku',
    ask: 'Zapytaj o inne auto',
    footer: 'Chcesz zestaw do innego modelu? Podaj auto i części, które już masz.',
    items: [
      {
        name: 'Street Line',
        tagline: 'Niższa linia boku, ducktail i regulowana wysokość',
        fits: 'Volkswagen Golf VII/VIII',
        note: 'Progi i ducktail bez wiercenia. Gwint wymaga warsztatu i ustawienia geometrii.',
      },
      {
        name: 'Carbon Touch',
        tagline: 'Trzy detale z karbonu w jednym splocie 2x2 twill',
        fits: 'BMW 3 Series G20, BMW 4 Series G22',
        note: 'Zatrzaski, obejmy i taśma. Najpierw zmierz końcówki wydechu: od 54 do 70 mm.',
      },
      {
        name: 'Track Day',
        tagline: 'Aerodynamika z przodu i z tyłu, którą można ustawić',
        fits: 'Toyota GR86, Subaru BRZ ZD8',
        note: 'Wymaga wiercenia w belce zderzaka i w klapie bagażnika.',
      },
    ],
  },

  terms: {
    metaDescription:
      'Warunki sprzedaży, zwrotów, reklamacji i przetwarzania danych osobowych w BodyKit Shop, opisane prostym językiem dla każdego zamówienia.',
    title: 'Regulamin i polityka prywatności',
    description: 'Warunki sprzedaży, zwrotów i przetwarzania danych osobowych.',
    demoStrong: 'Dokument demonstracyjny.',
    demoNotice:
      'Treść przygotowano na potrzeby projektu portfolio. Nie stanowi wzorca umownego ani porady prawnej i nie powinna być wykorzystywana w działającym sklepie bez konsultacji z prawnikiem.',
    tableOfContents: 'Spis treści',
    lastUpdated: 'Ostatnia aktualizacja:',
    tocLabel: 'Spis treści regulaminu',
  },

  styleGuide: {
    title: 'System projektowy',
    description:
      'Tokeny i komponenty BodyKit Shop pokazane na żywo. Każda para kolorów spełnia WCAG 2.2 AA w motywie dziennym i nocnym.',
    brandMark: 'Logo',
    brandMarkNote:
      'Dwa słowa i ukośnik między nimi: szczelina między elementami karoserii. Tylko ukośnik jest czerwony.',
    colors: 'Kolory',
    colorsNote:
      'Papier, czerń i jedna czerwień. Czerwony jest główny przycisk, ukośnik i pas, który wjeżdża na zdjęcie po najechaniu.',
    tokenUsage: {
      '--bg-base': 'Strona',
      '--surface': 'Pasy i pola',
      '--bg-muted': 'Uwagi i podsumowania',
      '--border-default': 'Ramki pól',
      '--text-muted': 'Podpisy',
      '--text-secondary': 'Tekst ciągły',
      '--text-primary': 'Nagłówki i nazwy',
      '--accent': 'Główna akcja',
    },
    typography: 'Pismo',
    typographyNote:
      'Jedna rodzina, Archivo. Szeroka i ciężka w nagłówkach, zwykła w tekście, wąska na listach aut.',
    buttons: 'Przyciski i statusy',
    buttonsNote: 'Jeden czerwony przycisk na widok. Obok kropki statusu zawsze jest słowo.',
    forms: 'Formularze',
    icons: 'Ikony',
    iconsNote: 'Jedna siatka, jedna grubość linii, kolor tekstu wokół.',
    cards: 'Karty produktów',
    cardsNote: 'Po najechaniu zdjęcie się przybliża, a pas pokazuje czas wysyłki.',
    accessibility: 'Dostępność',
    accessibilityFooter: 'Wszystkie komponenty na swoim miejscu:',
    homePage: 'strona główna',
    sampleField: 'Pole tekstowe',
    sampleError: 'Pole z błędem',
    sampleErrorMessage: 'Podaj poprawny adres e-mail',
    sampleSelect: 'Lista wyboru',
    sampleSelectHint: 'Podpowiedź pod etykietą',
    sampleDisabled: 'Pole wyłączone',
    sampleDisabledValue: 'Niedostępne',
    sampleTextarea: 'Dłuższy tekst',
    sampleCheckbox: 'Pole wyboru z etykietą',
    samplePlaceholder: 'Wpisz coś…',
    sampleChoose: 'Wybierz…',
    sampleDescribe: 'Opisz swoją sprawę…',
    a11yItems: [
      {
        title: 'Kontrast',
        text: 'Tekst ma co najmniej 4,5:1, a krawędzie kontrolek 3:1. Biel na czerwieni ma 5,3:1.',
      },
      {
        title: 'Fokus',
        text: 'Jedna obwódka 2px z odstępem 2px, czarna w dzień i biała w nocy, dla osób z klawiaturą.',
      },
      {
        title: 'Ruch',
        text: 'Po najechaniu zmienia się tylko położenie i przezroczystość. Przy ograniczonym ruchu wszystko stoi.',
      },
      {
        title: 'Formularze',
        text: 'Każde pole ma etykietę. Po nieudanym wysłaniu fokus przechodzi na listę błędów.',
      },
      {
        title: 'Klawiatura',
        text: 'Na początku jest link do treści. Escape zamyka panel i oddaje fokus przyciskowi.',
      },
    ],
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
    tagline: 'Sklep demonstracyjny: przykładowy katalog, bez płatności i bez wysyłki.',
    columns: { shop: 'Sklep', help: 'Pomoc', company: 'BodyKit' },
    links: {
      allCategories: 'Wszystkie części',
      search: 'Wyszukiwarka',
      packages: 'Zestawy',
      help: 'Montaż i pytania',
      contact: 'Kontakt',
      account: 'Panel klienta',
      terms: 'Regulamin i zwroty',
      about: 'O sklepie',
      business: 'Dla warsztatów',
      styleGuide: 'Design system',
    },
    copyright: (year: number) => `© ${year} BodyKit Shop`,
    credits: 'Zdjęcia: Unsplash',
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
    polished: 'Polerowana',
    galvanised: 'Ocynkowana',
    'powder-coated': 'Malowana proszkowo',
  },

  common: {
    required: '(pole wymagane)',
  },
};
