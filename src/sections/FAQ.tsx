import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { AnimateInView } from '@/components/AnimateInView'

const faqs = [
  { q: '¿Con qué tipo de empresas trabaja ACIS?', a: 'Con medianas y grandes empresas privadas del Perú (construcción, manufactura, logística, seguridad, minería) y con entidades del Estado en procesos de contratación pública. El único requisito real es que quieran digitalizar en serio, no maquillar.' },
  { q: '¿Cuánto demora una implementación típica?', a: 'Entre 6 y 10 semanas desde la firma hasta el primer entregable en producción, según el alcance. Trabajamos en ciclos de 2 semanas con entregables concretos, para que veas progreso desde el inicio y no al final.' },
  { q: '¿Pueden participar en licitaciones del Estado?', a: 'Sí. ACIS está constituida como S.A.C. y habilitada para contratar con el Estado peruano. Nos presentamos a procesos de digitalización, desarrollo de software, auditorías TI y automatización.' },
  { q: '¿Qué es Trakia y cuándo estará disponible?', a: 'Trakia es nuestro SaaS propio para gestión de trabajadores de campo: check-in GPS sin señal, reportes de incidentes con IA, panel supervisor en tiempo real y exportación a PLAME. Está en desarrollo; déjanos tu correo y te avisamos apenas abramos el acceso.' },
  { q: '¿Ofrecen soporte después de entregar?', a: 'Siempre. Cada proyecto incluye un período de soporte post-implementación, y ofrecemos planes de mantenimiento con SLA definido para quienes necesitan acompañamiento continuo. No desaparecemos al facturar.' },
  { q: '¿Cómo empezamos?', a: 'Con una llamada de diagnóstico de 30 minutos, sin costo ni compromiso. Usa el formulario de contacto y en 48 horas te devolvemos un diagnóstico escrito y una propuesta concreta.' },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="px-6 py-28 border-t border-[#E1DFD7]">
      <div className="max-w-3xl mx-auto flex flex-col gap-12">
        <AnimateInView className="flex items-end justify-between gap-6 flex-wrap">
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4.6vw, 60px)' }}>Respuestas directas<span className="accent">.</span></h2>
          <span className="mono text-[11px] text-[#8C897E] pb-2">FAQ</span>
        </AnimateInView>

        <AnimateInView delay={0.1}>
          <div className="border-t border-[#D3D0C6]">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="faq-item border-b border-[#E1DFD7]">
                <button
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="flex items-center gap-4">
                    <span className="mono text-[11px]" style={{ color: open === i ? '#D6291E' : '#B0ADA2' }}>{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[16px] text-[#14130F] leading-snug" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{q}</span>
                  </span>
                  <span className="flex-shrink-0 text-[#14130F]">
                    {open === i ? <Minus size={17} strokeWidth={1.75} /> : <Plus size={17} strokeWidth={1.75} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="pb-6 pl-[43px] pr-8 text-[#55534B] leading-relaxed text-[14px]" style={{ fontFamily: 'Inter, sans-serif' }}>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimateInView>

        <AnimateInView delay={0.15}>
          <p className="text-[#8C897E] text-[14px]" style={{ fontFamily: 'Inter, sans-serif' }}>
            ¿Tu pregunta no está aquí?{' '}
            <a href="#contacto" className="text-[#14130F] border-b border-[#14130F] pb-0.5 hover:text-[#D6291E] hover:border-[#D6291E] transition-colors">Escríbenos directamente.</a>
          </p>
        </AnimateInView>
      </div>
    </section>
  )
}
