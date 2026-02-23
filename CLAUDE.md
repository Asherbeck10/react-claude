# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server with HMR
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

## Architecture

This is a React 19 + Vite app. All source code lives in `src/`.

- `src/main.jsx` — entry point, mounts `<App />` into `#root`
- `src/App.jsx` — root component with header nav, theme toggle, and page routing
- `src/pages/About.jsx` — About page component
- `src/hooks/useTheme.js` — custom hook for dark/light theme toggle (persisted to `localStorage`)
- `src/index.css` — Tailwind CSS entry point (`@import "tailwindcss"` + dark mode variant)

Pages are rendered in `App.jsx` via a `page` state variable (no router library). The app is a playground/sandbox.

## File Structure

```text
react-claude/
├── index.html          # HTML entry point, contains <div id="root">
├── vite.config.js      # Vite config with React + Tailwind CSS plugins
├── eslint.config.js    # ESLint flat config
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx        # App entry point
    ├── components/
    │   └── ui/
    │       └── Button.jsx  # Button component (variant, onClick, disabled props)
    ├── hooks/
    │   └── useTheme.js # Theme toggle hook (dark/light, localStorage-persisted)
    ├── pages/
    │   └── About.jsx   # About page
    ├── App.jsx         # Root component with nav, theme toggle, page routing
    ├── App.css         # (empty)
    ├── index.css       # Tailwind CSS entry point
    └── assets/
        └── react.svg
```

## Notes

- JS only (no TypeScript); ESLint is configured for `.js` and `.jsx` files
- `no-unused-vars` is set to error, but ignores variables matching `^[A-Z_]`
- Vite uses `@vitejs/plugin-react` (Babel-based Fast Refresh) and `@tailwindcss/vite`
- Styling uses Tailwind CSS v4 utility classes throughout; no custom CSS or inline styles
- Dark mode uses the `dark` class on `document.documentElement`; toggled in `App.jsx` via `theme` state; enabled in Tailwind via `@custom-variant dark (&:where(.dark, .dark *))`
- `Button.jsx` supports `variant` prop (`"default"` | `"ghost"`) mapped to Tailwind class strings

## Conventions

- When creating a new page component, always add a link to it in the header.
