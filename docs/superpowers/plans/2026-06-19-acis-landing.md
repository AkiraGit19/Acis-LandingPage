# ACIS Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-scroll landing page for ACIS SAC using React + TypeScript + Vite + Tailwind v4 + shadcn/ui, faithfully implementing the brand system from `ACIS_branding_completo_v4.html`.

**Architecture:** 7 section components (Nav, Hero, Servicios, Stats, Filosofia, CTAFinal, Footer) composed in `App.tsx`. Two shared UI primitives (Button, Badge) live in `src/components/`. All brand tokens are CSS custom properties defined in `src/index.css` via Tailwind v4's `@theme` block.

**Tech Stack:** React 18 + TypeScript 5 · Vite 5 · Tailwind CSS v4 (`@tailwindcss/vite`) · shadcn/ui (Button, Separator) · Google Fonts (Syne, Space Grotesk, Inter, Space Mono)

## Global Constraints

- Working directory: `/Users/akirasanchez/Desktop/acis_landing_page`
- Color palette: strict monochromatic — `#0D0D0D / #0A0A0A / #080808 / #1A1A1A / #2E2E2E / #525252 / #8A8A8A / #EFEFEF / #FFFFFF` — no other colors
- Fonts: Syne (700/800) for display · Space Grotesk (300–600) for UI · Inter (300/400) for body · Space Mono (400) for labels/metadata
- Borders: `0.5px solid` throughout, never thicker
- Border radius: 3px for buttons/badges/inputs · 6px for cards
- Contact CTA: `mailto:hola@acis.pe` — no backend
- Tailwind v4: config via CSS `@theme` block, no `tailwind.config.ts`
- shadcn/ui: use for Button base and Separator only; all other components are custom

---

## File Map

```
/Users/akirasanchez/Desktop/acis_landing_page/
├── index.html                        # Google Fonts <link>, root div
├── vite.config.ts                    # Vite + @tailwindcss/vite plugin
├── tsconfig.json                     # TypeScript config
├── package.json                      # dependencies
├── components.json                   # shadcn/ui config
├── src/
│   ├── index.css                     # @import "tailwindcss" + @theme tokens
│   ├── main.tsx                      # React entry point
│   ├── App.tsx                       # Composes all 7 sections
│   ├── components/
│   │   ├── Button.tsx                # primary / secondary / ghost variants
│   │   └── Badge.tsx                 # white / outline / dark variants
│   └── sections/
│       ├── Nav.tsx
│       ├── Hero.tsx
│       ├── Servicios.tsx
│       ├── Stats.tsx
│       ├── Filosofia.tsx
│       ├── CTAFinal.tsx
│       └── Footer.tsx
```

---

### Task 1: Project Scaffold — Vite + React + TS + Tailwind v4 + shadcn/ui

**Files:**
- Modify: `index.html`
- Create: `vite.config.ts`, `src/index.css`, `src/main.tsx`, `src/App.tsx`

**Interfaces:**
- Produces: running dev server at `http://localhost:5173`, `@/` path alias resolving to `src/`

- [ ] **Step 1: Scaffold Vite project in existing directory**

```bash
cd /Users/akirasanchez/Desktop/acis_landing_page
npm create vite@latest . -- --template react-ts
```

When prompted about existing files, confirm overwrite (CLAUDE.md and the HTML branding file are safe — only `package.json` and config files are generated).

- [ ] **Step 2: Install dependencies**

```bash
npm install
npm install tailwindcss @tailwindcss/vite
```

- [ ] **Step 3: Update `vite.config.ts`**

Replace the generated file with:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
```

Also run:
```bash
npm install -D @types/node
```

- [ ] **Step 4: Replace `src/index.css` with Tailwind v4 + ACIS tokens**

```css
@import "tailwindcss";

