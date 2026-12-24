/**
 * English dictionary. This file defines the shape every other locale must
 * satisfy, so adding a key here surfaces a type error in the translations
 * until they catch up.
 */
export const en = {
  meta: {
    siteTitle: 'Body kit configurator and tuning parts | BodyKit Shop',
    siteDescription:
      'Pick your car, put on a splitter, side skirts, a wing and wheels and see the whole body kit before it goes in the cart. Parts listed by model and year.',
  },

  nav: {
    catalog: 'Parts',
    configurator: 'Configurator',
    packages: 'Ready sets',
    guides: 'Guides',
    cars: 'By car',
    about: 'About',
    business: 'Use it in your shop',
    help: 'Help',
    contact: 'Contact',
    search: 'Search',
    account: 'Saved in this browser',
    cart: 'Cart',
    cartEmpty: 'Cart, empty',
    cartCount: (count: number) => `Cart, ${count} ${count === 1 ? 'item' : 'items'}`,
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    home: 'BodyKit Shop: home page',
    mobileNav: 'Site menu',
    mainNav: 'Main navigation',
    categoriesLabel: 'Parts by type',
    carsLabel: 'Parts by car',
    allParts: 'All parts',
    allCars: 'All cars',
    more: 'More',
    preferences: 'Preferences',
    accessibility: 'Accessibility settings',
    skipToContent: 'Skip to content',
    breadcrumb: 'Breadcrumb',
    homeLabel: 'Home',
    configuratorNote: 'Put the parts on a drawing of your car and see the price',
    packagesNote: 'Three finished looks with every part listed',
    guidesNote: 'Materials, fitting, wheel offset and ride height explained',
  },

  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },

  language: {
    label: 'Language',
  },

  home: {
    headline: 'Body kits and spoilers, shown on your car',
    lead: 'Choose the car, put the parts on it and watch the set come together with its price. Only parts listed for that model are offered.',
    openConfigurator: 'Open the configurator',
    addSet: 'Add the set to the cart',
    fitsHeading: (car: string) => `Parts that fit the ${car}`,
    fitsLink: (count: number) => `All ${count} parts for this car`,
    categoriesHeading: 'Shop by part',
    categoriesLink: 'All parts',
    setsHeading: 'Three sets that work as a whole',
    setsLead:
      'Each set is drawn from the parts it holds. Open one in the configurator and change whatever you like.',
    setsLink: 'Compare the sets',
    guidesHeading: 'Before you buy or drill',
    guidesLink: 'All guides',
    carsHeading: 'Find your car',
    demoHeading: 'This is a demonstration shop',
    demoText:
      'The parts, prices and stock are invented to show how such a shop can work. Orders are not sent anywhere and nothing is charged. The configurator, the guides and the code are real.',
    demoLink: 'About the project',
  },

  configurator: {
    metaTitle: 'Body kit configurator: build it online | BodyKit Shop',
    metaDescription:
      'Car body kit configurator: pick a car and colour, put on a splitter, skirts, wing, diffuser and wheels, see the look and the price, share the link.',
    title: 'Body kit configurator',
    lead: 'Put parts on the car, change the material and the colour, then add the whole set to the cart.',
    car: 'Car',
    paint: 'Body colour',
    parts: 'Parts',
    groups: { front: 'Front', side: 'Side', rear: 'Rear', wheels: 'Wheels' },
    slots: {
      front: 'Front splitter',
      canards: 'Bumper canards',
      side: 'Side skirts',
      arches: 'Arch flares',
      rear: 'Rear spoiler',
      diffuser: 'Diffuser',
      exhaust: 'Exhaust',
      wheels: 'Wheels',
      ride: 'Suspension',
      mirrors: 'Mirrors',
    },
    stock: 'Leave as it is',
    soldOut: 'sold out',
    details: 'Part details',
    finish: 'Material and finish',
    yourSet: 'Your set',
    partCount: (count: number) => `${count} ${count === 1 ? 'part' : 'parts'}`,
    empty: 'The car is stock. Choose the first part.',
    addToCart: 'Add to cart',
    added: (count: number) => `Added to the cart: ${count} ${count === 1 ? 'part' : 'parts'}`,
    goToCart: 'View cart',
    compare: 'Show stock',
    compareOff: 'Show the set',
    share: 'Copy link',
    shared: 'The link to this set is on the clipboard',
    shareFailed: 'Copying did not work. The address of the set is in the browser bar.',
    picture: 'Save picture',
    reset: 'Clear',
    remove: (name: string) => `Take off: ${name}`,
    moved: (car: string) =>
      `The set moved to the ${car}. Only parts listed for this model stayed on.`,
    drawing: (car: string, paint: string, parts: string) =>
      `Drawing of a ${car}, colour: ${paint}. ${parts ? `Fitted: ${parts}.` : 'No extra parts.'}`,
    drawingNote:
      'The drawing shows the body type and the shape of the parts, it is not a rendering of a particular model.',
    drop: (mm: number) => `${mm} mm lower`,
    howHeading: 'How the configurator works',
    how: [
      {
        title: 'The fitment list decides',
        text: 'For each car you only see parts that name this model in their fitment table. Change the car and a part that does not fit is swapped for one that does, or taken off.',
      },
      {
        title: 'Ride height is to scale',
        text: 'Springs lower the drawing by 35 mm and coilovers by 50 mm, the middle of their 30-70 mm range. The gap between tyre and arch closes by the same proportion.',
      },
      {
        title: 'The link holds the whole set',
        text: 'Car, colour and parts are kept in the page address. Copy it and send it to a friend or a workshop and exactly the same set opens.',
      },
    ],
    faqHeading: 'Questions about the configurator',
    faq: [
      {
        q: 'Is that exactly my car in the drawing?',
        a: 'No. The drawing shows a body type: coupe, saloon or hatchback. The parts keep true proportions to each other, but the lines of a particular model look different.',
      },
      {
        q: 'Why are there fewer parts for my car?',
        a: 'Because only parts with that model in their fitment list are shown. A splitter made for a Golf bumper will not sit flush on a BMW one, even when the width is close.',
      },
      {
        q: 'Can I buy the set?',
        a: 'No, this is a demonstration shop. The set goes into the cart and you can walk through the whole order, but nothing is sent or charged.',
      },
    ],
  },

  cars: {
    metaTitle: 'Body kits and spoilers by car model | BodyKit Shop',
    metaDescription:
      'Choose the make and model: Golf, Audi A3 and A4, BMW 3 and 4 Series, GR86, BRZ, C-Class. The parts that fit and a set to preview on the car.',
    title: 'Body kits for your car model',
    lead: 'Eight models, each with the list of parts that fit and a finished set to open in the configurator.',
    howHeading: 'How a part gets on the list of a car',
    how: [
      {
        heading: 'Body code before the name',
        text: 'A 3 Series from 2017 and one from 2019 share the name and not a single bumper. The list follows body codes such as G20, B9 or W205, and the model years stand beside every part.',
      },
      {
        heading: 'Wheels go by the hub',
        text: 'For wheels the bolt pattern and the centre bore decide, so they are listed by make. Width and offset still need a check, and the calculator does it in a minute.',
      },
      {
        heading: 'Universal parts are marked',
        text: 'Canards, exhaust tips and spacers fit many cars after measuring. They appear on every list, with the dimensions to check on the page of the part.',
      },
    ],
    partCount: (count: number) => `${count} ${count === 1 ? 'part' : 'parts'}`,
    carMetaTitle: (car: string) => `${car} body kit: parts that fit`,
    carMetaDescription: (car: string, count: number) =>
      `${count} body kit parts that fit the ${car}, with model years, fitting and prices. Put them on a drawing of the car and see the whole set.`,
    carTitle: (car: string) => `${car} body kit and spoilers`,
    intro: {
      coupe:
        'A coupe shows most from the side: long doors, a falling roof and a short tail. That is why a set usually starts with the splitter and the line of the sills, and the rear comes after. A wing makes sense here, because the boot lid is flat and strong enough to carry it.',
      sedan:
        'A saloon has a long, calm side line, so small parts do more than big ones. A splitter, a slim lip on the boot and a lower ride height change the proportions while the car stays easy to live with.',
      hatch:
        'A hatchback ends right behind the rear wheel, so every added centimetre shows. A lip on the edge of the roof, side skirts and a diffuser that closes the bumper from below work best.',
    },
    allHeading: (car: string) => `All parts for the ${car}`,
    tableHeading: 'What to know about fitting',
    columns: { part: 'Part', years: 'Model years', fitting: 'Fitting', price: 'Price from' },
    askFitting: 'see the part page',
    anyYear: 'all',
    open: 'Build this set',
    setHeading: 'An example set',
    otherHeading: 'Other cars',
    faqHeading: (car: string) => `Questions about ${car} parts`,
    faq: (car: string, years: string, drilling: string) => [
      {
        q: `Which model years of the ${car} does this list cover?`,
        a: `The list covers ${years}. A part with a narrower range has it in the table, because a facelift often changes the shape of the bumper.`,
      },
      {
        q: `Do ${car} body kit parts need drilling?`,
        a: drilling
          ? `These need drilling or riveting: ${drilling}. The other parts go on with tape and existing points.`
          : 'No. The parts on this list go on with 3M VHB tape, screws and existing mounting points.',
      },
    ],
  },

  guides: {
    metaTitle: 'Body kit, wheel and fitting guides | BodyKit Shop',
    metaDescription:
      'How to choose a splitter and a spoiler, ABS or carbon, fitting with 3M tape, a wheel offset calculator, springs or coilovers. Real numbers and tables.',
    title: 'Guides to body kits and wheels',
    lead: 'Six texts that answer what people ask before they buy: what it does, what fits and what skills it takes.',
    minutes: (count: number) => `${count} min read`,
    partsHeading: 'Parts from this guide',
    relatedHeading: 'Read next',
    faqHeading: 'Common questions',
    tryIt: 'See it on a car',
    contents: 'In this guide',
  },

  offset: {
    heading: 'Wheel offset and width calculator',
    now: 'The wheel you have',
    next: 'The wheel you want',
    width: 'Width (inches)',
    et: 'Offset ET (mm)',
    spacer: 'Spacer (mm)',
    outside: 'Towards the arch',
    inside: 'Towards the damper',
    outwards: (mm: string) => `${mm} mm further out`,
    inwards: (mm: string) => `${mm} mm further in`,
    closer: (mm: string) => `${mm} mm closer to the damper`,
    further: (mm: string) => `${mm} mm away from the damper`,
    same: 'no change',
    note: 'The result is for the wheel alone. A wider tyre adds half of the width difference on each side.',
  },

  product: {
    available: 'In stock',
    unavailable: 'Currently unavailable',
    outOfStockShort: 'Out of stock',
    listPrice: 'List price:',
    materialAndFinish: 'Material and finish',
    quantity: 'Quantity',
    decrease: 'Decrease quantity',
    increase: 'Increase quantity',
    addToCart: 'Add to cart',
    addedToCart: (name: string, qty: number) => `Added to cart: ${name} (${qty} pcs)`,
    specs: 'Specifications',
    fitment: 'Fits',
    included: "What's in the box",
    notListed: 'Cannot find your model?',
    notListedLink: 'See the list of cars',
    related: 'Other parts',
    gallery: 'Product image thumbnails',
    galleryAlt: (name: string, index: number, total: number) =>
      `${name}, image ${index} of ${total}`,
    showImage: (index: number) => `Show image ${index}`,
    imageAlt: (name: string) => `${name}, product photo`,
    partNumber: 'Part no.',
    fitsLabel: 'Fits',
    universal: 'Universal part',
    moreModels: (count: number) => `+${count} more`,
    make: 'Make',
    model: 'Model',
    yearsColumn: 'Model years',
    descriptionHeading: 'About this part',
    onCarHeading: 'See it on a car',
    onCarText: 'Drawn on the cars this part is listed for. Open one and add the rest of the set.',
    openWith: (car: string) => `Open the ${car} with this part`,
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
    car: 'Car',
    anyCar: 'Any car',
    type: 'Type of part',
    allTypes: 'All types',
    partsHeading: 'All parts, for your car',
    otherTypes: 'Other types of parts',
    metaTitle: 'Tuning parts by type and car | BodyKit Shop',
    metaDescription:
      'Splitters, spoilers, diffusers, side skirts, wheels, exhausts, suspension and carbon. Filter by your car and see price, material and model years.',
    title: 'Body kit and tuning parts',
    description:
      'Eight types of parts. Each one names the models and years it fits, so choose the car first and only matching parts stay.',
    productCount: (count: number) => `${count} ${count === 1 ? 'product' : 'products'}`,
    showResults: (count: number) => `Show ${count} ${count === 1 ? 'part' : 'parts'}`,
    filters: 'Filters',
    material: 'Material',
    inStockOnly: 'In stock only',
    clearFilters: 'Clear filters',
    viewLabel: 'View',
    viewWall: 'Photos',
    viewList: 'List',
    compareHeading: 'Compare them side by side',
    columnFacts: 'Key facts',
    columnPart: 'Part',
    columnPrice: 'Price',
    sortBy: 'Sort',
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
    short: 'Search parts',
    close: 'Close search',
    categoryHint: 'type of part',
    title: 'Search',
    description: 'Search by part name, material, or your car make and model.',
    placeholder: 'Type a part name, make or model…',
    examples: 'Examples:',
    /** Sample queries. Model names stay as-is; part names follow the locale. */
    exampleTerms: ['splitter BMW', 'carbon', 'GR86', 'diffuser'],
    label: 'Search products',
    results: (count: number, query: string) =>
      `${count} ${count === 1 ? 'result' : 'results'} for “${query}”`,
    noResults: (query: string) => `No results for “${query}”`,
    noResultsHint: 'Try a broader phrase or browse the catalog by category.',
    clear: 'Clear search',
    browseByCategory: 'Browse by category',
  },

  cart: {
    title: 'Cart',
    metaDescription: 'The contents of your BodyKit Shop cart.',
    loading: 'Loading cart',
    empty: 'Your cart is empty',
    emptyHint: 'Pick parts from the catalog: each one lists the models and years it fits.',
    browse: 'Browse the catalog',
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
    demoNote: 'This is a demo shop: orders are not fulfilled and no payments are taken.',
  },

  checkout: {
    title: 'Checkout',
    description: 'Fill in your delivery details. Fields marked with an asterisk are required.',
    emptyCart: 'Your cart is empty',
    emptyCartHint: 'Add products to your cart to place an order.',
    errorSummary: (count: number) =>
      `The form has ${count} ${count === 1 ? 'error' : 'errors'} to fix:`,
    step1: 'Contact details',
    step2: 'Delivery address',
    step3: 'Delivery method',
    step4: 'Confirmation',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    phone: 'Phone',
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
      email: 'Enter a valid email address, e.g. anna@example.com',
      phone: 'Enter a 9-digit phone number',
      postalCode: 'Postal code in 00-000 format',
      taxId: 'Tax ID must be 10 digits',
      terms: 'Accept the terms to place the order',
    },
  },

  thankYou: {
    title: 'The order went through',
    lead: 'This is where the confirmation of a live shop would be. The number below is made up in your browser.',
    orderNumber: 'Example order number',
    demoNote: 'Nothing was sent anywhere, no data was stored and no payment was taken.',
    demoNoteStrong: 'This is a demonstration shop.',
    stepsHeading: 'What a live shop would do now',
    steps: [
      {
        title: 'Confirm by e-mail',
        text: 'A summary with the parts, finishes and the delivery address.',
      },
      {
        title: 'Check the fitment once more',
        text: 'Model year and bumper version are compared with the order before packing.',
      },
      {
        title: 'Send the parts with instructions',
        text: 'Fasteners, tape cut to size and the fitting guide travel in the same box.',
      },
    ],
    backToCatalog: 'Back to the parts',
    configurator: 'Build another set',
  },

  notFound: {
    title: 'This page went off track',
    lead: 'We could not find the page you are looking for. It may have moved, or the address contains a typo.',
    home: 'Home page',
    search: 'Search products',
    popular: 'Popular categories',
  },

  about: {
    metaTitle: 'About BodyKit Shop, a demo car parts shop',
    metaDescription:
      'What is real and what is invented in BodyKit Shop, how the car configurator checks fitment, where your data stays and who made the project.',
    title: 'About this demonstration shop',
    description:
      'BodyKit Shop shows how a car parts shop can answer the two questions that matter: will it fit, and how will it look.',
    imageAlt: 'Cars with widebody arches inside a workshop hall',
    sections: [
      {
        title: 'What is invented',
        text: [
          'The company, the parts, their prices, stock and delivery times are made up. No order leaves your browser, no payment is taken and no e-mail is sent.',
          'Car makes and model names are used only to describe what a part would fit. The project has no connection with their owners.',
        ],
      },
      {
        title: 'What is real',
        text: [
          'The configurator, the fitment rules behind it, the cart and the order form work the way they would in a live shop. The guides are written from general knowledge about materials, fitting and wheels, and they hold for real cars.',
          'The photographs are real cars photographed by the people listed in the credits. The cars in the configurator are drawn in code, shape by shape.',
        ],
      },
      {
        title: 'How fitment is checked',
        text: [
          'Each part carries a list of makes, models and years. The configurator reads the same list as the product page, so it cannot offer a part that the page does not name. Wheels are listed by bolt pattern and make, and the free-standing wing is left out for hatchbacks, because they have no boot lid to carry it.',
        ],
      },
      {
        title: 'Where your data stays',
        text: [
          'The cart and the theme are kept in the memory of your browser. The site has no server of its own, no account, no cookies and no visitor counting. Clear the site data in the browser and nothing is left.',
        ],
      },
    ],
    authorHeading: 'Who made it',
    author: 'Designed and written by Dawid Olko. The code is open under the MIT licence.',
    authorSite: 'dawidolko.pl',
    authorCode: 'Source code on GitHub',
    asideCta: 'Open the configurator',
  },

  help: {
    metaTitle: 'Body kit help: fitment, materials, fitting | BodyKit',
    metaDescription:
      'Will a part fit an M Sport bumper, does fitting need drilling, does carbon turn yellow? Short answers about choosing, fitting and caring for body kits.',
    title: 'Help with body kit parts',
    description:
      'Short answers about choosing, materials and fitting. Longer ones are in the guides.',
    onThisPage: 'On this page',
    usefulLinks: 'Read more',
  },

  contact: {
    title: 'Contact',
    description:
      'A working form with all its checks. It sends nothing, so for a real reply use the addresses beside it.',
    formHeading: 'Contact form',
    asideHeading: 'Nothing is sent from here',
    asideText:
      'The form checks what you type and then shows what a live shop would answer. To reach the person behind the project, use one of these addresses.',
    authorSite: 'Author’s website',
    authorIssues: 'Report a problem on GitHub',
    name: 'Full name',
    email: 'Email',
    topic: 'Topic',
    topicPlaceholder: 'Choose a topic…',
    car: 'Car',
    carPlaceholder: 'Choose a car…',
    carOther: 'Another car',
    privacyShort: 'Consent',
    message: 'Message',
    privacy: 'I agree to my data being processed so you can reply',
    submit: 'Send message',
    fixFields: (count: number) => `Fix ${count} ${count === 1 ? 'field' : 'fields'}:`,
    sentHeading: 'Form filled in correctly',
    sentText:
      'This is a demo shop, so the message was not sent or stored anywhere. In a live shop this is where a confirmation with a ticket number would appear.',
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
  },

  business: {
    title: 'Use this configurator in your own shop',
    description:
      'The code is open under the MIT licence. A workshop or a shop can put its own parts and cars into it and publish it as plain files.',
    imageAlt: 'Cars prepared for modification in a professional workshop',
    whatHeading: 'What you get',
    what: [
      {
        title: 'Fitment as data',
        text: 'Every part has a list of makes, models and years in one file. The configurator, the product pages and the car pages read the same list.',
      },
      {
        title: 'Cars drawn in code',
        text: 'Three body types built from points and curves. A new part is a shape and a place on the car, so there are no photos to retouch.',
      },
      {
        title: 'No server to run',
        text: 'The build gives HTML, CSS and JavaScript files. They can be put on any hosting, also a free one.',
      },
    ],
    stepsHeading: 'From the code to your shop',
    steps: [
      'Copy the repository and run it on your computer with npm install and npm run dev.',
      'Replace the parts in src/lib/products.ts and the photos in public/images with your own.',
      'Set the cars and the places for parts in src/lib/configurator.ts.',
      'Connect the order form to your shop system or e-mail. In this project it sends nothing.',
      'Run npm run build and publish the out folder.',
    ],
    cta: 'Open the code on GitHub',
  },

  account: {
    title: 'Saved in this browser',
    description:
      'There is no account here and no server. This page shows everything the site keeps, and it is kept only on your device.',
    setHeading: 'Your set',
    setOpen: 'Continue in the configurator',
    cartHeading: 'Your cart',
    cartEmpty: 'The cart is empty.',
    cartOpen: 'Go to the cart',
    clearHeading: 'Delete it all',
    clearText: 'Removes the set, the cart and the chosen theme from this browser.',
    clear: 'Delete saved data',
    cleared: 'Saved data deleted',
  },

  packages: {
    metaTitle: 'Complete body kits: three ready sets | BodyKit Shop',
    metaDescription:
      'Complete body kits for the Golf, BMW 4 Series and GR86: a street set, a carbon set and a track set. Every part, price and fitting time listed.',
    title: 'Complete body kits, ready to fit',
    description:
      'Three sets made of parts that share one edge line and one finish. The price is the sum of the parts, so you can take any of them off.',
    fits: 'Drawn on',
    open: 'Open in the configurator',
    add: 'Add the set to the cart',
    compareHeading: 'The three sets side by side',
    compareColumns: { set: 'Set', car: 'Car', parts: 'Parts', fitting: 'Fitting', price: 'Price' },
    footerLink: 'Start from an empty car',
    footer: 'Driving something else? Pick your car and build a set from the parts that fit it.',
    items: {
      'street-line': {
        name: 'Street Line',
        tagline: 'One dark line around the car, nothing cut or drilled',
        note: 'Tape and screws in existing points, about 3 hours for all four parts.',
      },
      'carbon-touch': {
        name: 'Carbon Touch',
        tagline: 'Four carbon parts with the same 2x2 twill weave',
        note: 'Tape and clips. The diffuser replaces the lower insert of the bumper.',
      },
      'track-day': {
        name: 'Track Day',
        tagline: 'A wide body with a splitter, canards and a wing for the circuit',
        note: 'Work for a body shop: drilling into the bumper beam, riveted flares, wing mounts in the boot lid.',
      },
    },
  },

  terms: {
    metaDescription:
      'What the BodyKit Shop demonstration does with your data (nothing leaves the browser), which licences apply and why no order placed here is binding.',
    title: 'Terms and privacy',
    description: 'Short, because this site sells nothing and collects nothing.',
    updated: 'Last updated:',
    sections: [
      {
        id: 'demo',
        title: 'This is not a shop',
        text: [
          'BodyKit Shop is a demonstration made for a portfolio. The parts, the prices, the stock and the delivery times are invented. Placing an order here does not create a contract, nothing is charged and nothing is shipped.',
          'The guides are written to be true, but they are general. Before you change a real car, check the instructions of the part you buy and the rules in your country.',
        ],
      },
      {
        id: 'data',
        title: 'Your data',
        text: [
          'What you type into the order form or the contact form is checked in your browser and then forgotten. It is not sent or stored.',
          'The browser keeps four things for you: the cart, the last set from the configurator, the theme and the choices of the accessibility panel. They stay on your device. You can delete them on the page about saved data or in the settings of the browser.',
          'The site sets no cookies, counts no visitors and loads nothing from other companies. The hosting provider, like any web server, may keep a technical log of requests.',
        ],
      },
      {
        id: 'licences',
        title: 'Licences and names',
        text: [
          'The code is available under the MIT licence. The photographs come from their authors, who are listed in the credits. The Saira typeface is used under the SIL Open Font Licence.',
          'Car makes and models are trade marks of their owners. They are used only to say what a part would fit.',
        ],
      },
    ],
    savedLink: 'See what is saved in this browser',
    creditsLink: 'Photo credits',
  },

  styleGuide: {
    title: 'Design system',
    description:
      'Colours, type and the components this site is built from, in the theme you use now.',
    brandMark: 'Logo',
    brandMarkNote:
      'A door number on a plate leaning 12 degrees. The angle returns under the open menu entry and in the stripes of the footer.',
    colors: 'Colours',
    colorsNote: 'Text pairs meet 4.5:1 and controls 3:1 in both themes.',
    typography: 'Type',
    typographyNote:
      'Saira wide italic for the one title of a page and for prices, Saira upright for everything else. Both files are served from this site.',
    buttons: 'Buttons',
    forms: 'Form controls',
    badges: 'Labels',
    icons: 'Icons',
    car: 'Drawn cars',
    carNote: 'Three body types take the same parts. The colour is one variable.',
    sampleText: 'Text field',
    sampleError: 'Field with an error',
    sampleErrorMessage: 'Enter a valid email address',
    sampleSelect: 'Select',
    sampleArea: 'Longer text',
    sampleCheckbox: 'Checkbox with a label',
    sampleSwitch: 'Switch',
    sampleQuantity: 'Quantity',
    sampleButton: 'Button',
    sampleDisabled: 'Disabled',
  },

  support: {
    label: 'Support',
    lead: 'Like it? Support development',
    install: 'Install app',
    newTab: '(opens in a new tab)',
    hint: 'On iPhone or iPad, tap Share, then Add to Home Screen.',
    gh: 'monthly or one-time',
    bc: 'one-time tip in PLN',
  },

  footer: {
    tagline:
      'A demonstration shop with body kits, spoilers, wheels and carbon parts, and a configurator that puts them on your car.',
    columns: {
      parts: 'Parts',
      read: 'Guides',
      project: 'Project',
    },
    links: {
      allCategories: 'All parts',
      packages: 'Ready sets',
      cars: 'Parts by car',
      help: 'Help centre',
      contact: 'Contact form',
      account: 'Saved in this browser',
      terms: 'Terms and privacy',
      about: 'About the project',
      business: 'Use it in your shop',
      styleGuide: 'Design system',
      photos: 'Photo credits',
    },
    copyright: (year: number) => `© ${year} Dawid Olko`,
    demoNote: 'Demo shop: orders are not fulfilled and no payments are taken.',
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
  },

  badges: {
    new: 'New',
    sale: 'Sale',
  },

  common: {
    close: 'Close',
    required: '(required field)',
  },
} as const;

/**
 * Widens string literals to `string` while keeping the object shape and any
 * formatter functions intact. Without this, `as const` above would force every
 * translation to repeat the exact English wording.
 */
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
