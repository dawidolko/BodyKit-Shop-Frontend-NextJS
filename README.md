<p align="center">
  <a href="https://bodykit.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="BodyKit Shop: a red coupe with a splitter, a wing and forged wheels, drawn by the configurator" width="100%"></a>
</p>

# BodyKit Shop

> A car parts shop where you see the parts on the car before they go in the cart

**BodyKit Shop** is a demonstration storefront for body kits, spoilers, wheels and carbon parts. Its centre is a configurator: choose one of eight cars, paint it, put on a splitter, canards, side skirts, a wing, a diffuser, tips, wheels or lower springs, and the drawing and the price change with every choice. The finished set goes to the cart, to a link or to a picture.

There is no backend. The whole site is static HTML in English and Polish, the cart lives in `localStorage` and nothing is sent anywhere. The parts, prices and stock are invented.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![WCAG](https://img.shields.io/badge/WCAG%202.2-AA-16A34A?logo=accessibleicon&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://bodykit.dawidolko.pl/)** · [Screenshots](#️-screenshots) · [Getting started](#-getting-started)

---

## 🎯 Key Features

- 🚗 **Configurator**: eight cars in three body shapes drawn as SVG, 16 parts that can be seen on them, eight colours, materials and finishes, a camera that moves to the part being chosen, comparison with the factory look
- 🔗 **A set is an address**: car, colour and parts are in the query string, so a set can be sent to a friend or opened from a guide
- 🧩 **One fitment list**: the configurator, the car pages and the product pages read the same data, so no page offers a part that does not fit
- 📐 **Wheel offset calculator**: width, ET and spacer of two wheels, with a cross-section to scale
- 📚 **Guides and car pages**: six guides and a page per car, each with its own drawings, tables and questions
- 🛒 **Cart and checkout**: full validation in the browser, a clear note that the order is not sent
- 🌐 **English and Polish**: own addresses, `hreflang` pairs and a switch that keeps the page and the set
- 🌗 **Light and dark**: both designed, with the system preference as the default
- ♿ **Accessibility**: WCAG 2.2 AA, checked with axe-core, works with a keyboard and with reduced motion
- 📱 **Installable**: a PWA that opens offline after the first visit

---

## 🖼️ Screenshots

| Home page                                                                                     | Configurator                                                                                                |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![A red coupe with buttons on its parts and the price of the set](docs/screenshots/home.webp) | ![A blue coupe on the stage with the list of front splitters beside it](docs/screenshots/configurator.webp) |
| **Ready sets**                                                                                | **Page of a car**                                                                                           |
| ![A white hatchback with the parts of the Street Line set listed](docs/screenshots/sets.webp) | ![A yellow saloon with its example set and the parts that fit](docs/screenshots/car.webp)                   |
| **Part type**                                                                                 | **Wheel offset calculator, dark theme**                                                                     |
| ![Three front splitters, a guide and a comparison table](docs/screenshots/catalogue.webp)     | ![Sliders of two wheels and the cross-section of both](docs/screenshots/guide.webp)                         |

| Home page on a phone                                                   | Configurator on a phone                                                              | A part, dark theme                                                             |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| ![The car above a grid of its parts](docs/screenshots/phone-home.webp) | ![The car stays in view above the options](docs/screenshots/phone-configurator.webp) | ![Carbon mirror caps drawn on a blue car](docs/screenshots/phone-product.webp) |

---

## 🧩 Modules

| Module             | What it does                                                             | Where                                                    |
| ------------------ | ------------------------------------------------------------------------ | -------------------------------------------------------- |
| **Configurator**   | What fits what, the price of a set, its address, moving it to other cars | `src/lib/configurator.ts`, `src/components/configurator` |
| **Drawn car**      | Body shapes, parts and finishes as SVG                                   | `src/components/car`                                     |
| **Fixed drawings** | Sets, car pages and close-ups written as SVG files during the build      | `src/lib/drawings.ts`, `src/app/drawings`                |
| **Catalogue**      | Products, part types, search and filters                                 | `src/lib/products.ts`, `src/lib/search.ts`               |
| **Guides**         | Metadata apart from the texts, so the search does not download them      | `src/content`                                            |
| **Cart and forms** | Rules without React, covered by tests                                    | `src/lib/cart-lines.ts`, `src/lib/validation.ts`         |
| **Search engines** | Titles, share pictures, structured data, sitemap                         | `src/lib/seo.ts`, `src/lib/routes.ts`, `docs/seo.md`     |

### How a part gets on the car

1. `products.ts` lists the makes, models and years a part fits.
2. `optionsFor(car, slot)` returns the parts one place on the car may take.
3. `cleanParts` drops everything unknown, sold out or unfitting, whether it came from an address, from storage or from a change of the car.
4. `Car.tsx` draws the body from a table of points and lays the parts on it.

Only the open configurator is drawn live. A page that shows ten cars loads ten small SVG files, and only when they come into view.

---

## 🎬 Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="A silver coupe turns red and gets a splitter, a wing and forged wheels" width="80%">
</p>

---

## 🛠️ Technology Stack

### Frontend

- **Next.js 16** — App Router with a full static export
- **React 19** — Server and Client Components
- **TypeScript 5.7** — `strict` mode
- **Tailwind CSS 4** — CSS-based configuration via `@tailwindcss/postcss`
- **next/font** — Saira wide italic and Saira text, self-hosted WOFF2 subsets with Polish glyphs

### Tooling & Quality

- **ESLint 9** with `eslint-config-next`
- **Prettier 3**
- **node:test** for the rules and texts, `tests/export-check.mjs` for the built pages
- **axe-core** via `scripts/a11y-audit.mjs`
- **sharp** for the AVIF/WebP image pipeline

### Infrastructure

- **GitHub Actions** — Pages deployment that runs every check first, plus a separate quality workflow
- **GitHub Pages** — static hosting on a custom domain via `public/CNAME`
- **Docker** — multi-stage build, nginx runtime (`.tools/docker/`)
- **Node.js ≥ 22.18** (24 in CI)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 22.18 or newer**, which runs the TypeScript tests without a build step
- **npm**
- Optionally **Docker** for the containerised runtime

### 1. Clone the Repository

```bash
git clone https://github.com/dawidolko/BodyKit-Shop-Frontend-NextJS.git
cd BodyKit-Shop-Frontend-NextJS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run

```bash
npm run dev
```

The app starts at [http://localhost:3000](http://localhost:3000) and redirects to `/en/`.

Production build:

```bash
npm run build     # static export into out/
npm run serve     # preview the built output on :3000
```

### Available Scripts

| Command                             | Purpose                                                               |
| ----------------------------------- | --------------------------------------------------------------------- |
| `npm run dev`                       | Development server                                                    |
| `npm run build`                     | Static export into `out/`                                             |
| `npm run serve`                     | Preview the built output                                              |
| `npm run verify`                    | Everything below that CI checks, in order                             |
| `npm test`                          | Unit tests of the rules and texts                                     |
| `npm run check:export`              | Reads every page in `out/`: titles, links, languages, structured data |
| `npm run typecheck`                 | TypeScript only                                                       |
| `npm run lint` / `lint:fix`         | ESLint                                                                |
| `npm run format` / `format:check`   | Prettier                                                              |
| `npm run audit:a11y`                | axe-core audit (needs a running server)                               |
| `npm run images:fetch`              | Download photo sources                                                |
| `npm run images:optimize`           | Optimize images and write the manifest                                |
| `npm run brand:assets`              | Favicons                                                              |
| `npm run images:render`             | Share pictures and the pictures of this file                          |
| `npm run docker:build`              | Build the Docker image                                                |
| `npm run docker:up` / `docker:down` | Docker Compose                                                        |

---

## 🌐 Internationalisation

Every page lives under a locale segment: `/en/products/gt-wing-1400/` and `/pl/products/gt-wing-1400/`. English is the default.

**Why separate paths rather than a client-side toggle.** A static export has no server to negotiate languages, so a runtime switch would leave search engines seeing a single language and would flash the wrong copy on first paint. Prefixed routes give each language a real, indexable URL, work without JavaScript, and let `hreflang` pair the two versions properly.

**URL slugs stay English in both languages.** `/pl/products/carbon-mirror-caps/` rather than `/pl/produkty/nakladki-lusterek/`. One set of slugs means links, `generateStaticParams` and the language switcher never need a translation table — swapping the locale segment is enough to land on the same page.

### Where the strings live

```
src/i18n/
├── config.ts               # locales, localePath(), switchLocaleInPath()
├── index.ts                # getDictionary()
└── dictionaries/
    ├── en.ts               # source of truth; its shape defines the contract
    └── pl.ts               # typed against en.ts
```

`pl.ts` is typed as `Dictionary`, a widened version of the English object. Add a key to `en.ts` and the Polish file fails to compile until it catches up — a missing translation is a build error, not a silent English fallback.

Product and category content is bilingual in the data layer itself: text fields are `Localized<T>` (`{ en, pl }`) and are read through `t(field, locale)`.

Plural rules that Polish needs and English does not are handled inside the dictionary, as functions: `dict.catalog.productCount(3)` returns `3 products` or `3 produkty` depending on the locale.

### Adding a language

1. Add the code to `locales` in `src/i18n/config.ts` and fill in `localeNames`, `localeTags`, `ogLocales`.
2. Create `src/i18n/dictionaries/<code>.ts` typed as `Dictionary`.
3. Add the language key to every `Localized` field in `categories.ts` and `products.ts`.

TypeScript will point at each spot that still needs attention.

---

## 🎨 Design System

A bright showroom: primer grey floor, white sheets, navy text and one racing red for actions. The number plate of the logo leans 12 degrees, and that angle returns only in the mark under the open menu entry and in the stripes above the footer. The car is the largest thing on the page and everything around it stays quiet.

- **Controls** share one scale (32, 36, 40 and 44 px) and grow to 44 px on touch screens. Selects, dialogs, switches and toasts are own components, in `src/components/ui`.
- **Header** is one 64 px row on every width. "Parts" opens a wide menu with photos of the part types and the list of cars.
- **On a phone** the car stays in view above the options and the price stays at the bottom edge.
- **Photos and drawings**: a part without a photo that shows it is drawn on a car, close up.

### Colour

| Role           | Light                        | Dark                  |
| -------------- | ---------------------------- | --------------------- |
| Primary text   | `carbon-950` — 14.5:1        | `carbon-50` — 17.4:1  |
| Secondary text | `carbon-700` — 8.6:1         | `carbon-200` — 12.7:1 |
| Muted text     | `carbon-600` — 6.4:1         | `carbon-300` — 9.1:1  |
| Link / accent  | `brand-700` — 6.7:1          | `sky` — 10.4:1        |
| Text on accent | white on `brand-600` — 5.9:1 | same pair             |

The light theme sits on primer grey with white sheets on top. In the dark theme sky blue takes over links and selected borders, because red text on navy would not reach 4.5:1. The footer (`.livery`) stays navy in both themes.

### Typography

Saira carries everything: wide italic (700–900) for the page title and prices, upright (400–700) for body text, and condensed with lining figures and a slashed zero for part numbers. Both files are WOFF2 subsets covering Latin and Polish, 19 kB and 39 kB, stored in `src/fonts` under the SIL Open Font License and loaded through `next/font/local`. Only the display face is preloaded, and nothing is requested from a third party.

Full token and component documentation: [`/en/style-guide`](https://bodykit.dawidolko.pl/en/style-guide/).

---

## ♿ Accessibility

The pages are checked with axe-core (WCAG 2.2 A/AA plus best practices) in both languages and both themes:

```bash
npm run build
npx serve out -l 4321 &
npm run audit:a11y
```

What that covers in practice:

- **Contrast** — every text/background pair at 4.5:1 or better, UI elements at 3:1, in both themes.
- **Focus** — one shared `.focus-ring` class, a 2 px ring with a 2 px offset, shown only for `:focus-visible`.
- **Keyboard** — skip link, `Escape` closes panels and restores focus, disclosures expose `aria-expanded`.
- **Forms** — labels bound to controls, errors announced through `role="alert"`, and a failed submit moves focus to a summary that links to each broken field.
- **Language** — `<html lang>` matches the rendered locale, and `hreflang` links pair the two versions.

- **Motion** — `prefers-reduced-motion` collapses every animation to 0.01 ms.
- **High contrast** — `prefers-contrast: more` strengthens borders and muted text.
- **Structure** — one `h1` per page and no skipped heading levels (`ProductCard` takes its level from context).

An accessibility panel, opened from the header or the phone menu, changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

---

## 🖼️ Images

Photographs come from [Unsplash](https://unsplash.com) under a licence that permits commercial use. Credits: [`public/images/CREDITS.md`](public/images/CREDITS.md).

```bash
npm run images:fetch      # downloads sources into .image-cache/ (git-ignored)
npm run images:optimize   # crops, converts and writes the manifest
```

Cropping uses sharp's `attention` strategy, which picks the most salient region instead of a blind centre crop — it matters because several sources are portrait while the layout needs panoramas. The script emits AVIF and WebP at three widths, an LQIP placeholder, and `src/lib/image-manifest.json`.

The `Picture` component reads only from that manifest, so a `srcset` can never point at a variant that is missing from disk — a mistake that would otherwise surface as a 404 in the browser rather than at build time.

---

## 📁 Project Structure

```
BodyKit-Shop-Frontend-NextJS/
├── .github/workflows/     # Pages deployment + quality checks
├── .tools/docker/         # Dockerfile, compose, nginx configuration
├── docs/                  # search plan, pictures of this file
├── public/
│   ├── images/            # AVIF/WebP variants + CREDITS.md
│   ├── og/                # one share picture per page and language
│   └── CNAME, favicon.svg, llms.txt, site.webmanifest, sw.js
├── scripts/               # photo pipeline, favicons, rendered pictures, axe audit
├── tests/                 # unit tests and the check of the built pages
└── src/
    ├── app/
    │   ├── drawings/      # fixed drawings of cars, written as SVG files
    │   └── [locale]/      # every page in both languages
    ├── components/
    │   ├── car/           # the drawn car
    │   ├── configurator/  # stage, options, paints, ready sets
    │   ├── guides/        # guide blocks and the offset calculator
    │   ├── ui/            # buttons, selects, dialogs, fields, icons
    │   └── cart, checkout, contact, home, layout, product, search, seo
    ├── content/           # guides, notes on part types, help
    ├── i18n/              # locale config and dictionaries
    └── lib/               # catalogue, fitment rules, cart, search, metadata
```

---

## 🐳 Running with Docker

The image is multi-stage: Node builds the static export, nginx serves it. The final layer contains neither Node nor any dependencies.

```bash
# Production on http://localhost:8080
npm run docker:up

# or without compose
docker build -f .tools/docker/Dockerfile -t bodykit-shop .
docker run -p 8080:8080 bodykit-shop

# Development with hot reload on http://localhost:3000
docker compose -f .tools/docker/docker-compose.yml --profile dev up
```

The container runs as an unprivileged user with a read-only filesystem and sends a full set of security headers (CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

> **A note on nginx:** the security headers live in a snippet that is included in every `location` block. That is not decoration — nginx only inherits `add_header` into blocks that declare none of their own, so a single `add_header` inside a `location` silently drops every server-level header.

---

## 🚢 Deploying to GitHub Pages

The site runs on a custom domain: **[bodykit.dawidolko.pl](https://bodykit.dawidolko.pl/)**.

### GitHub configuration

1. **Settings → Pages → Source: GitHub Actions**.
2. **Settings → Pages → Custom domain**: `bodykit.dawidolko.pl`, then tick **Enforce HTTPS**.

[`public/CNAME`](public/CNAME) is copied into the build output, so the domain setting survives every deployment. The workflow verifies the file is present and fails the build if it is missing.

### DNS

Add this record for `dawidolko.pl`:

| Type    | Name      | Value                  |
| ------- | --------- | ---------------------- |
| `CNAME` | `bodykit` | `dawidolko.github.io.` |

Propagation usually takes a few minutes. "Enforce HTTPS" stays greyed out until the certificate is issued.

### Builds

Every push to `main` runs the type check, lint, format check, unit tests, build and the check of the built pages, and deploys only when all of them pass. Because the site is served from the root of a custom domain, `basePath` stays empty. The workflow also writes `.nojekyll`, without which Pages would hide the `_next` directory.

Reproducing the production build locally:

```bash
NEXT_PUBLIC_SITE_URL=https://bodykit.dawidolko.pl npm run build
```

If you ever drop the custom domain and go back to `<user>.github.io/<repo>`, set `NEXT_PUBLIC_BASE_PATH` to `/<repository-name>` in `deploy.yml` and delete `public/CNAME`.

A second workflow (`quality.yml`) checks types, linting and formatting, runs the accessibility audit, and verifies that the Docker image builds and serves its routes and headers correctly.

---

## 📝 Notes

This is a **demonstration project**. Orders are not fulfilled, no payments are taken, and no form sends data anywhere — validation runs in full, but the result stays in the browser. The terms and privacy policy were written for a mock-up and are not a contractual template.

The parts, prices, stock and delivery times are fictional. The guides hold general knowledge about materials, fitting and wheels.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