@theme {
  --color-onyx: #0D0D0D;
  --color-void: #0A0A0A;
  --color-abyss: #080808;
  --color-g100: #1A1A1A;
  --color-g200: #2E2E2E;
  --color-g400: #525252;
  --color-g600: #8A8A8A;
  --color-g50: #EFEFEF;

  --font-syne: 'Syne', sans-serif;
  --font-grotesk: 'Space Grotesk', sans-serif;
  --font-inter: 'Inter', sans-serif;
  --font-mono: 'Space Mono', monospace;
}

html {
  scroll-behavior: smooth;
  background-color: #0D0D0D;
}

body {
  background-color: #0D0D0D;
  color: #ffffff;
  font-family: 'Space Grotesk', sans-serif;
}
```

- [ ] **Step 5: Add Google Fonts to `index.html`**

Inside `<head>`, before `</head>`, add:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Grotesk:wght@300;400;500;600&family=Inter:wght@300;400&family=Space+Mono&display=swap" rel="stylesheet">
```

Also update the `<title>`:
```html
<title>ACIS — AI & Cloud Infrastructure Solutions</title>
```

- [ ] **Step 6: Init shadcn/ui**

```bash
npx shadcn@latest init
```

When prompted:
- Style: **Default**
- Base color: **Neutral**
- CSS variables: **Yes**
- Config path: leave as detected (`src/index.css`)

- [ ] **Step 7: Add shadcn Button and Separator**

```bash
npx shadcn@latest add button separator
```

- [ ] **Step 8: Replace `src/App.tsx` with a minimal placeholder**

```tsx
export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <p className="text-white p-8" style={{ fontFamily: 'Syne, sans-serif' }}>
        ACIS — scaffold OK
      </p>
    </div>
  )
}
```

- [ ] **Step 9: Verify the dev server runs**

```bash
npm run dev
```

Open `http://localhost:5173`. Expected: dark background, "ACIS — scaffold OK" in Syne font. No console errors.

- [ ] **Step 10: Commit**

```bash
git init
git add -A
git commit -m "feat: scaffold vite+react+ts, tailwind v4, shadcn/ui"
```

---

### Task 2: Shared Components — Button and Badge

**Files:**
- Create: `src/components/Button.tsx`
- Create: `src/components/Badge.tsx`

**Interfaces:**
- Produces:
  - `Button({ variant, size, href, children, className?, onClick? })` — renders `<a>` when `href` is set, `<button>` otherwise
  - `Badge({ variant, children })` — inline span
- Consumes: nothing from earlier tasks

- [ ] **Step 1: Create `src/components/Button.tsx`**

```tsx
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

const base = 'inline-flex items-center justify-center font-semibold uppercase tracking-[0.08em] transition-opacity hover:opacity-80 cursor-pointer'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-white text-[#0D0D0D] rounded-[3px]',
  secondary: 'bg-transparent text-white border border-white/25 rounded-[3px]',
  ghost: 'bg-transparent text-white/40 underline underline-offset-4 font-normal tracking-[0.06em]',
}

const sizes: Record<ButtonSize, string> = {
  sm:  'px-4 py-2 text-[10px]',
  md:  'px-[22px] py-[11px] text-[11px]',
  lg:  'px-8 py-4 text-[12px]',
}

export function Button({ variant = 'primary', size = 'md', href, children, className, onClick }: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (href) {
    return <a href={href} className={classes}>{children}</a>
  }
  return <button className={classes} onClick={onClick}>{children}</button>
}
```

- [ ] **Step 2: Create `src/components/Badge.tsx`**

```tsx
import { cn } from '@/lib/utils'

type BadgeVariant = 'white' | 'outline' | 'dark'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const base = 'inline-flex items-center px-[9px] py-1 rounded-[2px] font-mono text-[7.5px] uppercase tracking-[0.1em]'

const variants: Record<BadgeVariant, string> = {
  white:   'bg-white text-[#0D0D0D]',
  outline: 'bg-transparent text-white/60 border border-white/20',
  dark:    'bg-[#1A1A1A] text-white/40',
}

export function Badge({ variant = 'outline', children, className }: BadgeProps) {
  return <span className={cn(base, variants[variant], className)}>{children}</span>
}
```

