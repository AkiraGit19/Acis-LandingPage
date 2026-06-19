import { AnimateInView } from '@/components/AnimateInView'

const steps = [
  {
    n: '01',
    title: 'Diagnóstico',
    desc: 'Analizamos tu operación, sistemas actuales y puntos de fricción en una llamada de 30 minutos. Sin costo, sin compromiso.',
    detail: '48 horas para presentar un diagnóstico escrito.',
  },
  {
    n: '02',
    title: 'Propuesta técnica',
    desc: 'Diseñamos la solución con entregables claros, tecnología definida y precio fijo. Sin sorpresas en el camino.',
    detail: 'Documento de alcance firmado antes de iniciar.',
  },
  {
    n: '03',
    title: 'Ejecución',
    desc: 'Implementamos en semanas, con comunicación directa y acceso al equipo técnico en todo momento.',
    detail: 'Ciclos de entrega cada 2 semanas.',
  },
]

export function HowItWorks() {
  return (
    <section
      className="px-6 md:px-10 py-28 relative overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#080808' }}
    >
      {/* subtle gradient */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(124,95,255,0.05) 0%, transparent 100%)',
      }} />

      <div className="max-w-5xl mx-auto flex flex-col gap-16 relative z-10">
        <AnimateInView>
          <div className="text-center flex flex-col gap-3 items-center">
            <span className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]" style={{ fontFamily: 'Space Mono, monospace' }}>
              Proceso
            </span>
            <h2 className="text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.01em' }}>
              En marcha en semanas,<br />no en meses.
            </h2>
          </div>
        </AnimateInView>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 relative">
          {/* connecting line on desktop */}
          <div
            className="hidden md:block absolute top-8 left-[17%] right-[17%] pointer-events-none"
            style={{ height: '0.5px', background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), rgba(124,95,255,0.2), rgba(255,255,255,0.06), transparent)' }}
          />

          {steps.map(({ n, title, desc, detail }, i) => (
            <AnimateInView key={n} delay={i * 0.12}>
              <div className="flex flex-col gap-5 p-8 rounded-[8px] relative" style={{ background: '#0C0C0C', border: '0.5px solid #1C1C1C' }}>
                {/* step number */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(124,95,255,0.08)',
                    border: '0.5px solid rgba(124,95,255,0.2)',
                  }}
                >
                  <span
                    className="text-[11px]"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      color: 'rgba(124,95,255,0.8)',
                    }}
                  >
                    {n}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-[17px]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>
                    {title}
                  </h3>
                  <p className="text-white/30 text-[12.5px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    {desc}
                  </p>
                </div>

                <div className="mt-auto pt-4" style={{ borderTop: '0.5px solid #1A1A1A' }}>
                  <span className="text-[9px] uppercase tracking-wider" style={{ fontFamily: 'Space Mono, monospace', color: 'rgba(124,95,255,0.5)' }}>
                    {detail}
                  </span>
                </div>
              </div>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
