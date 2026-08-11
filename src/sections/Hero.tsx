import { motion } from 'framer-motion'
import { Button } from '@/components/Button'

const ease = [0.16, 1, 0.3, 1] as const
const up = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.06 + i * 0.08 } }),
}

const specs = [
  ['01', 'Para el sector privado y el Estado peruano'],
  ['02', 'Del diagnóstico a producción en 6 a 10 semanas'],
  ['03', 'Sin plantillas importadas, código a medida'],
]

export function Hero() {
  return (
    <section id="top" className="relative min-h-[92dvh] flex items-center overflow-hidden px-6 pt-28 pb-16">
      <div className="max-w-6xl mx-auto w-full">
        {/* top index line */}
        <motion.div custom={0} variants={up} initial="hidden" animate="show" className="flex items-center gap-3 mb-10">
          <span className="w-2 h-2 bg-[#D6291E]" />
          <span className="mono text-[11px] text-[#8C897E]">ACIS · Software Factory · Lima, Perú</span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16 items-end">
          {/* left - thesis */}
          <div>
            <motion.h1 custom={1} variants={up} initial="hidden" animate="show" className="display" style={{ fontSize: 'clamp(42px, 6.2vw, 84px)', lineHeight: 1.0 }}>
              Todo el software<br />que tu empresa<br />necesita<span className="accent">.</span>
            </motion.h1>

            <motion.p custom={2} variants={up} initial="hidden" animate="show" className="mono text-[13px] text-[#55534B] mt-6 tracking-wide">
              Desarrollo · Web · Cloud · Automatización · Auditoría
            </motion.p>

            <motion.div custom={3} variants={up} initial="hidden" animate="show" className="mt-9 flex items-center gap-3 flex-wrap">
              <Button variant="primary" size="lg" href="#contacto">Agendar reunión</Button>
              <Button variant="secondary" size="lg" href="#servicios">Ver qué hacemos</Button>
            </motion.div>
          </div>

          {/* right - spec sheet */}
          <motion.div custom={3} variants={up} initial="hidden" animate="show" className="lg:pb-3">
            <p className="text-[15px] text-[#55534B] leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Construimos el software que tu operación necesita y lo ponemos en
              producción. No revendemos licencias ni adaptamos plantillas a la fuerza.
            </p>
            <div className="border-t border-[#D3D0C6]">
              {specs.map(([n, text]) => (
                <div key={n} className="flex gap-4 py-3.5 border-b border-[#E1DFD7]">
                  <span className="mono text-[11px] text-[#D6291E] pt-0.5">{n}</span>
                  <span className="text-[13.5px] text-[#3A3934]" style={{ fontFamily: 'Inter, sans-serif' }}>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
