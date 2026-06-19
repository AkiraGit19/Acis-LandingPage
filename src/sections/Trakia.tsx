import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'
import { Button } from '@/components/Button'

const terminal = `$ trakia status --live

  SITIO                    WORKERS    CHECK-IN
  ─────────────────────────────────────────────
  ✓  Plaza Lima Norte      124        08:12 AM
  ✓  Callao Industrial      87        08:09 AM
  ✓  Ate Manufactura       139        08:15 AM
  ─────────────────────────────────────────────
  TOTAL                    350

  INCIDENTES HOY             3  →  2 SUNAFIL-ready
  DOCUMENTOS POR VENCER      7  →  alertas enviadas
  HORAS EXTRA (semana)      18h →  exportado a PLAME

$ _`

const features = [
  { label: 'Check-in GPS offline', desc: 'Sin internet. Sincroniza al recuperar señal.' },
  { label: 'Reporte de incidentes IA', desc: 'Nota de voz → reporte SUNAFIL en 60 seg.' },
  { label: 'Panel en tiempo real', desc: 'El supervisor ve todo, desde cualquier lugar.' },
  { label: 'Exportación PLAME', desc: 'Asistencia lista para planilla en un clic.' },
]

export function Trakia() {
  return (
    <section
      id="trakia"
      className="relative px-6 md:px-10 py-28 overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#070707' }}
    >
      {/* subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: copy */}
          <div className="flex flex-col gap-10">
            <AnimateInView>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]"
                    style={{ fontFamily: 'Space Mono, monospace' }}
                  >
                    Producto SaaS
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-[2px] text-[7px] uppercase tracking-[0.1em]"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      background: 'rgba(255,255,255,0.06)',
                      color: 'rgba(255,255,255,0.4)',
                      border: '0.5px solid rgba(255,255,255,0.1)',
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
                  Sistema de operaciones para trabajadores de campo en sectores
                  intensivos en mano de obra. Reemplaza el papel y WhatsApp por
                  trazabilidad digital en tiempo real.
                </p>
              </div>
            </AnimateInView>

            <div className="flex flex-col gap-3">
              {features.map(({ label, desc }, i) => (
                <AnimateInView key={label} delay={i * 0.08}>
                  <div
                    className="flex gap-4 py-4"
                    style={{ borderBottom: '0.5px solid #1A1A1A' }}
                  >
                    <span
                      className="text-white/20 text-[9px] mt-0.5 flex-shrink-0"
                      style={{ fontFamily: 'Space Mono, monospace' }}
                    >
                      →
                    </span>
                    <div className="flex flex-col gap-1">
                      <span
                        className="text-white/75 text-[12px]"
                        style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-white/30 text-[11px]"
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
                  className="text-white/25 text-[9px] uppercase tracking-[0.1em]"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  S/12–18 / trabajador activo / mes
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
              {/* terminal header */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ background: '#0F0F0F', borderBottom: '0.5px solid #1A1A1A' }}
              >
                {['#1A1A1A', '#222', '#1E1E1E'].map((c, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
                <span
                  className="ml-2 text-white/20 text-[8px] uppercase tracking-[0.14em]"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  trakia-dashboard — bash
                </span>
              </div>

              {/* terminal body */}
              <div
                className="p-6 overflow-x-auto"
                style={{ background: '#080808' }}
              >
                <motion.pre
                  className="text-[10px] leading-[1.8] whitespace-pre"
                  style={{ fontFamily: 'Space Mono, monospace', color: 'rgba(255,255,255,0.35)' }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                >
                  {terminal.split('\n').map((line, i) => {
                    const isGreen = line.includes('✓')
                    const isCmd = line.startsWith('$')
                    const isHeader = line.includes('SITIO') || line.includes('─')
                    return (
                      <motion.span
                        key={i}
                        className="block"
                        style={{
                          color: isGreen
                            ? 'rgba(255,255,255,0.6)'
                            : isCmd
                            ? 'rgba(255,255,255,0.5)'
                            : isHeader
                            ? 'rgba(255,255,255,0.2)'
                            : 'rgba(255,255,255,0.3)',
                        }}
                        initial={{ opacity: 0, x: -4 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.04, duration: 0.4 }}
                      >
                        {line}
                      </motion.span>
                    )
                  })}
                </motion.pre>
              </div>
            </motion.div>
          </AnimateInView>

        </div>
      </div>
    </section>
  )
}
