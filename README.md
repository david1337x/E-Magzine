# The Josephian — Annual E-Magazine

Interactive digital magazine for **St. Joseph's School, Greater Noida** (Vol. XXIV, 2025–26).  
Built with React 18 + TypeScript + Vite, powered by [StPageFlip](https://github.com/Nodlik/StPageFlip) for realistic page-turn animations on desktop and a swipe carousel on mobile.

---

## Features

- **Realistic page-flip engine** — drag, click, or use arrow keys to turn pages on desktop  
- **Mobile swipe carousel** — horizontal swipe navigation for phones/tablets  
- **Animated intro screen** — branded entry splash before the magazine opens  
- **Chrome UI** — top/bottom bars with progress indicator, page label, and navigation arrows  
- **TOC panel** — table of contents with direct page-jump  
- **Search** — full-text search across all page content  
- **Bookmark & Share** — browser-native share sheet  
- **Stat counter animation** — count-up numbers on the Achievements page  
- **Auto-hide controls** — UI fades after inactivity; returns on interaction  
- **Responsive** — adapts between desktop flipbook and mobile carousel at 768 px breakpoint  

---

## Project Structure

```
the-josephian/
├── public/
│   ├── logo.svg          # School crest (favicon + pages)
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── Chrome.tsx        # Top/bottom navigation bars
│   │   ├── FlipBook.tsx      # Desktop StPageFlip wrapper
│   │   ├── IntroScreen.tsx   # Animated intro splash
│   │   ├── MobileView.tsx    # Mobile swipe carousel
│   │   ├── SwipeHint.tsx     # First-visit swipe hint
│   │   └── TOCPanel.tsx      # Table of contents drawer
│   ├── data/
│   │   ├── pageHTML.ts       # HTML string renderers for all pages
│   │   ├── pages.tsx         # Page metadata (id, title, isCover, meta)
│   │   └── toc.ts            # TOC entries with page targets
│   ├── hooks/
│   │   ├── useAutoHide.ts    # Auto-hide idle timer
│   │   ├── useIsMobile.ts    # Responsive breakpoint hook
│   │   └── useSound.ts       # Page-flip sound effect
│   ├── types/
│   │   └── page-flip.d.ts    # Type declarations for page-flip package
│   ├── App.tsx               # Root component + state wiring
│   ├── index.css             # All styles (design tokens, components)
│   └── main.tsx              # React entry point
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Setup

### Prerequisites

- **Node.js** ≥ 18 (LTS recommended)  
- **npm** ≥ 9

### Install dependencies

```bash
npm install
```

---

## Development

Start the local dev server (hot-reload enabled):

```bash
npm run dev
```

Open [http://localhost:5000](http://localhost:5000) in your browser.

---

## Build for Production

```bash
npm run build
```

Output is written to `dist/`. Preview the production build locally:

```bash
npm run preview
```

---

## Customising Content

All page text and structure lives in **`src/data/pageHTML.ts`**.  
Edit the `pageInnerHTML(id)` switch cases to add real messages, photos, and stats.

| Page id     | What to update                                           |
|-------------|----------------------------------------------------------|
| `editorial` | Student editor names, roles, year                        |
| `toc`       | Update page numbers if the page order changes            |
| `principal` | Principal's message + portrait                           |
| `chairman`  | Chairman/Manager message + portrait                      |
| `achieve`   | Real stats — change `data-count` values in the stat grid |
| `sports`    | Replace gallery tile SVG placeholders with `<img>` tags  |
| `alumni`    | 2–3 real alumni quotes with graduation year              |
| `vision`    | Closing remarks, upcoming initiatives                    |

Cover imagery is loaded from **`/public/logo.svg`** — replace with the official crest at full resolution.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI framework |
| TypeScript | 5.5 | Type safety |
| Vite | 5.4 | Bundler / dev server |
| page-flip | 2.0.7 | 3D page-flip engine (desktop) |

No backend required — fully static, deployable to any CDN (Netlify, Vercel, GitHub Pages, etc.).

---

## Deployment

Build the project and upload the `dist/` folder to any static host:

```bash
npm run build
# upload dist/ to your host
```

For **Vercel** or **Netlify**, point the publish directory to `dist` and the build command to `npm run build`. No server-side configuration required.

---

## License

Private — St. Joseph's School, Greater Noida. All rights reserved.
