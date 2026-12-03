# brain.md

## Project
- Name: Vedic Math Quest (mathquest)
- Purpose (one line): Immersive browser-based fantasy adventure game teaching Vedic Mathematics through exploration, mastery, and boss battles.
- Live URL: local
- Stack/versions: Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4, Phaser 4, GSAP 3.15 (@gsap/react), Lucide React 1.85
- Icon library (CDN/Package): Lucide React (wrapped in `<Icon />`)
- Fonts: Cinzel (display/serif headings), Plus Jakarta Sans (clean sans body) via `next/font/google`
- Design tokens: base `#0a0d12` (obsidian night) / text `#f3efe6` (warm ivory) / accent `#d4af37` (muted sacred gold)

## Architecture
- `src/app/` — App Router pages (`/`, `/game`, `/techniques`, `/progress`, `/settings`)
- `src/mathematics/` — Pure deterministic Vedic Math engine (techniques, generators, validators, explanations)
- `src/data/` — World 1 (The Forest of Numbers) + locked Worlds 2-4, levels, boss data
- `src/hooks/` — `useGameProgress` (localStorage-backed progression, XP, coins, energy, mastery), `useSound` (Web Audio API procedural synth)
- `src/game/` — Phaser 3/4 scenes (`ForestGameplayScene.ts`) for parallax environment, particles, player/boss entities, attack/damage effects
- `src/components/` — Modular UI: `navigation/`, `landing/`, `adventure/`, `gameplay/`, `ui/`

## File Map
| Path | Purpose |
|---|---|

## Routes
| Route | File | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Cinematic landing page |
| `/game` | `src/app/game/page.tsx` | Adventure World Map & Gameplay |
| `/techniques` | `src/app/techniques/page.tsx` | Vedic Techniques compendium |
| `/progress` | `src/app/progress/page.tsx` | Player stats, mastery, achievements |
| `/settings` | `src/app/settings/page.tsx` | Audio, reduced motion, reset progress |

## Conventions & Decisions
- Pure frontend-only prototype; all state in React + `localStorage`.
- Web Audio API procedural sound effects so zero external audio files are needed and offline play works seamlessly.
- Phaser canvas dynamically imported (`ssr: false`) to prevent SSR window/canvas errors.

## Known Issues / Tech Debt

## Change Log (newest first)
### 2026-12-02 — Initial project setup
- What changed: Initialized Next.js 16 + Tailwind 4 + Phaser + GSAP + Lucide React.
- Files touched: `package.json`, `brain.md`
- Decisions / gotchas: Installed `phaser@4.2.1` (latest).
- Open items: Build design system, math engine, landing, map, and gameplay.