- [ ] **Step 3: Verify components import correctly**

Add a temporary import to `src/App.tsx`:

```tsx
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] p-8 flex gap-4 items-center">
      <Button variant="primary">Agendar demo</Button>
      <Button variant="secondary">Ver servicios</Button>
      <Button variant="ghost">Documentación →</Button>
      <Badge variant="white">AI Agents</Badge>
      <Badge variant="outline">Cloud</Badge>
      <Badge variant="dark">SaaS</Badge>
    </div>
  )
}
```

Run `npm run dev`. Expected: white button, outlined button, ghost link, 3 badges — all on dark background. Font is Space Grotesk.

- [ ] **Step 4: Commit**

```bash
git add src/components/Button.tsx src/components/Badge.tsx src/App.tsx
git commit -m "feat: add Button and Badge shared components"
```

---

### Task 3: Nav Section

**Files:**
- Create: `src/sections/Nav.tsx`

**Interfaces:**
- Consumes: `Button` from `@/components/Button`
- Produces: `<Nav />` — no props

- [ ] **Step 1: Create `src/sections/Nav.tsx`**

```tsx
import { Button } from '@/components/Button'

export function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
      style={{ borderBottom: '0.5px solid #1A1A1A', background: '#0D0D0D' }}
    >
      <span
        className="text-white text-xl tracking-[0.08em]"
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
      >
        ACIS
      </span>
      <Button variant="primary" size="sm" href="mailto:hola@acis.pe">
        Agendar demo
      </Button>
    </nav>
  )
}
```

- [ ] **Step 2: Add Nav to App.tsx and verify**

```tsx
import { Nav } from '@/sections/Nav'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <div className="h-screen flex items-center justify-center">
        <span className="text-white/20 font-mono text-xs tracking-widest uppercase">
          content coming soon
        </span>
      </div>
    </div>
  )
}
```

Run `npm run dev`. Expected: sticky dark navbar with "ACIS" wordmark on left, "AGENDAR DEMO" white button on right. Clicking the button opens mail client.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Nav.tsx src/App.tsx
git commit -m "feat: add Nav section"
```

---

### Task 4: Hero Section

**Files:**
- Create: `src/sections/Hero.tsx`

**Interfaces:**
- Consumes: `Button` from `@/components/Button`
- Produces: `<Hero />` — no props

- [ ] **Step 1: Create `src/sections/Hero.tsx`**

```tsx
import { Button } from '@/components/Button'

export function Hero() {
  return (
    <section className="flex items-center justify-center min-h-dvh px-8 pt-20">
      <div className="max-w-4xl w-full flex flex-col gap-10">

        <span
          className="text-white/25 text-[10px] uppercase tracking-[0.22em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · LIMA, PERÚ · 2026
        </span>

        <div className="flex flex-col gap-6">
          <h1
            className="text-white leading-[0.95] tracking-[0.02em]"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(52px, 8vw, 96px)',
            }}
          >
            Infraestructura<br />inteligente.
          </h1>

          <p
            className="text-white/50 leading-relaxed max-w-xl"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '15px' }}
          >
            Diseñamos e implementamos soluciones cloud, agentes IA y automatizaciones
            para empresas que quieren escalar con precisión.
          </p>
        </div>

        <div className="flex items-center gap-6 flex-wrap">
          <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
            Agendar demo
          </Button>
          <Button variant="ghost" size="lg" href="#servicios">
            Ver servicios →
          </Button>
        </div>

      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add Hero to App.tsx**

```tsx
import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <Hero />
    </div>
  )
}
```

