const sectors = [
  'Construcción', 'Manufactura', 'Logística', 'Seguridad privada',
  'Minería', 'Retail', 'Sector Público', 'Agroindustria',
]

const track = [...sectors, ...sectors]

export function TrustRow() {
  return (
    <section className="relative py-14 overflow-hidden border-t border-[#E1DFD7]">
      <p className="mono text-center text-[#8C897E] text-[11px] mb-8">Digitalizamos operaciones en</p>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 inset-y-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #F5F4F0, transparent)' }} />
        <div className="absolute right-0 inset-y-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #F5F4F0, transparent)' }} />

        <div className="marquee-track flex items-center gap-12" style={{ width: 'max-content', animation: 'marquee-left 40s linear infinite' }}>
          {track.map((s, i) => (
            <span
              key={i}
              className="text-[#B0ADA2] hover:text-[#14130F] transition-colors duration-300 whitespace-nowrap"
              style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '22px', letterSpacing: '-0.02em' }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
