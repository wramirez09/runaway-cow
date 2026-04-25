# Runaway Cow — React + Vite + Tailwind

A two-page React port of the Runaway Cow site (home + menu).

## Stack

- **Vite 5** — dev server + bundler
- **React 18** — UI
- **react-router-dom 6** — page routing (`/` and `/menu`)
- **Tailwind CSS 3** — styling, with custom theme tokens for the brand palette + display/serif/mono font stacks

## Quick start

```bash
cd react-app
npm install
npm run dev
```

Open http://localhost:5173 — `/` is the home page, `/menu` is the menu.

## Build

```bash
npm run build      # outputs dist/
npm run preview    # serve the production build
```

## File layout

```
react-app/
├── package.json
├── vite.config.js
├── tailwind.config.js          # brand colors, fonts, keyframes
├── postcss.config.js
├── index.html                  # font links + #root mount
├── public/
│   └── assets/
│       └── owners.png          # owner portrait
└── src/
    ├── main.jsx                # React entry, BrowserRouter, routes
    ├── index.css               # Tailwind layers + a couple of bespoke @keyframes
    ├── components/
    │   ├── Cow.jsx             # original SVG cow logo (4 spot variants)
    │   ├── Marquee.jsx         # scrolling top bar
    │   ├── Nav.jsx             # sticky brand nav with active-route highlight
    │   └── Footer.jsx          # shared footer
    └── pages/
        ├── Home.jsx            # `/`  — hero, features, calendar, visit, about, quicklinks
        └── Menu.jsx            # `/menu` — all 8 menu sections + CTA
```

## Design tokens (tailwind.config.js)

| Token        | Value     | Notes                       |
|--------------|-----------|-----------------------------|
| `pink`       | `#ee3d8b` | brand magenta               |
| `pink-soft`  | `#fbd4e5` |                             |
| `lime`       | `#9bd142` | brand lime                  |
| `lime-soft`  | `#e4f1c5` |                             |
| `cream`      | `#f7f1e6` | warm off-white surface      |
| `paper`      | `#fdfaf2` | page background             |
| `ink`        | `#141414` | primary text                |
| `ink-2`      | `#3a3a3a` | secondary text              |

Fonts (loaded via Google Fonts in `index.html`):

- `font-display` → Archivo Black
- `font-serif`   → Fraunces
- `font-sans`    → Space Grotesk
- `font-mono`    → JetBrains Mono

## Notes

- The owner photo lives in `public/assets/` and is referenced as `/assets/owners.png` so Vite serves it as a static file.
- All content is original — no copyrighted brand assets are reproduced.
- Menu items, prices, and item names are sourced from the original menu image attached to the project.
