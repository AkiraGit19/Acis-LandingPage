const stats = [
  { value: '87%',  label: 'menos tiempo en procesos manuales' },
  { value: '3×',   label: 'velocidad de despliegue en cloud' },   // ponytail: placeholder — actualizar con dato real
  { value: '100%', label: 'proyectos entregados en plazo' },      // ponytail: placeholder — actualizar con dato real
]

export function Stats() {
  return (
    <section
      className="px-6 md:px-8 py-24"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0A0A0A' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map(({ value, label }, i) => (
            <div
              key={value}
              className="flex flex-col gap-3 py-10 md:py-0 md:px-10"
              style={{
                borderTop: i > 0 ? '0.5px solid #1A1A1A' : undefined,
                borderLeft: i > 0 ? '0.5px solid #1A1A1A' : undefined,
              }}
            >
              <span
                className="text-white leading-none"
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(48px, 6vw, 72px)',
                }}
              >
                {value}
              </span>
              <span
                className="text-white/40 text-[11px] leading-snug max-w-[180px]"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
