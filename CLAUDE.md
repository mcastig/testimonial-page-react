# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Live site:** https://mcastig.github.io/testimonial-page-react/
**Repository:** https://github.com/mcastig/testimonial-page-react

## Commands

```bash
npm run dev        # Start dev server with HMR at http://localhost:5174
npm run build      # Type-check with tsc, then bundle with Vite
npm run lint       # Run ESLint across the project
npm run preview    # Preview the production build locally
npm run test       # Run tests in watch mode
npm run test:run   # Run tests once (CI mode)
npm run coverage   # Run tests with V8 coverage report
```

## Architecture

Vite + React 19 + TypeScript single-page app. One page, no routing, no state management library.

### Folder structure

```
src/
├── App.tsx                   # Root component — renders TestimonialPage
├── App.test.tsx              # Smoke test for App
├── setupTests.ts             # Imports @testing-library/jest-dom
├── index.css                 # CSS variables, Sora font, body/root reset
├── main.tsx                  # React DOM entry point
├── assets/                   # Static images and SVGs (imported by components)
│   ├── Done_ring_round_fill.svg
│   ├── Star_fill.svg
│   ├── Star_fill_gray.svg
│   ├── google-png.png
│   └── meta-png.png
├── components/
│   ├── StarRating/           # Renders 1–5 filled/empty star icons
│   │   ├── StarRating.tsx
│   │   ├── StarRating.css
│   │   └── StarRating.test.tsx
│   └── TestimonialCard/      # Card with brand logo, stars, reviewer, quote
│       ├── TestimonialCard.tsx
│       ├── TestimonialCard.css
│       └── TestimonialCard.test.tsx
└── pages/
    └── TestimonialPage/      # Two-column grid layout with content + cards
        ├── TestimonialPage.tsx
        ├── TestimonialPage.css
        └── TestimonialPage.test.tsx
```

### Key conventions

- Each component lives in its own folder alongside its `.css` and `.test.tsx` files.
- Static assets are imported directly in the component that uses them; Vite bundles them.
- CSS custom properties are defined in `src/index.css` and consumed everywhere via `var(--name)`.
- The Sora font is loaded via `<link>` preconnect tags in `index.html` (not CSS `@import`).
- TypeScript is configured with two tsconfigs: `tsconfig.app.json` (browser/React) and `tsconfig.node.json` (Vite + Vitest config files).

### Responsive breakpoints

| Breakpoint | Layout |
|---|---|
| ≥ 1024 px | Two-column grid: content left, staggered cards right |
| < 1024 px | Single column: content above, cards staggered right |
| < 640 px  | Single column: cards full-width, no offset |

### Testing

- **Runner**: Vitest v4 with `globals: true` and `jsdom` environment.
- **Matchers**: `@testing-library/jest-dom` extended via `src/setupTests.ts`.
- **Coverage**: V8 provider; HTML + text + lcov reporters; output in `coverage/`.
- **Thresholds**: 80% on statements, branches, functions, and lines (currently 100%).
- CSS is skipped during tests (`css: false`).
