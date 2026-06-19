import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'
import { AnimateInView } from '@/components/AnimateInView'

const stats = [
  { value: 87,  suffix: '%', label: 'menos tiempo en procesos manuales' },
  { value: 3,   suffix: '×', label: 'velocidad de despliegue en cloud' },
  { value: 100, suffix: '%', label: 'proyectos entregados en plazo' },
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
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map(({ value, suffix, label }, i) => (
            <AnimateInView key={value} delay={i * 0.12}>
              <div
                className="flex flex-col gap-3 py-10 md:py-0 md:px-12"
                style={{
                  borderTop: i > 0 ? '0.5px solid #1A1A1A' : undefined,
                  borderLeft: undefined,
                }}
              >
                <span
                  className="text-white leading-none tabular-nums"
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(52px, 6vw, 76px)',
                  }}
                >
                  <CountUp value={value} suffix={suffix} />
                </span>
                <span
                  className="text-white/35 text-[11px] leading-snug max-w-[200px]"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                >
                  {label}
                </span>
              </div>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