Run `npm run dev`. Expected: full-viewport dark section, "ACIS SAC · LIMA, PERÚ · 2026" label in Space Mono, large "Infraestructura inteligente." headline in Syne, body copy in Inter, two CTA buttons. Headline scales with viewport width via `clamp`.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Hero.tsx src/App.tsx
git commit -m "feat: add Hero section"
```

---

### Task 5: Servicios Section

**Files:**
- Create: `src/sections/Servicios.tsx`

**Interfaces:**
- Produces: `<Servicios />` — no props, section id="servicios"

- [ ] **Step 1: Create `src/sections/Servicios.tsx`**

```tsx
const services = [
  { n: '01', title: 'Agentes IA',      desc: 'Automatización inteligente de procesos' },
  { n: '02', title: 'Cloud Infra',     desc: 'Implementación y gestión cloud' },
  { n: '03', title: 'Digitalización',  desc: 'Optimización de procesos internos' },
]

export function Servicios() {
  return (
    <section
      id="servicios"
      className="px-8 py-24"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-12">

        <span
          className="text-white/20 text-[7.5px] uppercase tracking-[0.2em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          03 — Servicios
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {services.map(({ n, title, desc }) => (
            <div
              key={n}
              className="flex flex-col gap-3 p-6 rounded-[6px]"
              style={{ background: '#111111', border: '0.5px solid #1E1E1E' }}
            >
              <span
                className="text-white/20 text-[6.5px] uppercase tracking-[0.12em]"
                style={{ fontFamily: 'Space Mono, monospace' }}
              >
                {n}
              </span>
              <h3
                className="text-white text-[13px] leading-snug"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
              >
                {title}
              </h3>
              <p
                className="text-white/30 text-[10px] leading-relaxed"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add Servicios to App.tsx**

```tsx
import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { Servicios } from '@/sections/Servicios'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <Hero />
      <Servicios />
    </div>
  )
}
```

Run `npm run dev`. Scroll down from hero. Expected: 3 dark cards with numbered index, titles in Space Grotesk, descriptions in Inter. On mobile, stacks to 1 column. Clicking "Ver servicios →" in Hero scrolls smoothly to this section.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Servicios.tsx src/App.tsx
git commit -m "feat: add Servicios section"
```

---

### Task 6: Stats Section

**Files:**
- Create: `src/sections/Stats.tsx`

**Interfaces:**
- Produces: `<Stats />` — no props

- [ ] **Step 1: Create `src/sections/Stats.tsx`**

```tsx
const stats = [
  { value: '87%', label: 'menos tiempo en procesos manuales' },
  { value: '3×',  label: 'velocidad de despliegue en cloud' },  // ponytail: placeholder — update with real data
  { value: '100%', label: 'proyectos entregados en plazo' },    // ponytail: placeholder — update with real data
]

export function Stats() {
  return (
    <section
      className="px-8 py-24"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0A0A0A' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map(({ value, label }, i) => (
            <div
              key={value}
              className="flex flex-col gap-3 py-10 md:py-0 md:px-10"
              style={{
                borderTop: i > 0 ? '0.5px solid #1A1A1A' : undefined,
                borderLeft: i > 0 ? undefined : undefined,
              }}
            >
              <span
                className="text-white leading-none"
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(48px, 6vw, 72px)',
                }}
              >
                {value}
              </span>
              <span
                className="text-white/40 text-[11px] leading-snug max-w-[180px]"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Fix column dividers for desktop layout**

Update the `Stats.tsx` grid item to show vertical dividers between items on desktop:

```tsx
<div
  key={value}
  className="flex flex-col gap-3 py-10 md:py-0 md:px-10"
  style={{
    borderTop: i > 0 ? '0.5px solid #1A1A1A' : undefined,
    borderLeft: i > 0 ? '0.5px solid #1A1A1A' : undefined,
  }}
>
```

(Only the `borderTop` line changes — applies dividers on mobile; `borderLeft` applies on desktop between items.)

- [ ] **Step 3: Add Stats to App.tsx**

```tsx
import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { Servicios } from '@/sections/Servicios'
import { Stats } from '@/sections/Stats'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <Hero />
      <Servicios />
      <Stats />
    </div>
  )
}
```

Run `npm run dev`. Expected: 3 large numbers in Syne Bold on `#0A0A0A` background, divided by hairline borders, small descriptive labels below each.

- [ ] **Step 4: Commit**

```bash
git add src/sections/Stats.tsx src/App.tsx
git commit -m "feat: add Stats section"
```

---

### Task 7: Filosofia Section

**Files:**
- Create: `src/sections/Filosofia.tsx`

**Interfaces:**
- Produces: `<Filosofia />` — no props

- [ ] **Step 1: Create `src/sections/Filosofia.tsx`**

```tsx
export function Filosofia() {
  return (
    <section
      className="px-8 py-24"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#080808' }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-12">

        <span
          className="text-white/20 text-[7.5px] uppercase tracking-[0.2em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Filosofía
        </span>

        <div className="flex flex-col gap-8 max-w-2xl">
          <p
            className="text-white/50 leading-relaxed italic"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '20px' }}
          >
            "No digitalizamos por moda. Digitalizamos para que tu empresa vuele."
          </p>

          <div
            className="w-8"
            style={{ height: '0.5px', background: '#2E2E2E' }}
          />

          <p
            className="text-white/40 leading-loose"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '13px' }}
          >
            En ACIS diseñamos e implementamos la infraestructura que tu empresa necesita
            para operar con precisión. Cloud, agentes IA y automatización no son buzzwords —
            son las herramientas que usamos para que tus equipos hagan el trabajo que importa.
          </p>
        </div>

      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add Filosofia to App.tsx**

```tsx
import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { Servicios } from '@/sections/Servicios'
import { Stats } from '@/sections/Stats'
import { Filosofia } from '@/sections/Filosofia'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <Hero />
      <Servicios />
      <Stats />
      <Filosofia />
    </div>
  )
}
```

Run `npm run dev`. Expected: deep dark section (`#080808`), italic quote in large Inter Light, horizontal hairline divider, body copy below.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Filosofia.tsx src/App.tsx
git commit -m "feat: add Filosofia section"
```

---

### Task 8: CTA Final + Footer Sections

**Files:**
- Create: `src/sections/CTAFinal.tsx`
- Create: `src/sections/Footer.tsx`

**Interfaces:**
- Consumes: `Button` from `@/components/Button`
- Produces: `<CTAFinal />` and `<Footer />` — no props each

- [ ] **Step 1: Create `src/sections/CTAFinal.tsx`**

```tsx
import { Button } from '@/components/Button'

export function CTAFinal() {
  return (
    <section
      className="px-8 py-32 flex flex-col items-center text-center gap-8"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0D0D0D' }}
    >
      <h2
        className="text-white leading-tight"
        style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(36px, 5vw, 56px)',
        }}
      >
        ¿Listo para escalar?
      </h2>

      <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
        Agendar demo
      </Button>

      <span
        className="text-white/25 text-[9px] uppercase tracking-[0.14em]"
        style={{ fontFamily: 'Space Mono, monospace' }}
      >
        hola@acis.pe · acis.pe · Lima, Perú
      </span>
    </section>
  )
}
```

- [ ] **Step 2: Create `src/sections/Footer.tsx`**

```tsx
export function Footer() {
  return (
    <footer
      className="px-8 py-8 flex items-center justify-between flex-wrap gap-4"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <span
        className="text-white text-sm tracking-[0.08em]"
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
      >
        ACIS
      </span>

      <div className="flex flex-col items-end gap-1">
        <span
          className="text-white/25 text-[8px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          hola@acis.pe · acis.pe · +51 999 000 000
        </span>
        <span
          className="text-white/15 text-[7px] uppercase tracking-[0.1em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · Lima, Perú · 2026
        </span>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Add both to App.tsx**

```tsx
import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { Servicios } from '@/sections/Servicios'
import { Stats } from '@/sections/Stats'
import { Filosofia } from '@/sections/Filosofia'
import { CTAFinal } from '@/sections/CTAFinal'
import { Footer } from '@/sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <Hero />
      <Servicios />
      <Stats />
      <Filosofia />
      <CTAFinal />
      <Footer />
    </div>
  )
}
```

Run `npm run dev`. Scroll to bottom. Expected: centered CTA section with large headline, white button, Space Mono contact line. Footer below with wordmark left, contact right.

- [ ] **Step 4: Commit**

```bash
git add src/sections/CTAFinal.tsx src/sections/Footer.tsx src/App.tsx
git commit -m "feat: add CTAFinal and Footer sections"
```

---

### Task 9: Responsive Polish + CLAUDE.md Update

**Files:**
- Modify: `src/sections/Hero.tsx` (mobile spacing)
- Modify: `src/sections/Stats.tsx` (mobile divider fix)
- Modify: `src/sections/Nav.tsx` (mobile padding)
- Modify: `CLAUDE.md`

**Interfaces:**
- Consumes: all section components
- Produces: fully responsive landing page

- [ ] **Step 1: Verify mobile layout at 390px**

In browser DevTools, set viewport to 390×844 (iPhone 14). Walk through each section:

- Nav: wordmark + button fit without overflow ✓
- Hero: headline doesn't overflow, `clamp` scales correctly ✓
- Servicios: 3 cards stack to 1 column ✓
- Stats: 3 stats stack vertically, only `borderTop` dividers show (no `borderLeft`) ✓
- Filosofia: quote readable at mobile font size ✓
- CTAFinal: headline scales, button doesn't overflow ✓
- Footer: wraps gracefully via `flex-wrap` ✓

- [ ] **Step 2: Fix any overflow issues found in Step 1**

Common fixes if needed:

Hero — reduce padding on small screens:
```tsx
// in Hero.tsx, change px-8 to:
className="flex items-center justify-center min-h-dvh px-6 md:px-8 pt-20"
```

Nav — reduce padding on small screens:
```tsx
// in Nav.tsx, change px-8 to:
className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-5"
```

- [ ] **Step 3: Verify smooth scroll**

Click "Ver servicios →" in hero. Expected: page scrolls smoothly to the Servicios section (id="servicios"). If not, confirm `scroll-behavior: smooth` is set on `html` in `src/index.css`.

- [ ] **Step 4: Update CLAUDE.md**

Replace the placeholder CLAUDE.md with:

```markdown
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview production build locally
```

## Stack

- **Vite 5** + **React 18** + **TypeScript 5**
- **Tailwind CSS v4** — config via `@theme` block in `src/index.css`, no `tailwind.config.ts`
- **shadcn/ui** — Button and Separator only; other components are custom
- **Google Fonts** — loaded via `<link>` in `index.html`

## Architecture

Single-scroll landing page. `App.tsx` composes 7 sections in order: `Nav → Hero → Servicios → Stats → Filosofia → CTAFinal → Footer`. Each section is a standalone file in `src/sections/`. Shared primitives (`Button`, `Badge`) are in `src/components/`.

## Brand System

Strict monochromatic palette. Never add colors outside this set:
`#0D0D0D · #0A0A0A · #080808 · #1A1A1A · #2E2E2E · #525252 · #8A8A8A · #EFEFEF · #FFFFFF`

Fonts: **Syne** display/headlines · **Space Grotesk** UI · **Inter** body · **Space Mono** labels.  
Borders: `0.5px solid` only. Border radius: 3px buttons · 6px cards.

See `ACIS_branding_completo_v4.html` for full brand reference.
```

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: responsive polish, update CLAUDE.md — landing page complete"
```

- [ ] **Step 6: Final build verification**

```bash
npm run build
```

Expected: build completes with no TypeScript errors. `dist/` folder is generated.
