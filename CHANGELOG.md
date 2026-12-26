# Changelog

What changed for the people who use the project. Versions follow [SemVer](https://semver.org).

## 2.2.0 (2026-12-26)

A calmer look with more of the shop on one screen.

- A calmer look: smaller headings and gaps, rounded photos and controls, and more of the shop on one screen.
- The first screen puts the headline above the car and the car filter on a card over it.
- All eight groups of parts fit on one screen, with what each is for, and every group page links to the others.
- On a phone the home page is about a sixth shorter and the car filter takes three rows instead of four.
- The photos of a part stay in view while its price, material and fitment are read.
- A link to the bare address of the shop shows a picture and a description when it is shared.
- Shared links have a new picture: the page itself above a band with the logo, the name and the address.

## 2.1.0 (2026-12-25)

The shop is built around the car and photographs of the parts.

- A new look: the car first, then its parts, with photographs instead of drawings.
- The security release of Next.js 16.4.

## 2.0.1 (2026-12-24)

This release describes BodyKit Shop as it is published now.

Version 2.0.0 tried a new design. The application has gone back to the look and the features it had before, and those are the ones the README and the wiki describe. The code of 2.0.0 stays available under its tag.

### What is in it

- 19 products in 8 categories, with filters and product galleries
- Cart and checkout that work in the browser; no order is sent and no payment is taken
- English and Polish, light and dark theme
- Next.js 16, React 19 and Tailwind CSS 4, exported as a static site

### Links

- Live site: https://bodykit.dawidolko.pl
- Documentation: https://github.com/dawidolko/BodyKit-Shop-Frontend-NextJS/wiki

## 2.0.0 (2026-12-24)

### Added

- Configurator: eight cars drawn in SVG, 16 parts that can be put on them, eight colours, materials and finishes, a camera that follows the choice and a comparison with the factory look.
- A set can go to the cart as a whole, be sent as a link or be saved as a picture with its parts and price.
- A working configurator as the first thing on the home page.
- Pages for eight cars with the parts that fit, an example set and what fitting takes.
- Six guides, among them a wheel offset calculator with a drawing to scale.
- Comparison tables and short answers on the pages of part types.
- Search in a dialog that finds cars and guides too.
- Drawn close-ups for parts that had no photo showing them.
- A share picture for every page in both languages, and the search plan in `docs/seo.md`.
- Unit tests and a check of the built pages. Both workflows run them, and a failed check stops the deployment.

### Changed

- New look: a bright showroom, one row of 64 px for the header on every width, a wide menu for parts and cars, and a full-height menu on a phone.
- One set of controls with own selects, dialogs, switches and messages, 44 px high on touch screens.
- The catalogue filters by car first.
- Contact, packages, business and account pages say plainly what a demonstration shop does and does not do.
- The tests need Node.js 22.18 or newer.

### Fixed

- Empty bands above and below the header, which made it about 200 px tall.
- React error 418 on the first load.
- Tax numbers are checked by their checksum, not only by length.
- A damaged cart in the browser storage no longer brings broken lines to the page.
- The exhaust and the suspension parts were listed as aluminium although they are steel.

### Removed

- Invented ratings and review counts, the made-up phone number, e-mail and street address.

## 1.1 (2026-12-07)

BodyKit is redesigned as a tuning-garage parts catalogue and becomes an installable app with support links.

### Highlights

- New design: the shop reads like a tuning-garage parts catalogue.
- Installable PWA with an install button, plus GitHub Sponsors and Buy Coffee links and a navbar support entry.
- English and Polish with locale-prefixed routes.
- Accessibility panel and fixes from an accessibility audit.
- Next.js upgraded to 16.4.2.

### Added

- Web app manifest, service worker and install button.
- Support links and a navbar support entry.
- English/Polish i18n with locale-prefixed routes.
- Accessibility panel.
- Custom domain (CNAME), issue templates and a funding file.

### Changed

- Redesign as a tuning-garage parts catalogue, with refreshed screenshots and banner.
- Site configuration refactored for localisation.
- The site meets the shared quality standard.
- GitHub Pages actions updated and Node bumped to 22.
- README unified with screenshots and a demo; code comments translated to English.

### Fixed

- Next.js bumped to 16.4.2 and transitive dependencies patched.
- Accessible names of the logo link and language switcher contain their visible text.
- The selected theme is kept when switching locale.
- The root page no longer sends Google conflicting signals.
- Prettier formatting fixed so the quality workflow passes.

**Live demo:** https://bodykit.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/BodyKit-Shop-Frontend-NextJS/compare/ver1.0...ver1.1

## 1.0 (2026-08-09)

First release of BodyKit Shop, a front-end car body parts store built with Next.js 16, Tailwind 4 and a carbon/orange design system.

### Highlights

- Catalogue, product, search, cart and checkout pages.
- Product catalogue with categories and a cart stored in the browser.
- Image pipeline with AVIF/WebP variants and blur placeholders.
- WCAG contrast and heading-order fixes, with an accessibility audit in CI.
- Docker setup with nginx and security headers.

### Added

- Next.js 16 and Tailwind 4 scaffold with the design system, logo, favicons and Open Graph card generator.
- Core UI components, layout and home page.
- Catalogue, product, search, cart and checkout pages; content pages, style guide, sitemap and image manifest.
- GitHub Pages deploy and quality workflows; Docker setup with compose profiles.
- Custom domain bodykit.dawidolko.pl.

### Fixed

- All WCAG contrast and heading-order violations.

**Live demo:** https://bodykit.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/BodyKit-Shop-Frontend-NextJS/commits/ver1.0
