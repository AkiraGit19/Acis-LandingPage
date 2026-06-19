import { motion } from 'framer-motion'
import { Button } from '@/components/Button'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' as const } },
}

export function Hero() {
  return (
    <section
      className="relative flex items-center justify-center min-h-dvh px-6 md:px-10 pt-20 overflow-hidden"
      style={{
        background: '#0D0D0D',
        backgroundImage: `
          radial-gradient(ellipse 70% 50% at 50% -10%, rgba(255,255,255,0.045) 0%, transparent 100%),
          linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)
        `,
        backgroundSize: 'auto, 54px 54px, 54px 54px',
      }}
    >
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0D0D0D)' }}
      />

      <motion.div
        className="max-w-5xl w-full flex flex-col gap-10 relative z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.span
          variants={item}
          className="text-white/25 text-[10px] uppercase tracking-[0.24em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · Lima, Perú · Empresa de Software
        </motion.span>

        <div className="flex flex-col gap-6">
          <motion.h1
            variants={item}
            className="text-white leading-[0.92]"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(52px, 9vw, 108px)',
              letterSpacing: '-0.01em',
            }}
          >
            El software que<br />
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>tu operación</span><br />
            necesita.
          </motion.h1>

          <motion.p
            variants={item}
            className="text-white/45 leading-relaxed max-w-lg"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '15px' }}
          >
            Desarrollamos productos SaaS y proveemos servicios de software
            para medianas y grandes empresas, y organismos del Estado peruano.
            Digitalización, automatización, cloud e integración — todo bajo un mismo techo.
          </motion.p>
        </div>

        <motion.div variants={item} className="flex items-center gap-6 flex-wrap">
          <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
            Agendar reunión
          </Button>
          <Button variant="ghost" size="lg" href="#servicios">
            Nuestros servicios →
          </Button>
        </motion.div>

        <motion.div
          variants={item}
          className="flex items-center gap-6 pt-4 flex-wrap"
          style={{ borderTop: '0.5px solid rgba(255,255,255,0.06)' }}
        >
          {['Productos SaaS', 'Digitalización', 'Automatización', 'Cloud & Integración', 'Auditorías TI'].map((tag) => (
            <span
              key={tag}
              className="text-white/20 text-[9px] uppercase tracking-[0.16em]"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
