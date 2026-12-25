/**
 * English dictionary. This file defines the shape every other locale must
 * satisfy, so adding a key here surfaces a type error in the translations
 * until they catch up.
 */
export const en = {
  meta: {
    keywords: [
      'body kit',
      'front splitter',
      'rear spoiler',
      'rear diffuser',
      'side skirts',
      'carbon fibre parts',
      'coilovers',
      'forged wheels',
    ],
  },

  nav: {
    parts: 'Parts',
    byCar: 'By car',
    sets: 'Sets',
    guide: 'Fitting guide',
    workshops: 'Workshops',
    contact: 'Contact',
    about: 'About',
    business: 'Workshops',
    help: 'Fitting guide',
    search: 'Search parts',
    account: 'Customer panel',
    cart: 'Cart',
    cartEmpty: 'Cart, empty',
    cartCount: (count: number) => `Cart, ${count} ${count === 1 ? 'item' : 'items'}`,
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    home: 'BodyKit Shop, home page',
    mobileNav: 'Mobile navigation',
    mainNav: 'Main navigation',
    categoriesLabel: 'Parts',
    groupsLabel: 'Part groups',
    allParts: 'All parts',
    allPartsText: 'Every part in one list, with filters for your car, material and stock.',
    byCarText: 'Pick your model and see only the parts listed for it.',
    skipToContent: 'Skip to content',
    breadcrumb: 'Breadcrumb',
    homeLabel: 'Home',
  },

  topBar: {
    pause: 'Pause the moving text',
    play: 'Start the moving text',
    modelsLabel: 'Car models in the catalogue',
  },

  theme: {
    label: 'Colours of the page',
    light: 'Day',
    dark: 'Night',
    system: 'Same as the device',
  },

  language: {
    label: 'Language',
    switchTo: (name: string) => `Switch language to ${name}`,
  },

  finder: {
    heading: 'Find parts for your car',
    make: 'Make',
    model: 'Model',
    year: 'Year',
    choose: 'Choose',
    anyYear: 'Any',
    submit: 'Show parts',
    yourCar: 'Your car',
    change: 'Change car',
    clear: 'Remove car',
    showing: (car: string) => `Parts for ${car}`,
    fitsYour: (car: string) => `Fits your ${car}`,
    checkYour: (car: string) => `Universal part. Check the size against your ${car}`,
    noFit: (car: string) => `Not listed for your ${car}`,
    exact: 'Listed for your car',
    universal: 'Universal, check the size',
    universalGroup: 'Universal, check the size',
  },

  home: {
    headline: 'Tuning parts listed by model and year',
    heroLead: 'Splitters, wings, wheels and exhausts, each with the body codes and years it fits.',
    categoriesHeading: 'Where do you start?',
    categoriesLead:
      'Eight groups, from the splitter under the bumper to the springs behind the wheels.',
    categoriesLink: 'All parts',
    shelfHeading: 'Drive one of these?',
    shelfLead: 'Pick a make. Parts that name its models come first, universal ones after them.',
    shelfLink: (make: string) => `All parts for ${make}`,
    processHeading: 'From the box to the bumper',
    processLead:
      'A part either sits flush or it does not. These three checks decide it before you order.',
    processSteps: [
      {
        title: 'Compare the body code',
        text: 'A G20 bumper is not an F30 bumper. The fitment table on every part gives the body code and the years.',
      },
      {
        title: 'Pick the material for the job',
        text: 'ABS bends and survives a kerb. FRP is stiff and light for the track. Carbon is the lightest and costs the most to repair.',
      },
      {
        title: 'Read the fitting row',
        text: 'It says tape, screws or drilling, and how long the job takes. Anything that needs drilling is a job for a workshop.',
      },
    ],
    processCta: 'Read the fitting guide',
    processImageAlt: 'Front of a wide-body car with riveted arches in a workshop',
    setsHeading: 'Sets that work together',
    setsLead: 'Parts that share a car, so nothing on the list rules out the rest.',
    setsLink: 'Compare the sets',
    closingHeading: 'Your car is not on the list?',
    closingText: 'Send the make, body code and year, and say which part you are after.',
    closingButton: 'Ask about a part',
  },

  product: {
    available: 'In stock',
    unavailable: 'Currently unavailable',
    outOfStockShort: 'Out of stock',
    materialAndFinish: 'Material and finish',
    quantity: 'Quantity',
    decrease: 'Decrease quantity',
    increase: 'Increase quantity',
    total: 'Total',
    addToCart: 'Add to cart',
    goToCart: 'Go to cart',
    addedToCart: (name: string, qty: number) => `Added to cart: ${name} (${qty} pcs)`,
    specs: 'Specifications',
    fitment: 'Fits',
    years: 'Model years:',
    included: "What's in the box",
    availableMaterials: 'Available materials:',
    notListed: 'Cannot find your model?',
    notListedLink: 'Contact us',
    notListedSuffix: 'and name the body code and year.',
    related: 'See also',
    gallery: 'Product image thumbnails',
    galleryAlt: (name: string, index: number, total: number) =>
      `${name}, image ${index} of ${total}`,
    showImage: (index: number) => `Show image ${index}`,
    swatchAlt: 'Swatch of 2x2 carbon twill',
    photoNote: 'The photo shows where the part sits on a car. It is not the exact item.',
    imageAlt: (name: string) => `${name}, seen on a car`,
    view: 'View',
    fitsLabel: 'Fits',
    make: 'Make',
    model: 'Model',
    yearsColumn: 'Model years',
    category: 'Category',
    from: 'from',
    warranty: '24-month warranty',
    instructions: 'Fitting instructions included',
  },

  shipping: {
    fast: 'Ships within 24–48 h',
    days: (days: number) => `Ships in ${days} business days`,
    leadTime: (days: number) => `${days} business days lead time`,
  },

  catalog: {
    title: 'All parts',
    description:
      'Eight groups of body and chassis parts. Choose your car first and the list keeps the parts that name it.',
    productCount: (count: number) => `${count} ${count === 1 ? 'product' : 'products'}`,
    filters: 'Filters',
    material: 'Material',
    inStockOnly: 'In stock only',
    clearFilters: 'Clear filters',
    viewLabel: 'View',
    viewWall: 'Image wall',
    viewList: 'Parts list',
    sortBy: 'Sort:',
    sortOptions: {
      featured: 'Featured',
      priceAsc: 'Price: low to high',
      priceDesc: 'Price: high to low',
      name: 'Name A–Z',
    },
    noResults: 'No products match the selected filters',
    noResultsHint: 'Try removing some criteria or browse another category.',
  },

  search: {
    title: 'Search',
    description: 'Search by part name, material, or your car make and model.',
    placeholder: 'Type a part name, make or model…',
    examples: 'Examples:',
    exampleTerms: ['splitter BMW', 'carbon', 'GR86', 'diffuser'],
    label: 'Search products',
    results: (count: number, query: string) =>
      `${count} ${count === 1 ? 'result' : 'results'} for “${query}”`,
    noResults: (query: string) => `No results for “${query}”`,
    noResultsHint: 'Try a broader phrase or browse the catalogue by category.',
    clear: 'Clear search',
    browseByCategory: 'Browse by category',
  },

  cart: {
    title: 'Cart',
    metaDescription: 'The contents of your BodyKit Shop cart.',
    loading: 'Loading cart',
    empty: 'Your cart is empty',
    emptyHint: 'Choose your car first, then the parts that list it.',
    browse: 'Browse the catalogue',
    itemsHeading: 'Products in cart',
    remove: (name: string) => `Remove from cart: ${name}`,
    decrease: (name: string) => `Decrease quantity: ${name}`,
    increase: (name: string) => `Increase quantity: ${name}`,
    quantityLabel: (qty: number) => `Quantity: ${qty}`,
    perUnit: '/ pc',
    continueShopping: 'Continue shopping',
    clearCart: 'Clear cart',
    summary: 'Summary',
    products: (count: number) => `Products (${count} pcs)`,
    delivery: 'Delivery',
    free: 'Free',
    grandTotal: 'Total',
    freeShippingGap: (amount: string) => `You are ${amount} away from free delivery.`,
    checkout: 'Proceed to checkout',
    demoNote: 'This is a demo shop. Orders are not fulfilled and no payments are taken.',
  },

  checkout: {
    title: 'Checkout',
    description: 'Fill in your delivery details. Fields marked with an asterisk are required.',
    emptyCart: 'Your cart is empty',
    emptyCartHint: 'Add products to your cart to place an order.',
    errorSummary: (count: number) =>
      `The form has ${count} ${count === 1 ? 'error' : 'errors'} to fix:`,
    step1: '1. Contact details',
    step2: '2. Delivery address',
    step3: '3. Delivery method',
    step4: '4. Confirmation',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    phone: 'Phone',
    phoneHint: 'The courier will call before delivery',
    street: 'Street and number',
    postalCode: 'Postal code',
    city: 'City',
    wantInvoice: 'I need a VAT invoice',
    company: 'Company name',
    taxId: 'Tax ID',
    acceptTerms: 'I accept the',
    termsLink: 'terms and conditions',
    andPrivacy: 'and privacy policy',
    submit: 'Place order',
    yourOrder: 'Your order',
    demoNote: 'Demo shop: the order will not be fulfilled and no data leaves your browser.',
    deliveryOptions: {
      courier: { label: 'Courier', time: '1–2 business days' },
      locker: { label: 'Parcel locker', time: '1–2 business days' },
      pickup: { label: 'Local pickup (Rzeszów)', time: 'After confirmation' },
    },
    validation: {
      required: 'This field is required',
      email: 'Enter a valid email address, e.g. jan@example.com',
      phone: 'Enter a 9-digit phone number',
      postalCode: 'Postal code in 00-000 format',
      taxId: 'Tax ID must be 10 digits',
      terms: 'You must accept the terms to place an order',
    },
  },

  thankYou: {
    title: 'Thank you for your order',
    lead: 'Your order has been received. Below is the reference number, handy if you want to ask about its status.',
    orderNumber: 'Order number',
    demoNote: 'Nothing was sent anywhere, no data was stored and no payment was taken.',
    demoNoteStrong: 'This is a demo shop.',
    steps: [
      {
        title: 'Email confirmation',
        text: 'Within a few minutes we send an order summary together with a proforma invoice.',
      },
      {
        title: 'Picking and dispatch',
        text: 'Items in stock are packed the same business day. You get the tracking number by SMS.',
      },
      {
        title: 'Fitting support',
        text: 'Instructions are in the box, and our technical desk answers the phone until 17:00.',
      },
    ],
    step: 'Step',
    backToCatalog: 'Back to the catalogue',
    accountPanel: 'Customer panel',
  },

  notFound: {
    title: 'This page went off track',
    lead: 'We could not find the page you are looking for. It may have moved, or the address contains a typo.',
    home: 'Home page',
    search: 'Search products',
    popular: 'Popular categories',
  },

  about: {
    title: 'A parts shop that names the car',
    description:
      'BodyKit is a demonstration shop. The catalogue is sample data, but it is written the way a real parts catalogue should be: every part names the cars it fits.',
    imageAlt: 'A rally car and a wide-body car side by side in a workshop hall',
    storyHeading: 'Why it is built around fitment',
    story: [
      'A splitter listed for "the 3 Series" can still be wrong for your car. The bumper changes with the body code, with a facelift and with a sports package, and a gap of a few millimetres is enough to keep the edge from sitting flush.',
      'So the catalogue starts from the car. Choose a make, a model and a year, and the list keeps only the parts that name that car, followed by the universal ones you have to measure for.',
      'Prices, stock and lead times are sample data. Orders are not sent anywhere and no payment is taken.',
    ],
    factsHeading: 'In the catalogue',
    facts: { parts: 'parts', models: 'car models', categories: 'groups of parts' },
    valuesHeading: 'How a part is described',
    values: [
      {
        title: 'Model and years, not "fits most cars"',
        text: 'A car that is not on the fitment list is shown as not listed. Universal parts say what you need to measure.',
      },
      {
        title: 'Fitting in plain words',
        text: 'Tape, screws, rivets or drilling. Drilling into a bumper beam is a different job than a strip of tape, so the page says which one it is.',
      },
      {
        title: 'Material with its weak side',
        text: 'ABS weighs more, FRP cracks on a kerb, carbon is expensive to repair. The guide gives both sides.',
      },
    ],
    photosHeading: 'About the photos',
    photosText:
      'The photos come from Unsplash and show where a part sits on a car. They do not show the exact item from the sample catalogue.',
    asideText: 'Driving something that is not on the list? See what to include in a question.',
    asideCta: 'Go to contact',
  },

  help: {
    title: 'Fitting guide',
    description:
      'Check the body code, choose the material, prepare the surface. Twelve questions that come up before the first screw.',
    imageAlt: 'Front wing of a sand-coloured car with riveted arches',
    onThisPage: 'On this page',
    noQuestion: 'Question not covered?',
    noQuestionText: 'Our technical desk answers the phone until 17:00.',
    contact: 'Contact',
    usefulLinks: 'Useful links',
    links: {
      terms: 'Terms, returns and complaints',
      business: 'Workshop partnership',
      packages: 'Ready-made fitting packages',
    },
  },

  contact: {
    title: 'Contact',
    description:
      'Make, body code, year and the part you want. With those four things an answer can be exact.',
    formHeading: 'Contact form',
    directContact: 'Direct contact',
    openingHours: 'Opening hours',
    hoursValue: 'Monday – Friday, 8:00 – 17:00',
    hoursNote: 'Emails sent over the weekend are answered on the next business day.',
    address: 'Address',
    departmentsHeading: 'Writing about something specific?',
    name: 'Full name',
    email: 'Email',
    topic: 'Topic',
    topicPlaceholder: 'Choose a topic…',
    car: 'Car (make, model, year)',
    carHint: 'E.g. BMW 3 Series G20, 2021, M Sport',
    message: 'Message',
    privacy: 'I agree to my data being processed so you can reply',
    submit: 'Send message',
    fixFields: (count: number) => `Fix ${count} ${count === 1 ? 'field' : 'fields'}:`,
    sentHeading: 'Form filled in correctly',
    sentText:
      'This is a demo shop, so the message was not sent or stored anywhere. In a live shop this is where a confirmation with a ticket number would appear.',
    sentContactPrefix: 'If you want to reach us for real, write to',
    fillAgain: 'Fill in again',
    validation: {
      required: 'This field is required',
      email: 'Enter a valid email address',
      message: (length: number) =>
        `Please add a bit more detail (min. 20 characters, you have ${length})`,
      privacy: 'Consent to data processing is required',
    },
    topics: [
      'Choosing parts for my car',
      'Availability and lead time',
      'Fitting and instructions',
      'Complaint or return',
      'Business partnership',
      'Other',
    ],
    departments: [
      {
        title: 'Technical desk',
        text: 'Part selection, model fitment, fitting questions.',
        email: 'tech@bodykitshop.pl',
      },
      {
        title: 'Orders and shipping',
        text: 'Order status, address changes, lead times.',
        email: 'orders@bodykitshop.pl',
      },
      {
        title: 'Complaints and returns',
        text: 'Warranty claims and withdrawal from contract.',
        email: 'returns@bodykitshop.pl',
      },
    ],
  },

  business: {
    title: 'Parts that end up on your lift',
    description:
      'Some parts here should not be fitted on a driveway. This page is for the workshops that fit them.',
    imageAlt: 'Two BMW coupes with boot lid spoilers parked by a harbour',
    jobsHeading: 'Jobs for a workshop',
    jobsLead:
      'Drilling, riveting, wheel alignment or work under the car. Each part lists what it needs.',
    jobColumn: 'What the job involves',
    benefitsHeading: 'What a workshop account would include',
    benefits: [
      {
        title: 'Shipping straight to your customer',
        text: 'Neutral packaging, with your paperwork inside the box.',
      },
      {
        title: 'Help with a modified car',
        text: 'When earlier work changed the mounting points, you ask before you cut.',
      },
      {
        title: 'A claim without sending the part back first',
        text: 'Photos of the defect and the mounting are enough to start.',
      },
    ],
    applyHeading: 'What to send',
    applySteps: [
      'Company name, tax ID and what the workshop does.',
      'The makes you work on most often.',
      'The parts you would like to order first.',
    ],
    applyNote: 'This is a demo shop, so the form checks the fields and sends nothing.',
    applyCta: 'Open the contact form',
  },

  account: {
    title: 'Customer panel',
    description: 'Order history, delivery details and saved cars.',
    demoNoticeStrong: 'Demo view.',
    demoNotice:
      'The panel shows sample data. This project has no sign-in and no server-side storage.',
    orderHistory: 'Order history',
    deliveryDetails: 'Delivery details',
    changeDetails: 'Change details',
    savedCars: 'Saved cars',
    savedCarsNote: 'A saved car lets you filter the catalogue down to matching parts.',
    statuses: {
      inTransit: 'In transit',
      delivered: 'Delivered',
    },
  },

  packages: {
    title: 'Three sets, each for one car',
    description:
      'Every set is built from catalogue parts listed for the same model. The total is the sum of the parts.',
    fits: 'Fits',
    fitting: 'Fitting',
    contents: 'In the set',
    total: 'Together',
    add: 'Add the set to the cart',
    added: 'The set is in the cart',
    ask: 'Ask about another car',
    footer: 'Want a set for a different model? Name the car and the parts you already have.',
    items: [
      {
        name: 'Street Line',
        tagline: 'Lower side line, a ducktail and height you can set',
        fits: 'Volkswagen Golf VII/VIII',
        note: 'The skirts and the ducktail need no drilling. The coilovers need a workshop and wheel alignment.',
      },
      {
        name: 'Carbon Touch',
        tagline: 'Three carbon details in one 2x2 twill weave',
        fits: 'BMW 3 Series G20, BMW 4 Series G22',
        note: 'Clips, clamps and tape. Measure the exhaust tips first: 54 to 70 mm.',
      },
      {
        name: 'Track Day',
        tagline: 'Front and rear aero you can adjust',
        fits: 'Toyota GR86, Subaru BRZ ZD8',
        note: 'Needs drilling into the bumper beam and the boot lid.',
      },
    ],
  },

  terms: {
    metaDescription:
      'Conditions of sale, returns, complaints and personal data processing at BodyKit Shop, set out in plain language for every order.',
    title: 'Terms and privacy policy',
    description: 'Conditions of sale, returns and personal data processing.',
    demoStrong: 'Demonstration document.',
    demoNotice:
      'This text was written for a portfolio project. It is not a contractual template or legal advice and should not be used in a live shop without consulting a lawyer.',
    tableOfContents: 'Contents',
    lastUpdated: 'Last updated:',
    tocLabel: 'Terms table of contents',
  },

  styleGuide: {
    title: 'Design system',
    description:
      'The tokens and components of BodyKit Shop, shown live. Every colour pair meets WCAG 2.2 AA in the day and in the night theme.',
    brandMark: 'Logo',
    brandMarkNote:
      'Two words with a slash between them: the gap between two body panels. The slash is the only red part.',
    colors: 'Colours',
    colorsNote:
      'Paper, black and one red. Red is kept for the main button, the slash and the band that enters a photo on hover.',
    tokenUsage: {
      '--bg-base': 'Page',
      '--surface': 'Bands and fields',
      '--bg-muted': 'Notes and summaries',
      '--border-default': 'Field borders',
      '--text-muted': 'Captions',
      '--text-secondary': 'Running text',
      '--text-primary': 'Headings and names',
      '--accent': 'Main action',
    },
    typography: 'Type',
    typographyNote:
      'One family, Archivo. Wide and heavy in headings, normal in text, condensed in fitment lists.',
    buttons: 'Buttons and status',
    buttonsNote: 'One red button per view. A status always has words next to its dot.',
    forms: 'Forms',
    icons: 'Icons',
    iconsNote: 'One grid, one line weight, the colour of the text around them.',
    cards: 'Product cards',
    cardsNote: 'On hover the photo moves closer and the band brings in the dispatch time.',
    accessibility: 'Accessibility',
    accessibilityFooter: 'See every component in place on the',
    homePage: 'home page',
    sampleField: 'Text field',
    sampleError: 'Field with an error',
    sampleErrorMessage: 'Enter a valid email address',
    sampleSelect: 'Select',
    sampleSelectHint: 'Hint under the label',
    sampleDisabled: 'Disabled field',
    sampleDisabledValue: 'Unavailable',
    sampleTextarea: 'Textarea',
    sampleCheckbox: 'Checkbox with a label',
    samplePlaceholder: 'Type something…',
    sampleChoose: 'Choose…',
    sampleDescribe: 'Describe your case…',
    a11yItems: [
      {
        title: 'Contrast',
        text: 'Text reaches at least 4.5:1 and the edges of controls 3:1. White on the red reaches 5.3:1.',
      },
      {
        title: 'Focus',
        text: 'One 2px ring with a 2px offset, black by day and white by night, for keyboard users.',
      },
      {
        title: 'Motion',
        text: 'Hover moves transform and opacity only. With reduced motion everything stands still.',
      },
      {
        title: 'Forms',
        text: 'Every field has a label. A failed submit moves focus to a list of the errors.',
      },
      {
        title: 'Keyboard',
        text: 'The first stop is a skip link. Escape closes a panel and returns focus to its button.',
      },
    ],
  },

  support: {
    label: 'Support',
    lead: 'Like it? Support development',
    install: 'Install app',
    newTab: '(opens in a new tab)',
    hint: 'On iPhone or iPad, tap Share, then Add to Home Screen.',
    gh: 'monthly or one-time',
    bc: 'a one-time tip',
  },

  footer: {
    tagline: 'A demonstration shop: sample catalogue, no payments, nothing is shipped.',
    columns: { shop: 'Shop', help: 'Help', company: 'BodyKit' },
    links: {
      allCategories: 'All parts',
      search: 'Search',
      packages: 'Sets',
      help: 'Fitting guide and questions',
      contact: 'Contact',
      account: 'Customer panel',
      terms: 'Terms and returns',
      about: 'About the shop',
      business: 'For workshops',
      styleGuide: 'Design system',
    },
    copyright: (year: number) => `© ${year} BodyKit Shop`,
    credits: 'Photos: Unsplash',
  },

  materials: {
    abs: 'ABS',
    carbon: 'Carbon',
    frp: 'FRP',
    pu: 'Polyurethane',
    aluminium: 'Aluminium',
    steel: 'Steel',
  },

  finishes: {
    'gloss-black': 'Gloss black',
    'matte-black': 'Matte black',
    'carbon-gloss': 'Carbon gloss',
    'carbon-matte': 'Carbon matte',
    primed: 'Primed for paint',
    polished: 'Polished',
    galvanised: 'Galvanised',
    'powder-coated': 'Powder-coated',
  },

  common: {
    required: '(required field)',
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends (...args: infer A) => infer R
      ? (...args: A) => R
      : T extends readonly (infer E)[]
        ? readonly Widen<E>[]
        : { readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof en>;
