# AGENTS.md

Guide for agents working on BodyKit. Add a section per area as conventions
emerge — do not pad sections with content that is not established yet.

## What this project is

A car tuning and body kit storefront built with Next.js, React 19, TypeScript
and Tailwind, exported statically and served from GitHub Pages. It has an
internationalised route tree, a configurator that puts parts on a drawn car, a
filterable catalog and a documented design system.

Read [README.md](README.md) first — it documents the architecture and the
commands used day to day.

## Language

**Code comments are English. UI copy exists in English and Polish**, and both
change in the same commit: dictionaries in `src/i18n/dictionaries`, longer texts
in `src/content`. User-supplied data is rendered exactly as entered and never
normalised.

## Comments

Comments explain **why**, not what. The code already says what it does.

- Use multi-line block comments for anything that needs explaining; avoid
  trailing one-line comments tacked onto the end of a statement.
- A comment that restates the code is deleted rather than reworded.
- Document the constraint, the trade-off or the failure mode that made the code
  look the way it does — that is the part a reader cannot recover from the code.

## Accessibility

Non-negotiable, and cheap if you keep to the existing components:

- Never remove the global `:focus-visible` outline.
- Decorative icons are `aria-hidden="true"`; a meaningful icon gets a
  visually-hidden text equivalent.
- One `<h1>` per page and no skipped heading levels.
- Every page has `<header>`, `<nav>`, `<main id="main-content">` and `<footer>`,
  with a skip link as the first focusable element.
- Every form control has an associated label; errors use `role="alert"`.
- Honour `prefers-reduced-motion`.

## Configurator

- Fitment has one source, `products.ts`. Never list what fits a car by hand.
- Any set from outside (address, storage, another car) goes through `cleanParts`.
- A page that only shows a car uses `CarPicture`, which loads an SVG file. The
  live `Car` component is for the configurator, because each one adds hundreds
  of elements to the page.

## Search

`docs/seo.md` holds the plan. A new indexed page is added to `src/lib/routes.ts`
and needs a share picture (`npm run images:render og`).

## Static export

The site is exported as static files and served from GitHub Pages. Anything that
needs a server at request time will not work, and any value passed in at build
time is compiled into the public bundle — a build-time "secret" is readable by
anyone who opens the page.

## Quality gates

`npm run verify` runs typecheck, lint, format check, unit tests, build and the
check of the built pages — the same gates both workflows enforce. A formatting slip in Markdown fails the run just
as surely as a type error, so run it before pushing.

## Before finishing

- [ ] `npm run verify` passes.
- [ ] The axe-core audit reports no new violations.
- [ ] No secrets committed.
- [ ] Copy is complete in English and Polish.
