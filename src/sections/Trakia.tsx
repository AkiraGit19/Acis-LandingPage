import { motion } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

const teasers = [
  'Check-in GPS sin señal',
  'Reportes de incidentes con IA',
  'Panel supervisor en tiempo real',
  'Exportación automática a PLAME',
]

export function Trakia() {
  return (
    <section id="trakia" className="px-6 py-28 border-t border-[#E1DFD7]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-center">
        {/* left — statement */}
        <AnimateInView>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 bg-[#D6291E] blink" />
            <span className="mono text-[11px] text-[#8C897E]">Producto propio · en desarrollo</span>
          </div>

          <h2 className="display" style={{ fontSize: 'clamp(56px, 9vw, 112px)', letterSpacing: '-0.04em', lineHeight: 0.9 }}>
            Trakia<span className="accent">.</span>
          </h2>
          <span className="mono text-[12px] text-[#55534B] block mt-3">Coming soon</span>

          <p className="mt-7 max-w-md text-[15px] text-[#55534B]" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
            El sistema operativo para trabajadores de campo. Reemplaza el papel y el
            WhatsApp por trazabilidad digital en tiempo real, pensado para constructoras,
            plantas industriales y empresas de seguridad del Perú.
          </p>
        </AnimateInView>

        {/* right — capability list, spec style */}
        <AnimateInView delay={0.12}>
          <div className="border-t border-[#D3D0C6]">
            {teasers.map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.09, duration: 0.5 }}
                className="flex items-center gap-4 py-5 border-b border-[#E1DFD7]"
              >
                <span className="mono text-[11px] text-[#D6291E]">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[16px] text-[#14130F]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{t}</span>
              </motion.div>
            ))}
            <a href="#contacto" className="mono inline-flex items-center gap-2 text-[12px] text-[#14130F] mt-6 hover:text-[#D6291E] transition-colors">
              Avísame cuando esté listo →
            </a>
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}
