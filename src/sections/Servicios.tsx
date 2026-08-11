import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'
import { Cpu, Zap, Cloud, ShieldCheck, Code2, LifeBuoy } from 'lucide-react'

const services = [
  { icon: Cpu, title: 'Digitalización de procesos', desc: 'Sacamos tu operación del papel, el Excel y el WhatsApp. Cada paso queda registrado, auditable y conectado.', rows: ['Ficha de campo → registro digital', 'Aprobaciones con trazabilidad', 'Reportes que antes tomaban días'] },
  { icon: Zap, title: 'Automatización con IA', desc: 'Agentes e integraciones que ejecutan lo repetitivo. Tu equipo deja de copiar-pegar y vuelve a lo que importa.', rows: ['Voz → informe estructurado', 'Conciliaciones automáticas', 'Alertas antes de que algo falle'] },
  { icon: Cloud, title: 'Cloud e integración', desc: 'Infraestructura en AWS, GCP o Azure conectada con tus sistemas actuales. Escala desde el primer día.', rows: ['ERP · SUNAT · bancos', 'APIs propias documentadas', 'Costos cloud bajo control'] },
  { icon: ShieldCheck, title: 'Auditorías TI y seguridad', desc: 'Diagnóstico técnico de infraestructura, procesos y riesgos. Encontramos lo que falla antes de que cueste caro.', rows: ['Pentesting y hardening', 'Continuidad y respaldos', 'Cumplimiento y buenas prácticas'] },
  { icon: Code2, title: 'Desarrollo a medida', desc: 'Web, móvil y APIs construidas para tu caso, no una plantilla adaptada a la fuerza. Del prototipo a producción.', rows: ['React · TypeScript · Node', 'Android nativo', 'Diseño de producto incluido'] },
  { icon: LifeBuoy, title: 'Soporte con SLA', desc: 'No desaparecemos al entregar. Acompañamiento continuo con tiempos de respuesta comprometidos por contrato.', rows: ['Monitoreo 24/7', 'Mantenimiento evolutivo', 'Un equipo que responde'] },
]

export function Servicios() {
  const [active, setActive] = useState(0)
  const current = services[active]

  return (
    <section id="servicios" className="px-6 py-28 border-t border-[#E1DFD7]">
      <div className="max-w-6xl mx-auto">
        <AnimateInView className="mb-14 flex items-end justify-between gap-6 flex-wrap">
          <h2 className="display max-w-2xl" style={{ fontSize: 'clamp(32px, 4.6vw, 60px)' }}>
            Un solo equipo<br />para todo tu stack<span className="accent">.</span>
          </h2>
          <span className="mono text-[11px] text-[#8C897E] pb-2">06 capacidades / un contrato</span>
        </AnimateInView>

        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-8 lg:gap-14 items-start">
          {/* left - selectable list */}
          <div className="flex flex-col border-t border-[#E1DFD7]">
            {services.map((s, i) => {
              const isActive = i === active
              return (
                <button key={s.title} onClick={() => setActive(i)} className="text-left border-b border-[#E1DFD7] py-5 group">
                  <div className="flex items-center gap-4">
                    <span className="mono text-[11px]" style={{ color: isActive ? '#D6291E' : '#B0ADA2' }}>{String(i + 1).padStart(2, '0')}</span>
                    <s.icon size={16} strokeWidth={1.75} style={{ color: isActive ? '#14130F' : '#B0ADA2', transition: 'color .3s' }} />
                    <span className="text-[17px] transition-colors duration-300" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500, color: isActive ? '#14130F' : '#77746A' }}>
                      {s.title}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden text-[#55534B] text-[14px] leading-relaxed pl-[52px] pr-4"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <span className="block pt-3">{s.desc}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              )
            })}
          </div>

          {/* right - live panel */}
          <div className="lg:sticky lg:top-28">
            <div className="rounded-[3px] bg-white border border-[#E1DFD7] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#EAE8E2]">
                <span className="mono text-[10px] text-[#B0ADA2]">acis://servicios/{String(active + 1).padStart(2, '0')}</span>
                <div className="flex gap-2">
                  {['#E1DFD7', '#E1DFD7', '#D6291E'].map((c, i) => <div key={i} className="w-2 h-2 rounded-full" style={{ background: c }} />)}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="p-6 flex flex-col gap-4 min-h-[290px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[2px] flex items-center justify-center bg-[#F5F4F0] border border-[#E1DFD7]">
                      <current.icon size={17} strokeWidth={1.75} className="text-[#14130F]" />
                    </div>
                    <span className="text-[17px] text-[#14130F]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>{current.title}</span>
                  </div>

                  <div className="flex flex-col gap-2 mt-1">
                    {current.rows.map((r, i) => (
                      <motion.div
                        key={r}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 + i * 0.07, duration: 0.35 }}
                        className="flex items-center gap-3 px-4 py-3 rounded-[2px] bg-[#F5F4F0] border border-[#EAE8E2]"
                      >
                        <span className="mono text-[10px] text-[#D6291E]">{String(i + 1).padStart(2, '0')}</span>
                        <span className="text-[14px] text-[#3A3934]" style={{ fontFamily: 'Inter, sans-serif' }}>{r}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#EAE8E2]">
                    <span className="mono text-[10px] text-[#B0ADA2]">en producción · sin plantillas</span>
                    <span className="mono text-[10px] text-[#14130F]">● listo</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
