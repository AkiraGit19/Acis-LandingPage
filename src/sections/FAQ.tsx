import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: '¿Con qué tipo de empresas trabaja ACIS?',
    a: 'Trabajamos con medianas y grandes empresas del sector privado peruano — construcción, manufactura, logística, seguridad privada, entre otros — y también con entidades del Estado peruano en procesos de licitación pública. El requisito principal es que la organización esté dispuesta a digitalizar con seriedad.',
  },
  {
    q: '¿Cuánto demora una implementación típica con ACIS?',
    a: 'Depende del alcance, pero nuestro tiempo promedio es de 6 a 10 semanas desde la firma del contrato hasta el primer entregable en producción. Trabajamos en ciclos de 2 semanas con entregables concretos, para que puedas ver progreso real desde el principio.',
  },
  {
    q: '¿Trabajan con el Estado peruano? ¿Pueden participar en licitaciones?',
    a: 'Sí. ACIS está constituida como S.A.C. habilitada para participar en procesos de contratación pública con el Estado peruano (OSCE). Podemos presentarnos a licitaciones de digitalización, desarrollo de software, auditorías TI y servicios de automatización.',
  },
  {
    q: '¿Qué es Trakia y cómo puedo acceder?',
    a: 'Trakia es nuestro SaaS propio para la gestión de trabajadores de campo — asistencia GPS, reporte de incidentes con IA, panel supervisor en tiempo real y exportación automática a PLAME. Está disponible en Android y web. El costo es desde S/12 por trabajador activo al mes. Para acceder, escríbenos a hola@acis.pe y te configuramos una demo gratuita.',
  },
  {
    q: '¿Ofrecen soporte técnico después de la implementación?',
    a: 'Sí. Todos nuestros proyectos incluyen un período de soporte post-implementación. Para clientes con necesidades continuas, ofrecemos planes de mantenimiento y soporte técnico mensual con SLA definido.',
  },
  {
    q: '¿Cómo empezamos a trabajar juntos?',
    a: 'El primer paso es una llamada de diagnóstico de 30 minutos — sin costo y sin compromiso. Escríbenos a hola@acis.pe o usa el botón de agendar reunión. En 48 horas te presentamos un diagnóstico escrito de tu situación y una propuesta de cómo podemos ayudarte.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section
      className="px-6 md:px-10 py-28"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0A0A0A' }}
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-14">

        <AnimateInView className="text-center flex flex-col gap-3 items-center">
          <span className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]" style={{ fontFamily: 'Space Mono, monospace' }}>
            Preguntas frecuentes
          </span>
          <h2 className="text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(26px, 3.5vw, 44px)', letterSpacing: '-0.01em' }}>
            Respuestas directas.
          </h2>
        </AnimateInView>

        <AnimateInView delay={0.1}>
          <div className="flex flex-col" style={{ border: '0.5px solid #1A1A1A', borderRadius: '8px', overflow: 'hidden' }}>
            {faqs.map(({ q, a }, i) => (
              <div
                key={i}
                className="faq-item"
                style={{ borderBottom: i < faqs.length - 1 ? '0.5px solid #1A1A1A' : 'none' }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  style={{ background: open === i ? '#111111' : 'transparent', transition: 'background 0.2s ease' }}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span
                    className="text-white/75 text-[14px] leading-snug"
                    style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
                  >
                    {q}
                  </span>
                  <span className="flex-shrink-0" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    {open === i
                      ? <Minus size={16} strokeWidth={1.5} />
                      : <Plus size={16} strokeWidth={1.5} />
                    }
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden', background: '#111111' }}
                    >
                      <p
                        className="px-6 pb-6 text-white/38 leading-relaxed"
                        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '13.5px' }}
                      >
                        {a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimateInView>

        <AnimateInView delay={0.15} className="text-center">
          <p className="text-white/25 text-[12px]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
            ¿Tienes una pregunta que no está aquí?{' '}
            <a href="mailto:hola@acis.pe" className="text-white/50 underline underline-offset-4 hover:text-white/70 transition-colors">
              Escríbenos directamente.
            </a>
          </p>
        </AnimateInView>

      </div>
    </section>
  )
}
