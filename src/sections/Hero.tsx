import { motion } from 'framer-motion'
import { Button } from '@/components/Button'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
}

export function Hero() {
  return (
    <section
      className="relative flex items-center justify-center min-h-dvh px-6 md:px-10 pt-20 overflow-hidden"
      style={{ background: '#0D0D0D' }}
    >
      {/* grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px',
        }}
      />

      {/* animated glow orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '680px',
          height: '680px',
          top: '20%',
          left: '50%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.012) 45%, transparent 70%)',
          animation: 'pulse-orb 6s ease-in-out infinite',
          filter: 'blur(2px)',
        }}
      />

      {/* secondary smaller orb, offset */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '320px',
          height: '320px',
          top: '55%',
          left: '70%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
          animation: 'pulse-orb 8s ease-in-out infinite reverse',
        }}
      />

      {/* bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0D0D0D)' }}
      />

      <motion.div
        className="max-w-5xl w-full flex flex-col gap-10 relative z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="flex items-center gap-3">
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.35)' }} />
          <span
            className="text-white/30 text-[10px] uppercase tracking-[0.24em]"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            ACIS SAC · Lima, Perú · Empresa de Software
          </span>
        </motion.div>

        <div className="flex flex-col gap-5">
          <motion.h1
            variants={item}
            className="text-white leading-[0.9]"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(52px, 9.5vw, 116px)',
              letterSpacing: '-0.02em',
            }}
          >
            El software que<br />
            <span style={{ color: 'rgba(255,255,255,0.22)' }}>tu operación</span><br />
            necesita.
          </motion.h1>

          <motion.p
            variants={item}
            className="text-white/40 leading-relaxed max-w-lg"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '15px', letterSpacing: '0.01em' }}
          >
            Desarrollamos productos SaaS y servicios de software para medianas
            y grandes empresas, y organismos del Estado peruano.
          </motion.p>
        </div>

        <motion.div variants={item} className="flex items-center gap-5 flex-wrap">
          <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
            Agendar reunión
          </Button>
          <Button variant="secondary" size="lg" href="#servicios">
            Ver servicios
          </Button>
        </motion.div>

        {/* tag strip */}
        <motion.div
          variants={item}
          className="flex items-center gap-5 pt-5 flex-wrap"
          style={{ borderTop: '0.5px solid rgba(255,255,255,0.05)' }}
        >
          {['Digitalización', 'Automatización', 'Cloud & Integración', 'Auditorías TI', 'SaaS Propio'].map((tag) => (
            <span
              key={tag}
              className="text-white/18 text-[9px] uppercase tracking-[0.18em]"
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
