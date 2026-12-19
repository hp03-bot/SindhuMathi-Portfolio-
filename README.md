# Sindhumathi K — AI-Powered Data Analyst Portfolio

Phase 1 foundation for a futuristic, AI-powered Data Analyst portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, Lucide React, Recharts, and Three.js / React Three Fiber.

## Architecture Principles

1. Modular, reusable UI and layout components inside `src/components/`.
2. Verified personal profile, projects, and skills data isolated in `src/data/`.
3. Interactive project demonstrations scoped inside `src/features/analytics-lab/`.
4. AI assistant UI and integration isolated from the core portfolio layout.
5. API keys and secrets kept exclusively on the backend (`server/`), never prefixed with `VITE_`.
6. Strict TypeScript throughout (`tsconfig.json`).
7. Clean separation of routing (`src/App.tsx`), layout (`src/components/layout/`), and pages (`src/pages/`).

## Directory Structure

```text
├── public/                     # Static public assets (favicon.svg)
├── src/
│   ├── components/
│   │   ├── ui/                 # Reusable design-system primitives (Button, GlassCard, Badge)
│   │   └── layout/             # App shell (Layout, Navbar, Footer)
│   ├── sections/               # Homepage editorial sections (Phase 2+)
│   ├── features/
│   │   └── analytics-lab/      # Interactive analytics project demos (Phase 3+)
│   ├── pages/                  # Route-level page views
│   ├── data/                   # Typed verified personal, project, and skill data
│   ├── hooks/                  # Reusable React hooks
│   ├── lib/                    # Shared utilities and constants
│   ├── styles/                 # Design tokens (themes.css) and global styles (globals.css)
│   ├── App.tsx                 # Routing and MotionConfig entry
│   └── main.tsx                # Application bootstrap
├── server/                     # Backend API & AI assistant proxy (secrets stay here)
├── data/sample/                # Sample datasets for Analytics Lab demos
├── tests/                      # Automated unit and integration tests
├── .env.example                # Environment variable contract
├── index.html                  # HTML entry and font integration
├── tsconfig.json               # Strict TypeScript configuration
└── vite.config.ts              # Vite + Tailwind v4 + chunking + API proxy config
```

## Design System

- **Palette**: Background `#08090D`, Surface `#10121B`, Primary `#8B5CF6`, Secondary `#06B6D4`, Text `#F8FAFC`, Muted `#A1A1AA`.
- **Typography**: `Space Grotesk` (display/headings), `Inter` (body), `JetBrains Mono` (code/metrics/labels).
- **Visual Language**: Deep dark surfaces, subtle grid texture, restrained violet/cyan luminescence, glassmorphic cards, editorial spacing.

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start Vite dev server
npm run typecheck  # Run strict TypeScript checking
npm run build      # Typecheck and build production bundle
npm run preview    # Preview production build locally
```

## Data Integrity Note

`src/data/personal.ts`, `src/data/projects.ts`, and `src/data/skills.ts` contain strongly-typed schemas populated **only** with verified facts currently provided (`Sindhumathi K`, `Data Analyst`). Provide the resume file to populate education, skills, internship, certification, contact details, and projects without any invented data.
