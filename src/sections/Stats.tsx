import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

// Market data that establishes the problem ACIS solves
const stats = [
  {
    value: 91,
    suffix: '%',
    label: 'de empresas peruanas reportan problemas con su gestión digital',
    source: 'Apoyo Consultoría, 2025',
  },
  {
    value: 8,
    suffix: ' sem',
    label: 'es nuestro tiempo promedio de implementación',
    source: 'ACIS · estimado de proyecto',
  },
  {
    value: 100,
    suffix: '%',
    label: 'de nuestras soluciones son desarrolladas a medida',
    source: 'Sin plantillas genéricas',
  },
]

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return controls.stop
  }, [isInView, value])

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section
      className="px-6 md:px-10 py-28"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0A0A0A' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0"
          style={{ '--tw-divide-opacity': '1' } as React.CSSProperties}
        >
          {stats.map(({ value, suffix, label, source }, i) => (
            <AnimateInView key={label} delay={i * 0.12}>
              <div
                className="flex flex-col gap-3 py-12 md:py-0 md:px-10"
                style={{
                  borderLeft: i > 0 ? '0.5px solid #1A1A1A' : undefined,
                  borderTop: undefined,
                }}
              >
                <span
                  className="text-white leading-none tabular-nums"
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(48px, 5.5vw, 72px)',
                  }}
                >
                  <CountUp value={value} suffix={suffix} />
                </span>
                <span
                  className="text-white/40 text-[12px] leading-snug max-w-[210px]"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                >
                  {label}
                </span>
                <span
                  className="text-white/18 text-[8px] uppercase tracking-[0.08em]"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  {source}
                </span>
              </div>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
