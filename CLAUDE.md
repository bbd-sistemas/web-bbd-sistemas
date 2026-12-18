# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static one-page marketing site for "Sistemas BBD" (plain HTML + CSS + JS, no build step, no framework, no package manager). Sections, in order, on a single continuous-scroll `index.html`: hero (`#contenido`, with an interactive tabbed preview card), `#soluciones`, `#ahorro` (time-saved calculator), `#casos`, `#proceso` (Nosotros / Cómo trabajamos), `#valores`, `#contacto`.

The visual language follows the "Electric Cobalt" design system: cobalt `#0037B0`, signal coral `#FF5A1F` for WhatsApp/primary CTAs, cool light surfaces, Space Grotesk + Instrument Sans + Space Mono, 1px borders instead of heavy shadows. All tokens live as CSS custom properties at the top of `css/styles.css`; reuse them instead of hard-coding colors. The design system forbids infinite marquees and content hidden behind JS-driven scroll animations.

## Structure

- `index.html` — entire page content/markup
- `css/styles.css` — all styling, organised as numbered sections: tokens, base, layout, components, header, hero, sections, footer, responsive, motion
- `js/main.js` — footer year, accessible mobile menu, WAI-ARIA tabs for the hero preview, and the savings calculator (22 workdays, 60% automation)
- `img/` — static assets; `img/isotipo.svg` is the master logo mark (also inlined in header/footer). Favicons, app icons and `og-image.png` are PNG renders of it — regenerate them if the mark changes
- Icons are an inline SVG sprite at the top of `<body>` (`<svg class="icon"><use href="#i-name">`), not an icon font

## Local development

No build/lint/test tooling exists. Serve the folder with any static file server and open it in a browser, e.g.:

```
npx serve .
```

or Python's `http.server`. Then visit the printed localhost URL.

## Contact / WhatsApp integration

Contact is exclusively via WhatsApp links (`https://wa.me/5492664965180`, Argentine mobile format with the `9`) embedded directly in `index.html`, with a preloaded message. The calculator CTA uses its own message. The number also appears in the JSON-LD `telephone` and in the visible text of the `#contacto` banner. When updating the phone number or message, edit these links directly in `index.html` — there is no config file for this.

## Deployment

Deployment is automatic via `.github/workflows/deploy.yml`: on every push to `main`, the workflow rsyncs the repo contents (excluding `.git*`, `.github`, `README.md`) to the production server at `/srv/sites/bbdsistemas/html/` over SSH, using secrets `SSH_HOST`, `SSH_USER`, and `SSH_PRIVATE_KEY`. There is no staging environment — pushing to `main` deploys straight to production.
