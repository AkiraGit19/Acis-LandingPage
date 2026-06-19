import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'
import { Button } from '@/components/Button'

const terminal = `$ trakia status --live

  SITIO                    WORKERS    ESTADO
  ────────────────────────────────────────────
  ✓  Plaza Lima Norte      124        activo
  ✓  Callao Industrial      87        activo
  ✓  Ate Manufactura       139        activo
  ────────────────────────────────────────────
  TOTAL EN CAMPO           350

  INCIDENTES HOY             3  →  2 SUNAFIL-ready
  DOCS POR VENCER            7  →  alertas enviadas
  HORAS EXTRA (semana)      18h →  listo para PLAME

$ _`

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

export function Trakia() {
  return (
    <section
      id="productos"
      className="relative px-6 md:px-10 py-28 overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#070707' }}
    >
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

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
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
                  className="text-white leading-[0.95]"
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(40px, 5vw, 64px)',
                  }}
                >
                  TRAKIA
                </h2>

                <p
                  className="text-white/45 leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '14px' }}
                >
                  El sistema operativo para trabajadores de campo. Reemplaza el papel
                  y el WhatsApp por trazabilidad digital en tiempo real — para constructoras,
                  plantas industriales y empresas de seguridad privada en el Perú.
                </p>
              </div>
            </AnimateInView>

            <div className="flex flex-col gap-0">
              {features.map(({ label, desc }, i) => (
                <AnimateInView key={label} delay={i * 0.08}>
                  <div
                    className="flex gap-4 py-5"
                    style={{ borderBottom: '0.5px solid #161616' }}
                  >
                    <span
                      className="text-white/20 text-[9px] mt-0.5 flex-shrink-0"
                      style={{ fontFamily: 'Space Mono, monospace' }}
                    >
                      →
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <span
                        className="text-white/70 text-[12px]"
                        style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-white/28 text-[11px] leading-relaxed"
                        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                      >
                        {desc}
                      </span>
                    </div>
                  </div>
                </AnimateInView>
              ))}
            </div>

            <AnimateInView delay={0.3}>
              <div className="flex items-center gap-6 flex-wrap">
                <Button variant="secondary" size="md" href="mailto:hola@acis.pe">
                  Solicitar acceso
                </Button>
                <span
                  className="text-white/22 text-[9px] uppercase tracking-[0.1em]"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  Desde S/12 por trabajador activo / mes
                </span>
              </div>
            </AnimateInView>
          </div>

          {/* Right: ASCII terminal */}
          <AnimateInView delay={0.15} y={30}>
            <motion.div
              className="rounded-[6px] overflow-hidden"
              style={{ border: '0.5px solid #1E1E1E' }}
            >
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ background: '#0F0F0F', borderBottom: '0.5px solid #1A1A1A' }}
              >
                {['#222', '#1C1C1C', '#1A1A1A'].map((c, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
                <span
                  className="ml-2 text-white/18 text-[8px] uppercase tracking-[0.14em]"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  trakia · panel de operaciones
                </span>
              </div>

              <div className="p-6 overflow-x-auto" style={{ background: '#080808' }}>
                <pre
                  className="text-[10px] leading-[1.85] whitespace-pre"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  {terminal.split('\n').map((line, i) => {
                    const isActive = line.includes('✓')
                    const isCmd = line.startsWith('$')
                    const isDivider = line.includes('─')
                    const isHeader = line.includes('SITIO') || line.includes('TOTAL') || line.includes('INCIDENTES') || line.includes('DOCS') || line.includes('HORAS')
                    return (
                      <motion.span
                        key={i}
                        className="block"
                        style={{
                          color: isActive
                            ? 'rgba(255,255,255,0.65)'
                            : isCmd
                            ? 'rgba(255,255,255,0.5)'
                            : isDivider
                            ? 'rgba(255,255,255,0.12)'
                            : isHeader
                            ? 'rgba(255,255,255,0.28)'
                            : 'rgba(255,255,255,0.22)',
                        }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.04, duration: 0.4 }}
                      >
                        {line}
                      </motion.span>
                    )
                  })}
                </pre>
              </div>
            </motion.div>
          </AnimateInView>

        </div>
      </div>
    </section>
  )
}
