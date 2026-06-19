import { motion } from 'framer-motion'
import { Button } from '@/components/Button'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
}

const stats = [
  { value: 'S/100K',  label: 'multa SUNAFIL\npor falta de trazabilidad' },
  { value: '1M+',     label: 'trabajadores de campo\nsin sistema digital' },
  { value: '8 sem',   label: 'implementación\npromedio con ACIS' },
  { value: '100%',    label: 'soluciones\ndesarrolladas a medida' },
]

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-dvh px-6 md:px-10 pt-20 overflow-hidden text-center">
      {/* iridescent blob — top center */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '900px',
          height: '900px',
          top: '-15%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'conic-gradient(from 180deg at 50% 50%, rgba(124,95,255,0.22), rgba(0,200,180,0.16), rgba(255,160,60,0.1), rgba(220,80,200,0.14), rgba(124,95,255,0.22))',
          filter: 'blur(90px)',
          borderRadius: '40% 60% 55% 45% / 45% 40% 60% 55%',
          animation: 'pulse-orb 9s ease-in-out infinite',
        }}
      />

      {/* subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px',
        }}
      />

      {/* bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0D0D0D)' }}
      />

      <motion.div
        className="max-w-4xl w-full flex flex-col items-center gap-8 relative z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* eyebrow */}
        <motion.div variants={item} className="flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ border: '0.5px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(124,95,255,0.8)' }} />
          <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]" style={{ fontFamily: 'Space Mono, monospace' }}>
            ACIS SAC · Lima, Perú
          </span>
        </motion.div>

        {/* headline */}
        <motion.h1
          variants={item}
          className="text-white leading-[0.9] text-center"
          style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(52px, 9vw, 112px)', letterSpacing: '-0.025em' }}
        >
          El software que<br />
          <span
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(124,95,255,0.9) 45%, rgba(0,200,180,0.85) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            tu organización
          </span>
          <br />necesita.
        </motion.h1>

        {/* sub */}
        <motion.p
          variants={item}
          className="text-white/40 leading-relaxed max-w-xl"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '16px', letterSpacing: '0.01em' }}
        >
          Productos SaaS y servicios de software para medianas y grandes empresas,
          y organismos del Estado peruano. Digitalización, automatización,
          cloud e integración.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex items-center gap-4 flex-wrap justify-center">
          <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
            Agendar reunión
          </Button>
          <Button variant="secondary" size="lg" href="#servicios">
            Ver servicios
          </Button>
        </motion.div>

        {/* stats bar */}
        <motion.div
          variants={item}
          className="w-full grid grid-cols-2 md:grid-cols-4 pt-8 mt-2"
          style={{ borderTop: '0.5px solid rgba(255,255,255,0.06)' }}
        >
          {stats.map(({ value, label }) => (
            <div
              key={value}
              className="flex flex-col gap-1.5 py-4 px-4 text-center"
              style={{ borderRight: '0.5px solid rgba(255,255,255,0.04)' }}
            >
              <span
                className="text-white"
                style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(22px, 3vw, 30px)' }}
              >
                {value}
              </span>
              <span
                className="text-white/25 leading-snug whitespace-pre-line"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '10px' }}
              >
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
