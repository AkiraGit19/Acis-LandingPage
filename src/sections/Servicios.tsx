import { AnimateInView } from '@/components/AnimateInView'
import { Cpu, Cloud, BarChart3, Shield } from 'lucide-react'

const services = [
  {
    icon: Cpu,
    n: '01',
    title: 'Digitalización',
    desc: 'Convertimos procesos manuales en flujos digitales auditables. Del papel al sistema, en semanas — no meses.',
    accent: 'rgba(124,95,255,0.15)',
    iconColor: 'rgba(124,95,255,0.8)',
  },
  {
    icon: Cpu,
    n: '02',
    title: 'Automatización',
    desc: 'Agentes e integraciones que eliminan tareas repetitivas. Tu equipo trabaja en lo que realmente importa.',
    accent: 'rgba(0,200,180,0.12)',
    iconColor: 'rgba(0,200,180,0.75)',
  },
  {
    icon: Cloud,
    n: '03',
    title: 'Cloud & Integración',
    desc: 'Infraestructura en AWS, GCP o Azure conectada con tus sistemas actuales. Escalable desde el día uno.',
    accent: 'rgba(255,160,60,0.1)',
    iconColor: 'rgba(255,160,60,0.75)',
  },
  {
    icon: Shield,
    n: '04',
    title: 'Auditorías TI',
    desc: 'Diagnóstico técnico de infraestructura, procesos y seguridad. Detectamos lo que falla antes de que falle.',
    accent: 'rgba(220,80,200,0.1)',
    iconColor: 'rgba(220,80,200,0.7)',
  },
  {
    icon: BarChart3,
    n: '05',
    title: 'Desarrollo de Software',
    desc: 'Aplicaciones web, móviles y APIs a medida. Desde el prototipo hasta el producto en producción.',
    accent: 'rgba(124,95,255,0.1)',
    iconColor: 'rgba(124,95,255,0.65)',
  },
  {
    icon: Cpu,
    n: '06',
    title: 'Soporte & Mantenimiento',
    desc: 'Acompañamiento técnico continuo. Tus sistemas no duermen, nosotros tampoco.',
    accent: 'rgba(0,200,180,0.08)',
    iconColor: 'rgba(0,200,180,0.6)',
  },
]

export function Servicios() {
  return (
    <section
      id="servicios"
      className="px-6 md:px-10 py-28"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-16">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <AnimateInView>
            <span className="text-white/20 text-[7.5px] uppercase tracking-[0.22em] block mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
              Servicios
            </span>
            <h2 className="text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.01em' }}>
              Todo lo que necesita<br />tu organización.
            </h2>
          </AnimateInView>
          <AnimateInView delay={0.1}>
            <p className="text-white/30 max-w-xs leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '13px' }}>
              Trabajamos con empresas privadas y entidades del Estado peruano.
              Cada proyecto comienza con un diagnóstico honesto, sin costo.
            </p>
          </AnimateInView>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {services.map(({ icon: Icon, n, title, desc, accent, iconColor }, i) => (
            <AnimateInView key={n} delay={i * 0.07} className="h-full">
              <div className="service-card flex flex-col gap-5 p-7 rounded-[8px] h-full relative overflow-hidden">
                {/* accent glow */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${iconColor}, transparent)`, opacity: 0.4 }} />

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[6px] flex items-center justify-center" style={{ background: accent }}>
                    <Icon size={15} style={{ color: iconColor }} strokeWidth={1.5} />
                  </div>
                  <span className="text-white/18 text-[7px] uppercase tracking-widest" style={{ fontFamily: 'Space Mono, monospace' }}>{n}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-[15px] leading-snug" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{title}</h3>
                  <p className="text-white/28 text-[12px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>{desc}</p>
                </div>
              </div>
            </AnimateInView>
          ))}
        </div>

      </div>
    </section>
  )
}
