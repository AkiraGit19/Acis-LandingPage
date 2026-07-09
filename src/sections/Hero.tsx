import { motion } from 'framer-motion'
import { Button } from '@/components/Button'

const ease = [0.16, 1, 0.3, 1] as const

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
const up = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
}
const right = {
  hidden: { opacity: 0, x: 24 },
  show:   { opacity: 1, x: 0, transition: { duration: 1.1, ease } },
}

export function Hero() {
  return (
    <section
      className="relative grid lg:grid-cols-[58fr_42fr] min-h-[100dvh] overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* ── LEFT — content ───────────────────────────────── */}
      <motion.div
        className="relative flex flex-col justify-center px-8 md:px-14 lg:px-16 pt-28 pb-14 lg:pb-20 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* eyebrow */}
        <motion.p
          variants={up}
          className="mb-10 text-white/25 text-[9px] uppercase tracking-[0.28em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS · Software para el Perú
        </motion.p>

        {/* headline */}
        <motion.h1
          variants={up}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(48px, 5.8vw, 80px)',
            lineHeight: '0.9',
            letterSpacing: '-0.035em',
            color: '#ffffff',
          }}
        >
          Digitaliza<br />
          y automatiza<br />
          <span style={{ color: 'rgba(255,255,255,0.42)' }}>tu empresa.</span>
        </motion.h1>

        {/* divider */}
        <motion.div
          variants={up}
          className="my-8"
          style={{ width: '32px', height: '0.5px', background: '#2E2E2E' }}
        />

        {/* subtext */}
        <motion.p
          variants={up}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '14px',
            lineHeight: '1.7',
            color: 'rgba(255,255,255,0.3)',
            maxWidth: '380px',
          }}
        >
          Software a medida y SaaS propio para medianas y
          grandes empresas peruanas y el Estado.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={up} className="flex items-center gap-3 flex-wrap mt-10">
          <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
            Agendar reunión
          </Button>
          <Button variant="secondary" size="lg" href="#servicios">
            Ver servicios
          </Button>
        </motion.div>

        {/* bottom meta */}
        <motion.p
          variants={up}
          className="mt-auto pt-16 text-white/15 text-[8px] uppercase tracking-[0.2em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Lima, Perú · hola@acis.pe
        </motion.p>
      </motion.div>

      {/* ── RIGHT — atmospheric image ─────────────────────── */}
      <motion.div
        className="relative hidden lg:block"
        variants={right}
        initial="hidden"
        animate="show"
      >
        <img
          src="https://picsum.photos/seed/acis-lima-empresa/800/1080"
          alt="Empresa peruana digitalizada"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'grayscale(100%) brightness(0.28) contrast(1.3)',
          }}
        />
        {/* left edge blend */}
        <div
          className="absolute inset-y-0 left-0 w-48 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #050505, transparent)' }}
        />
        {/* subtle top fade */}
        <div
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, #050505, transparent)' }}
        />
        {/* bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #050505, transparent)' }}
        />
      </motion.div>
    </section>
  )
}
