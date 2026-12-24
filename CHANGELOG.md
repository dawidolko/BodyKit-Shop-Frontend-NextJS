# Changelog

## 2.0.0 - 2026-12-24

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
