import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'
import { Button } from '@/components/Button'

const features = [
  {
    label: 'Check-in GPS sin internet',
    desc: 'El trabajador ficha desde su Android. Sin señal, sincroniza al recuperarla.',
  },
  {
    label: 'Reportes de incidentes con IA',
    desc: 'Nota de voz → informe estructurado SUNAFIL-ready en menos de 60 segundos.',
  },
  {
    label: 'Panel supervisor en tiempo real',
    desc: 'Quién está en sitio, qué avanzó, qué falló — desde cualquier pantalla.',
  },
  {
    label: 'Exportación automática a PLAME',
    desc: 'Asistencia y horas extra en el formato exacto de planilla electrónica.',
  },
]

// Mini dashboard UI mockup component
function DashboardMock() {
  const workers = [
    { name: 'J. Quispe',  site: 'Obra Norte',   status: 'activo', time: '08:03' },
    { name: 'M. Flores',  site: 'Planta Ate',    status: 'activo', time: '08:11' },
    { name: 'R. Condori', site: 'Obra Norte',    status: 'activo', time: '08:09' },
    { name: 'L. Torres',  site: 'Callao',        status: 'tarde',  time: '08:47' },
    { name: 'C. Mamani',  site: 'Planta Ate',    status: 'activo', time: '07:58' },
  ]

  return (
    <motion.div
      className="rounded-[10px] overflow-hidden w-full"
      style={{ border: '0.5px solid #1E1E1E', animation: 'float-y 5s ease-in-out infinite' }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
    >
      {/* window chrome */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ background: '#0C0C0C', borderBottom: '0.5px solid #1A1A1A' }}
      >
        <div className="flex gap-2">
          {['#1C1C1C', '#222', '#1A1A1A'].map((c, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <span className="text-white/20 text-[8px] uppercase tracking-widest" style={{ fontFamily: 'Space Mono, monospace' }}>
          Trakia · Panel de operaciones
        </span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.25)', boxShadow: '0 0 4px rgba(255,255,255,0.3)' }} />
          <span className="text-white/25 text-[7px]" style={{ fontFamily: 'Space Mono, monospace' }}>live</span>
        </div>
      </div>

      {/* top stats bar */}
      <div
        className="grid grid-cols-3 divide-x"
        style={{ background: '#090909', borderBottom: '0.5px solid #1A1A1A', '--tw-divide-color': '#1A1A1A' } as React.CSSProperties}
      >
        {[
          { label: 'En campo', value: '350' },
          { label: 'Incidentes', value: '3' },
          { label: 'SUNAFIL-ready', value: '2/3' },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-0.5 px-4 py-3" style={{ borderColor: '#1A1A1A' }}>
            <span className="text-white/20 text-[7px] uppercase tracking-widest" style={{ fontFamily: 'Space Mono, monospace' }}>{label}</span>
            <span className="text-white text-[18px]" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>{value}</span>
          </div>
        ))}
      </div>

      {/* worker list */}
      <div style={{ background: '#080808' }}>
        <div className="px-4 py-2 flex gap-4" style={{ borderBottom: '0.5px solid #141414' }}>
          {['Trabajador', 'Sitio', 'Estado', 'Check-in'].map(h => (
            <span key={h} className="text-white/15 text-[7px] uppercase tracking-wider flex-1" style={{ fontFamily: 'Space Mono, monospace' }}>{h}</span>
          ))}
        </div>
        {workers.map((w, i) => (
          <div
            key={i}
            className="px-4 py-2.5 flex gap-4 items-center"
            style={{ borderBottom: i < workers.length - 1 ? '0.5px solid #111' : undefined }}
          >
            <span className="text-white/50 text-[11px] flex-1" style={{ fontFamily: 'Space Grotesk, monospace', fontWeight: 400 }}>{w.name}</span>
            <span className="text-white/25 text-[10px] flex-1" style={{ fontFamily: 'Space Mono, monospace' }}>{w.site}</span>
            <div className="flex-1 flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: w.status === 'activo' ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.15)' }}
              />
              <span className="text-white/30 text-[9px]" style={{ fontFamily: 'Space Mono, monospace' }}>{w.status}</span>
            </div>
            <span className="text-white/25 text-[10px] flex-1" style={{ fontFamily: 'Space Mono, monospace' }}>{w.time}</span>
          </div>
        ))}
      </div>

      {/* bottom bar */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{ background: '#0C0C0C', borderTop: '0.5px solid #1A1A1A' }}
      >
        <span className="text-white/15 text-[7.5px] uppercase tracking-widest" style={{ fontFamily: 'Space Mono, monospace' }}>
          3 sitios activos · Lima, Perú
        </span>
        <span className="text-white/15 text-[7.5px]" style={{ fontFamily: 'Space Mono, monospace' }}>
          Actualizado hace 12s
        </span>
      </div>
    </motion.div>
  )
}

export function Trakia() {
  return (
    <section
      id="productos"
      className="relative px-6 md:px-10 py-28 overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#070707' }}
    >
      {/* subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px',
        }}
      />

      {/* glow behind dashboard */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          top: '50%',
          right: '-100px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.025) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: copy */}
          <div className="flex flex-col gap-10">
            <AnimateInView>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]"
                    style={{ fontFamily: 'Space Mono, monospace' }}
                  >
                    Productos · SaaS
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-[2px] text-[7px] uppercase tracking-[0.1em]"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'rgba(255,255,255,0.35)',
                      border: '0.5px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    Android · Web
                  </span>
                </div>

                <h2
                  className="text-white leading-[0.92]"
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(40px, 5vw, 64px)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  TRAKIA
                </h2>

                <p
                  className="text-white/40 leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '14px' }}
                >
                  El sistema operativo para trabajadores de campo. Reemplaza el papel
                  y el WhatsApp por trazabilidad digital en tiempo real — para constructoras,
                  plantas industriales y empresas de seguridad en el Perú.
                </p>
              </div>
            </AnimateInView>

            <div className="flex flex-col gap-0">
              {features.map(({ label, desc }, i) => (
                <AnimateInView key={label} delay={i * 0.08}>
                  <div
                    className="flex gap-4 py-4"
                    style={{ borderBottom: '0.5px solid #161616' }}
                  >
                    <span className="text-white/18 text-[9px] mt-0.5 flex-shrink-0" style={{ fontFamily: 'Space Mono, monospace' }}>→</span>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/65 text-[12px]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{label}</span>
                      <span className="text-white/25 text-[11px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>{desc}</span>
                    </div>
                  </div>
                </AnimateInView>
              ))}
            </div>

            <AnimateInView delay={0.3}>
              <div className="flex items-center gap-5 flex-wrap">
                <Button variant="secondary" size="md" href="mailto:hola@acis.pe">
                  Solicitar acceso
                </Button>
                <span className="text-white/20 text-[9px] uppercase tracking-[0.1em]" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Desde S/12 por trabajador / mes
                </span>
              </div>
            </AnimateInView>
          </div>

          {/* Right: dashboard mockup */}
          <DashboardMock />

        </div>
      </div>
    </section>
  )
}
