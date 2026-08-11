import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

const steps = [
  { n: '01', title: 'Diagnóstico', desc: 'Llamada de 30 min. Entendemos tu operación, sistemas y cuellos de botella. Sin costo.', tag: 'día 1' },
  { n: '02', title: 'Propuesta', desc: 'Alcance, tecnología y precio fijo por escrito. Firmamos antes de escribir una línea de código.', tag: 'día 3' },
  { n: '03', title: 'Ejecución', desc: 'Entregas cada 2 semanas con acceso directo al equipo técnico. Ves avance real, no promesas.', tag: 'sem 1 a 8'},
  { n: '04', title: 'Producción y soporte', desc: 'Sale a producción con capacitación y soporte con SLA. Seguimos contigo.', tag: 'sem 8+' },
]

const timeline = [
  { label: 'Kickoff y diagnóstico', pct: 100, state: 'ok' },
  { label: 'Diseño de solución', pct: 100, state: 'ok' },
  { label: 'Sprint 1 · core', pct: 100, state: 'ok' },
  { label: 'Sprint 2 · integraciones', pct: 64, state: 'run' },
  { label: 'QA y capacitación', pct: 0, state: 'wait' },
]

export function HowItWorks() {
  return (
    <section id="proceso" className="px-6 py-28 border-t border-[#E1DFD7]">
      <div className="max-w-6xl mx-auto">
        <AnimateInView className="mb-14 flex items-end justify-between gap-6 flex-wrap">
          <h2 className="display max-w-2xl" style={{ fontSize: 'clamp(32px, 4.6vw, 60px)' }}>
            En marcha en semanas,<br />no en trimestres<span className="accent">.</span>
          </h2>
          <span className="mono text-[11px] text-[#8C897E] pb-2">Cómo trabajamos</span>
        </AnimateInView>

        <div className="grid grid-cols-1 md:grid-cols-4 border-t border-l border-[#E1DFD7] mb-4">
          {steps.map(({ n, title, desc, tag }) => (
            <AnimateInView key={n} className="h-full">
              <div className="lift h-full flex flex-col gap-3 p-6 border-r border-b border-[#E1DFD7] bg-white">
                <div className="flex items-center justify-between">
                  <span className="mono text-[13px] text-[#D6291E]">{n}</span>
                  <span className="mono text-[10px] text-[#B0ADA2]">{tag}</span>
                </div>
                <h3 className="text-[18px] text-[#14130F]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</h3>
                <p className="text-[#55534B] text-[14px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{desc}</p>
              </div>
            </AnimateInView>
          ))}
        </div>

        <AnimateInView delay={0.1}>
          <div className="rounded-[3px] bg-white border border-[#E1DFD7] p-6 md:p-8">
            <div className="flex items-center justify-between mb-7">
              <span className="text-[16px] text-[#14130F]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Proyecto · Constructora Horizonte</span>
              <span className="mono text-[11px] text-[#B0ADA2]">semana 5 / 8</span>
            </div>
            <div className="flex flex-col gap-4">
              {timeline.map((t, i) => (
                <div key={t.label} className="flex items-center gap-4">
                  <span className="text-[13.5px] text-[#55534B] w-52 shrink-0" style={{ fontFamily: 'Inter, sans-serif' }}>{t.label}</span>
                  <div className="flex-1 h-1 bg-[#EAE8E2] overflow-hidden">
                    <motion.div
                      className="h-full"
                      style={{ background: t.state === 'run' ? '#D6291E' : '#14130F' }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${t.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <span className="mono text-[10px] w-16 text-right" style={{ color: t.state === 'ok' ? '#8C897E' : t.state === 'run' ? '#D6291E' : '#B0ADA2' }}>
                    {t.state === 'ok' ? 'listo' : t.state === 'run' ? 'en curso' : 'pendiente'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}
