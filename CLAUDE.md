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

Pages are rendered in `App.jsx` via a `page` state variable (no router library). The app is a playground/sandbox.

## File Structure

```
react-claude/
├── index.html          # HTML entry point, contains <div id="root">
├── vite.config.js      # Vite config with React plugin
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
    ├── App.css         # Component-scoped styles
    ├── index.css       # Global styles
    └── assets/
        └── react.svg
```

## Notes

- JS only (no TypeScript); ESLint is configured for `.js` and `.jsx` files
- `no-unused-vars` is set to error, but ignores variables matching `^[A-Z_]`
- Vite uses `@vitejs/plugin-react` (Babel-based Fast Refresh)
- Theming uses CSS custom properties (`--bg`, `--color`, `--btn-bg`, `--border`, `--muted`) set on `:root` (dark default) and overridden by `[data-theme="light"]`; `document.documentElement` gets the `data-theme` attribute

## Conventions

- When creating a new page component, always add a link to it in the header.
