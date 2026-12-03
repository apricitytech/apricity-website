# Apricity homepage (React + Vite)

A responsive one-page React homepage based on the approved Apricity visual direction.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Brand colours

| Token | Hex | Use |
|---|---|---|
| `--pink` | `#F20B70` | Main accent / CTA highlight |
| `--magenta` | `#C0008B` | Gradient transition |
| `--purple` | `#6500A8` | Icons / gradient transition |
| `--blue` | `#2416B8` | Gradient end |
| `--navy` | `#171947` | Dark panels / footer |
| `--navy-deep` | `#101338` | Footer depth |
| `--ink` | `#171943` | Main text |
| `--lavender` | `#F4F1FF` | Light section base |
| `--ice` | `#EEEDFF` | Cool highlight |

All reusable colours are CSS variables at the top of `src/styles.css`.

## Image placeholders

- Hero: `.hero-art` — replace the placeholder with your hero/snowflake illustration.
- About: `.laptop-placeholder` — replace with your laptop/workspace photo.
- CTA: `.cta-placeholder` — replace with your secondary illustration. The Apricity logo is already placed beside the CTA button.
- Header and footer: both use `src/assets/apricity-logo.png`.

To replace a placeholder, swap the `<Placeholder ... />` component in `src/main.jsx` for an `<img>` element and style it in `src/styles.css`. Keep the supplied logo file in `src/assets/` or update the import path.

## Before publishing

Update the email address (`hello@apricity.lk`), social profile links, project content, and company copy. The contact button currently opens the visitor's email app; it is not connected to a backend form.
