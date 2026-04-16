# Testimonial Page

**Live site:** https://mcastig.github.io/testimonial-page-react/

A responsive testimonial page built with React 19, TypeScript, and Vite. Implements a pixel-faithful recreation of a Figma design across three breakpoints using CSS Grid, Flexbox, and the Sora typeface.

## Tech stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI library |
| TypeScript | 6 | Type safety |
| Vite | 8 | Dev server & bundler |
| Vitest | 4 | Unit test runner |
| Testing Library | 16 | Component testing utilities |
| V8 Coverage | — | Code coverage reports |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5174
```

## Available scripts

```bash
npm run dev        # Start dev server with HMR
npm run build      # Type-check + production bundle
npm run preview    # Serve the production build locally
npm run lint       # ESLint
npm run test       # Vitest in watch mode
npm run test:run   # Vitest single run (CI)
npm run coverage   # Tests + V8 coverage report
```

## Project structure

```
src/
├── App.tsx / App.test.tsx
├── setupTests.ts             # @testing-library/jest-dom setup
├── index.css                 # CSS variables, Sora font, global reset
├── assets/                   # SVG icons and PNG logos
├── components/
│   ├── StarRating/           # Star rating display (filled / empty icons)
│   └── TestimonialCard/      # Brand logo + stars + reviewer + quote
└── pages/
    └── TestimonialPage/      # Page layout: two-column grid + checklist
```

Each component folder contains its `.tsx`, `.css`, and `.test.tsx` files.

## Design

| Breakpoint | Layout |
|---|---|
| ≥ 1024 px (desktop) | Two-column grid — content left, staggered cards right |
| < 1024 px (tablet) | Single column — cards staggered toward the right |
| < 640 px (mobile) | Single column — cards full width |

### Color palette

| Token | Hex | Usage |
|---|---|---|
| `--color-yellow` | `#F5C044` | Star badge background, filled stars |
| `--color-green` | `#4CA154` | Checklist icons |
| `--color-black` | `#18181B` | Headings, reviewer names |
| `--color-dark-gray` | `#52525A` | Body text, quotes, list items |
| `--color-light-gray` | `#D4D4D8` | Empty stars |
| `--color-off-white` | `#FAFAF9` | Page background |
| `--color-white` | `#FFFFFF` | Card backgrounds |

### Typography

All text uses the [Sora](https://fonts.google.com/specimen/Sora) typeface.

| Role | Size |
|---|---|
| Heading | 36 px / 2.25 rem |
| Body | 20 px / 1.25 rem |
| Body 2 | 16 px / 1 rem |
| List item | 14 px / 0.875 rem |

## Testing

```bash
npm run test:run   # 44 tests across 4 suites
npm run coverage   # 100% statements / branches / functions / lines
```

Coverage report is generated in `coverage/` (excluded from git).
