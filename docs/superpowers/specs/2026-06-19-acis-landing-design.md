# ACIS Landing Page — Design Spec

**Date:** 2026-06-19  
**Stack:** React + TypeScript + Vite · Tailwind v4 · shadcn/ui  
**Source:** `ACIS_branding_completo_v4.html`

---

## Company

**ACIS SAC** — AI & Cloud Infrastructure Solutions  
Lima, Perú · hola@acis.pe · acis.pe · +51 999 000 000  
CEO & Founder: Carlos Rodríguez

---

## Brand System

### Color palette (strict monochromatic)

| Token       | Hex       | Role         |
|-------------|-----------|--------------|
| Onyx        | `#0D0D0D` | Primary bg   |
| Void        | `#0A0A0A` | Surface      |
| Abyss       | `#080808` | Deep bg      |
| G100        | `#1A1A1A` | Border       |
| G200        | `#2E2E2E` | Divider      |
| G400        | `#525252` | Icon         |
| G600        | `#8A8A8A` | Secondary    |
| G50         | `#EFEFEF` | Light bg     |
| White       | `#FFFFFF` | Contrast     |

No accent colors. Hierarchy via opacity and font weight only.

### Typography

| Font          | Role                        | Weights   |
|---------------|-----------------------------|-----------|
| Syne          | Display / Logo / Headlines  | 700, 800  |
| Space Grotesk | UI / Nav / Subheadings      | 300–600   |
| Inter         | Body / Paragraphs           | 300, 400  |
| Space Mono    | Labels / Tags / Metadata    | 400       |

Loaded via Google Fonts `<link>` in `index.html`.

### Component tokens

- **Border radius:** 3px (buttons, badges, inputs) · 6px (cards)
- **Border style:** `0.5px solid` throughout
- **Button primary:** `bg-white text-[#0D0D0D]` · uppercase · `tracking-[0.08em]` · font Space Grotesk 600
- **Button secondary:** transparent · border `rgba(255,255,255,0.25)` · same typography
- **Button ghost:** no border · underline · `rgba(255,255,255,0.4)`
- **Badge:** Space Mono · 7.5px · uppercase · `tracking-[0.1em]` · 3 variants: white fill, outline, dark fill
- **Input:** transparent bg · border `rgba(255,255,255,0.15)` · Space Grotesk 12px

---

## Page Structure

Single-scroll layout. 7 sections. Global background `#0D0D0D`.

### 1. Nav
- Sticky top, `border-bottom: 0.5px solid #1A1A1A`
- Left: "ACIS" wordmark in Syne Bold
- Right: primary button "Agendar demo" → `mailto:hola@acis.pe`
- No internal navigation links (single-section page)

### 2. Hero
- Height: `100dvh`
- Label (Space Mono, uppercase): `ACIS SAC · LIMA, PERÚ · 2026`
- Headline (Syne Bold, ~80–96px): "Infraestructura inteligente."
- Body (Inter, `rgba(255,255,255,0.5)`): "Diseñamos e implementamos soluciones cloud, agentes IA y automatizaciones para empresas que quieren escalar con precisión."
- CTAs: `[Agendar demo]` (primary → `mailto:hola@acis.pe`) + `[Ver servicios →]` (ghost → smooth scroll to `#servicios`)

### 3. Servicios
- Section id: `servicios`
- Label: `03 — SERVICIOS`
- 3-col grid (1-col mobile, 3-col desktop)
- Cards: `bg-[#111]` · `border: 0.5px solid #1E1E1E` · `border-radius: 6px` · `padding: 24px`
- Each card: indexed number (Space Mono, `rgba(255,255,255,0.2)`), title (Space Grotesk 500), description (Inter, `rgba(255,255,255,0.3)`)

| #  | Title           | Description                                   |
|----|-----------------|-----------------------------------------------|
| 01 | Agentes IA      | Automatización inteligente de procesos        |
| 02 | Cloud Infra     | Implementación y gestión cloud                |
| 03 | Digitalización  | Optimización de procesos internos             |

### 4. Stats
- 3 metrics horizontal layout (stacked on mobile)
- Number: Syne Bold large (60–72px), white
- Description: Inter, `rgba(255,255,255,0.4)`
- Dividers: `0.5px solid #1A1A1A` between items

| Metric | Description                              |
|--------|------------------------------------------|
| 87%    | menos tiempo en procesos manuales        |
| 3×     | velocidad de despliegue en cloud         |
| 100%   | proyectos entregados en plazo            |

*(Last two are placeholder — update with real data)*

### 5. Filosofía
- Background: `#0A0A0A` (visual separation)
- Quote (Inter Light italic, `rgba(255,255,255,0.5)`): *"No digitalizamos por moda. Digitalizamos para que tu empresa vuele."*
- Body copy below the quote
- Optional: vertical rule or subtle border-left accent

### 6. CTA Final
- Centered, full-width section
- Headline (Syne Bold, 48px): "¿Listo para escalar?"
- Primary button large: "Agendar demo" → `mailto:hola@acis.pe`
- Sub-text (Space Mono): `hola@acis.pe · acis.pe · Lima, Perú`

### 7. Footer
- `border-top: 0.5px solid #1A1A1A`
- Left: "ACIS" wordmark (Syne Bold, smaller)
- Right: contact info in Space Mono
- Bottom: `ACIS SAC · 2026`

---

## File Structure

```
src/
  sections/
    Nav.tsx
    Hero.tsx
    Servicios.tsx
    Stats.tsx
    Filosofia.tsx
    CTAFinal.tsx
    Footer.tsx
  components/
    Button.tsx       # primary / secondary / ghost variants
    Badge.tsx        # white / outline / dark variants
  App.tsx            # composes all sections
  index.css          # Tailwind v4 @import + CSS custom props for ACIS tokens
index.html           # Google Fonts <link>
```

---

## Technical Notes

- **Tailwind v4:** config via `@import "tailwindcss"` in `index.css`. ACIS color tokens defined as CSS custom properties (`--color-onyx`, etc.) and referenced in Tailwind via `theme()` or arbitrary values.
- **shadcn/ui:** use `Button` as base for primary/secondary; `Separator` for dividers. Card-level components are custom (simpler than overriding shadcn Card for this minimal design).
- **Fonts:** loaded via `<link>` in `index.html`, referenced in `index.css` via `font-family` custom properties.
- **Contact CTA:** `mailto:hola@acis.pe` — no backend required.
- **Scroll behavior:** `scroll-behavior: smooth` on `html`, `[Ver servicios →]` links to `#servicios`.
- **Responsive:** mobile-first. Hero text scales down. Service grid collapses to 1 col. Stats stack vertically.

---

## Design Rules (from brandbook)

1. Wordmark only on `#0D0D0D`, `#080808`, or `#FFFFFF`
2. Syne for logo/titles only; Space Grotesk for UI; Inter for body; Space Mono for labels
3. Strict monochromatic — no additional colors
4. Photography: high contrast, desaturated or B&W only (no colorful stock)
5. White space is part of the design — don't saturate sections
