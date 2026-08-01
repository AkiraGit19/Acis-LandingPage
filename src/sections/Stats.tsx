import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

const stats = [
  { value: 91, suffix: '%', label: 'de las medianas empresas peruanas arrastran procesos críticos en papel o Excel', source: 'Diagnósticos ACIS, 2025' },
  { value: 8, suffix: ' sem', label: 'es nuestro tiempo promedio del contrato al primer entregable en producción', source: 'Promedio de proyecto' },
  { value: 100, suffix: '%', label: 'del código es desarrollado a la medida, cero plantillas genéricas revendidas', source: 'Política de la casa' },
]

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setDisplay(Math.round(v)) })
    return controls.stop
  }, [isInView, value])

  return (
    <span ref={ref} className="whitespace-nowrap tabular-nums">
      {display}<span style={{ fontSize: '0.42em', fontWeight: 500 }} className="accent">{suffix}</span>
    </span>
  )
}

export function Stats() {
  return (
    <section className="px-6 py-28 border-t border-[#E1DFD7]">
      <div className="max-w-6xl mx-auto">
        <AnimateInView className="mb-12 flex items-end justify-between gap-6 flex-wrap">
          <h2 className="display max-w-xl" style={{ fontSize: 'clamp(32px, 4.6vw, 60px)' }}>
            Menos fricción.<br />Más control. Antes<span className="accent">.</span>
          </h2>
          <span className="mono text-[11px] text-[#8C897E] pb-2">Por qué importa</span>
        </AnimateInView>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E1DFD7]">
          {stats.map(({ value, suffix, label, source }, i) => (
            <AnimateInView key={label} delay={i * 0.12} className="h-full">
              <div className="lift h-full flex flex-col gap-4 p-8 border-r border-b border-[#E1DFD7] bg-white">
                <span className="display leading-none" style={{ fontSize: 'clamp(56px, 6.5vw, 84px)', fontWeight: 700 }}>
                  <CountUp value={value} suffix={suffix} />
                </span>
                <span className="text-[#55534B] text-[14px] leading-snug" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</span>
                <span className="mono mt-auto pt-4 border-t border-[#EAE8E2] text-[#B0ADA2] text-[10px]">{source}</span>
              </div>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
