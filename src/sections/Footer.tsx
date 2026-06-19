export function Footer() {
  return (
    <footer
      className="px-6 md:px-8 py-8 flex items-center justify-between flex-wrap gap-4"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      <span
        className="text-white text-sm tracking-[0.08em]"
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
      >
        ACIS
      </span>

      <div className="flex flex-col items-end gap-1">
        <span
          className="text-white/25 text-[8px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          hola@acis.pe · acis.pe · +51 999 000 000
        </span>
        <span
          className="text-white/15 text-[7px] uppercase tracking-[0.1em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · Lima, Perú · 2026
        </span>
      </div>
    </footer>
  )
}
