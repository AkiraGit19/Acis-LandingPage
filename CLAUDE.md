# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview production build locally
```

## Stack

- **Vite 6** + **React 18** + **TypeScript 5**
- **Tailwind CSS v4** — config via `@theme` block in `src/index.css`, no `tailwind.config.ts`
- **shadcn/ui** — Button and Separator only; other components are custom
- **Google Fonts** — loaded via `<link>` in `index.html`

## Architecture

Single-scroll landing page. `App.tsx` composes 7 sections in order: `Nav → Hero → Servicios → Stats → Filosofia → CTAFinal → Footer`. Each section is a standalone file in `src/sections/`. Shared primitives (`Button`, `Badge`) live in `src/components/`. Utility `cn()` is in `src/lib/utils.ts`.

## Brand System

Strict monochromatic palette — never add colors outside this set:
`#0D0D0D · #0A0A0A · #080808 · #1A1A1A · #2E2E2E · #525252 · #8A8A8A · #EFEFEF · #FFFFFF`

Fonts: **Syne** display/headlines · **Space Grotesk** UI · **Inter** body · **Space Mono** labels/metadata.
Borders: `0.5px solid` only. Border radius: 3px buttons/badges · 6px cards.

Full brand reference: `ACIS_branding_completo_v4.html`
Design spec: `docs/superpowers/specs/2026-06-19-acis-landing-design.md`
