const services = [
  { n: '01', title: 'Agentes IA',     desc: 'Automatización inteligente de procesos' },
  { n: '02', title: 'Cloud Infra',    desc: 'Implementación y gestión cloud' },
  { n: '03', title: 'Digitalización', desc: 'Optimización de procesos internos' },
]

export function Servicios() {
  return (
    <section
      id="servicios"
      className="px-6 md:px-8 py-24"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-12">

        <span
          className="text-white/20 text-[7.5px] uppercase tracking-[0.2em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          03 — Servicios
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {services.map(({ n, title, desc }) => (
            <div
              key={n}
              className="flex flex-col gap-3 p-6 rounded-[6px]"
              style={{ background: '#111111', border: '0.5px solid #1E1E1E' }}
            >
              <span
                className="text-white/20 text-[6.5px] uppercase tracking-[0.12em]"
                style={{ fontFamily: 'Space Mono, monospace' }}
              >
                {n}
              </span>
              <h3
                className="text-white text-[13px] leading-snug"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
              >
                {title}
              </h3>
              <p
                className="text-white/30 text-[10px] leading-relaxed"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
