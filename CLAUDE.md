# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A static one-page landing site ("сайт-визитка") for **Skillbox Инженерия** — an engineering education direction covering drones, robotics, additive manufacturing (3D printing), and electronics. Plain HTML/CSS/JS, no framework, no build step, no package manager.

All course, pricing, and tone-of-voice content is sourced from the three `.docx` files in the repo root:
- `Skillbox Инженерия.docx` — product knowledge base: the 4 course "schools" (lineups), their courses, durations, levels, descriptions, prices, and installment-plan pricing; contact/platform info and CTA copy.
- `FAQ Skillbox Инженерия.docx` — Q&A knowledge base for the assistant (not currently rendered on the page, but is the source of truth if an FAQ section is added).
- `Tone of Voice Skillbox Инженерия.docx` — voice/style guide: confident-but-not-arrogant, practical, no "easy success" promises, plain language with terms explained, no corporate jargon or hype words. Any new copy on the site should follow this guide (concrete actions over abstractions, short paragraphs, one idea per sentence).

When adding or editing course/price content, treat the `Skillbox Инженерия.docx` file as the source of truth and keep the "Цены условные, для демонстрационного проекта" disclaimer intact — prices are explicitly fake/demo data.

Since `.docx` files can't be read directly as text and no document-conversion tooling (pandoc/python-docx) is installed in this environment, extract their text via PowerShell by unzipping `word/document.xml` from the archive and stripping `<w:t>` runs (see git history for the exact one-liner used).

## Architecture

Three files, no bundler:

- `index.html` — single page, all sections inline: hero (`#top`), directions overview (`#directions`), tabbed courses/pricing (`#courses`), contact form (`#contacts`).
- `css/style.css` — all styling. Dark theme via CSS custom properties defined in `:root` (`--bg`, `--accent`, `--accent-2`, etc.). Mobile breakpoints at `980px` and `720px`.
- `js/script.js` — vanilla JS, no dependencies, wired up on `DOMContentLoaded`. Responsibilities:
  - Burger menu toggle (adds/removes `.is-open` on `#nav`).
  - Tab switching for the courses section (`.tabs__btn` toggles `.is-active` on matching `.tab-panel[data-panel]`).
  - Direction cards (`.direction-card[data-tab]`) jump to and activate the matching courses tab.
  - Each course card's "Записаться" button reads `data-course` off the parent `.course-card` and the tab id off the ancestor `.tab-panel`, then prefills the contact form's course name and `<select name="direction">` before scrolling to `#contacts`.
  - The contact form has no backend — submit is intercepted (`e.preventDefault()`) and just shows a thank-you message in `#formNote`. Do not wire this to a real endpoint without the user's explicit request.

### Content structure convention

Courses are grouped into 4 "schools", each a `.tab-panel[data-panel]` inside `#tabPanels`, matched to a `.tabs__btn[data-tab]` and a `.direction-card[data-tab]`. The tab ids are fixed strings used across HTML and JS: `drones`, `robotics`, `additive`, `electronics`. When adding a new course, add a `.course-card` with a `data-course="<Course Name>"` attribute inside the correct panel — the JS relies on this attribute, not the visible `<h3>`, to populate the form.

## Running locally

There is no Node/Python runtime available in this environment (`node`, `npx`, `python3` all fail — the `python`/`python3` shims on PATH are Windows Store stubs that don't execute). To preview the site, use the PowerShell static file server already set up in `.claude/`:

- `.claude/launch.json` — Claude Code preview launch config, runs `.claude/serve.ps1` on port `5173`.
- `.claude/serve.ps1` — a minimal `System.Net.HttpListener`-based static file server (serves the project root, maps common MIME types, defaults `/` to `index.html`).

Use the Claude Code preview tool's `preview_start` with the `"project 1"` configuration rather than trying to launch Node/Python tooling. If a real runtime becomes available later, any static server (`npx serve`, `python -m http.server`, etc.) works too since there's no build step — just serve the repo root.
