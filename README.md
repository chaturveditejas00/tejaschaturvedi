# Tejas Chaturvedi — Portfolio

Personal portfolio built with **Node.js, React, TypeScript, and Vite**.

## Features

- **Black + faded red aesthetic** with semantic CSS tokens and a CSS-only animated grid backdrop
- **Interactive Craft Pills** embedded in display typography via HTML5 Canvas (`Web development`, `Interface design`, `Full-stack apps`)
- **Motion with intent** using `motion` (`prefers-reduced-motion` aware, `0.96` tactile press states, spring tab indicator, icon cross-fade on email copy)
- **Project cards** with concentric UI wireframe previews, cursor spotlight, and `Problem -> Built -> Tech -> Learned` breakdowns
- **Accessible by default**: skip link, `:focus-visible` high-contrast rings, keyboard-navigable sections, `inert` mobile drawer focus management, and live-region announcements

## Folder Structure

```text
tejaschaturvedi/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── assets/
│       ├── docs/Tejas_Chaturvedi_Resume.pdf
│       └── images/portrait.jpg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/portfolio.ts
    ├── hooks/
    │   ├── useActiveSection.ts
    │   └── usePointerFine.ts
    ├── styles/
    │   ├── tokens.css
    │   └── global.css
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── WhatIDo.tsx
        ├── Projects.tsx
        ├── Skills.tsx
        ├── Education.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        └── CursorGlow.tsx
```

## Development

```bash
npm install
npm run dev
```

## Build & Typecheck

```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy

Configured for zero-config deployment on **Vercel** (`npm run build`, output `dist/`).

## License

© 2026 Tejas Chaturvedi
