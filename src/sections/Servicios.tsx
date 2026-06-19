import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

const services = [
  {
    n: '01',
    title: 'Digitalización',
    desc: 'Convertimos procesos manuales en flujos digitales auditables. Del papel al sistema, en semanas.',
  },
  {
    n: '02',
    title: 'Automatización',
    desc: 'Eliminamos tareas repetitivas con agentes y flujos inteligentes. Tu equipo trabaja en lo que importa.',
  },
  {
    n: '03',
    title: 'Cloud e Integración',
    desc: 'Arquitectura en AWS, GCP o Azure conectada con tus sistemas. Escalable desde el día uno.',
  },
  {
    n: '04',
    title: 'Auditorías TI',
    desc: 'Diagnóstico técnico de tu infraestructura, procesos y seguridad. Detectamos lo que falla antes de que falle.',
  },
]

export function Servicios() {
  return (
    <section
      id="servicios"
      className="px-6 md:px-10 py-28"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-14">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <AnimateInView>
            <span
              className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              Servicios
            </span>
            <h2
              className="text-white mt-4"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 44px)',
              }}
            >
              Lo que construimos<br />para tu organización.
            </h2>
          </AnimateInView>

          <AnimateInView delay={0.1}>
            <p
              className="text-white/35 max-w-xs leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '13px' }}
            >
              Trabajamos con empresas privadas y entidades del Estado peruano.
              Cada proyecto comienza con un diagnóstico honesto.
            </p>
          </AnimateInView>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {services.map(({ n, title, desc }, i) => (
            <AnimateInView key={n} delay={i * 0.08}>
              <motion.div
                className="group flex flex-col gap-4 p-7 rounded-[6px] h-full cursor-default"
                style={{ background: '#0F0F0F', border: '0.5px solid #1E1E1E' }}
                whileHover={{
                  borderColor: 'rgba(255,255,255,0.1)',
                  backgroundColor: '#131313',
                  transition: { duration: 0.2 },
                }}
              >
                <span
                  className="text-white/18 text-[6.5px] uppercase tracking-[0.14em]"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  {n}
                </span>
                <h3
                  className="text-white text-[16px] leading-snug"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
                >
                  {title}
                </h3>
                <p
                  className="text-white/30 text-[12px] leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                >
                  {desc}
                </p>
              </motion.div>
            </AnimateInView>
          ))}
        </div>

      </div>
    </section>
  )
}
