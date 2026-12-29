# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: production build (also type-checks)
- `npm run lint`: ESLint 9 flat config (`eslint.config.mjs`, extends `eslint-config-next`)
- `npx tsc --noEmit`: type-check only (there is no script for it)

There is no test suite.

## Stack

Next.js 16 (App Router) with React 19, Tailwind CSS v4 (configured in CSS, no `tailwind.config`) and GSAP with `@gsap/react`. The path alias `@/*` points to the repo root. Global route types such as `LayoutProps<"/">` come from Next's typegen and are not imported.

## Architecture

Single-page portfolio in French (`lang="fr"`). `app/page.tsx` stacks `Hero`, `Projects` and `About` between `Navbar` and `Footer`. Anchor ids (`#projets`, `#apropos`, `#contact`) must match `navItems` in the site config.

**All copy, links and project data live in [lib/site-config.ts](lib/site-config.ts).** To add a project, add an entry to `projects`. The folder deck has four tab positions and colors (`.f1` to `.f4` in `globals.css`, tabs at 25% steps): a fifth project needs both.

Components are server components by default. Only `layout/navbar.tsx` (mobile menu), `sections/projects.tsx` (which folder is in front) and `components/motion/*` (hero entrance, scroll reveals, highlighter) are client components.

## Styling

- "Folder" theme described in [DESIGN.md](DESIGN.md). Tokens and component classes are plain CSS in [app/globals.css](app/globals.css). Light only, a single accent color.
- Fonts come from `next/font` in `app/layout.tsx`: Anton (titles), Instrument Sans (text), Space Mono (labels).
- Animations must respect `prefers-reduced-motion`.

