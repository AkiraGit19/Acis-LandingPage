import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

const services = [
  {
    n: '01',
    title: 'Agentes IA',
    desc: 'Automatización inteligente de procesos. Bots que trabajan 24/7 sin intervención humana.',
  },
  {
    n: '02',
    title: 'Cloud Infra',
    desc: 'Implementación y gestión cloud. AWS, GCP y Azure con arquitectura a medida.',
  },
  {
    n: '03',
    title: 'Digitalización',
    desc: 'Optimización de procesos internos. Del papel al sistema en semanas, no meses.',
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
        <AnimateInView>
          <span
            className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            03 — Servicios
          </span>
        </AnimateInView>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {services.map(({ n, title, desc }, i) => (
            <AnimateInView key={n} delay={i * 0.1}>
              <motion.div
                className="group flex flex-col gap-4 p-7 rounded-[6px] h-full cursor-default"
                style={{ background: '#0F0F0F', border: '0.5px solid #1E1E1E' }}
                whileHover={{
                  borderColor: 'rgba(255,255,255,0.12)',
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
                  className="text-white text-[15px] leading-snug group-hover:text-white transition-colors"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
                >
                  {title}
                </h3>
                <p
                  className="text-white/30 text-[11px] leading-relaxed"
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
