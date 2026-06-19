export function Footer() {
  return (
    <footer
      className="px-6 md:px-10 py-10 flex items-start justify-between flex-wrap gap-8"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <div className="flex flex-col gap-3">
        <span
          className="text-white text-base tracking-[0.08em]"
          style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
        >
          ACIS
        </span>
        <span
          className="text-white/20 text-[9px] leading-relaxed"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Empresa de productos SaaS<br />y servicios de software.
        </span>
      </div>

      <div className="flex flex-col gap-2 items-end">
        <span
          className="text-white/25 text-[8.5px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          hola@acis.pe
        </span>
        <span
          className="text-white/25 text-[8.5px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          acis.pe
        </span>
        <span
          className="text-white/25 text-[8.5px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Lima, Perú
        </span>
        <span
          className="text-white/12 text-[7px] uppercase tracking-[0.1em] mt-2"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · 2026 · Todos los derechos reservados
        </span>
      </div>
    </footer>
  )
}
