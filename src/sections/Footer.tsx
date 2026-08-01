const cols = [
  { title: 'Empresa', links: [['Servicios', '#servicios'], ['Proceso', '#proceso'], ['Clientes', '#clientes'], ['Trakia', '#trakia']] },
  { title: 'Contacto', links: [['hola@acis.pe', '#contacto'], ['Agendar reunión', '#contacto'], ['Lima, Perú', '#contacto']] },
]

export function Footer() {
  return (
    <footer className="border-t border-[#E1DFD7] px-6 pt-16 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex flex-col gap-3 max-w-xs">
            <span className="text-[#14130F] text-[22px] tracking-[0.1em] flex items-center gap-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              ACIS<span className="w-1.5 h-1.5 bg-[#D6291E] rounded-full mb-2" />
            </span>
            <p className="text-[#8C897E] text-[13px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Software a medida y SaaS propio para las empresas y el Estado del Perú.
            </p>
          </div>

          <div className="flex gap-16">
            {cols.map((c) => (
              <div key={c.title} className="flex flex-col gap-3">
                <span className="mono text-[#B0ADA2] text-[10px]">{c.title}</span>
                {c.links.map(([l, href]) => (
                  <a key={l} href={href} className="text-[#55534B] hover:text-[#D6291E] transition-colors text-[14px]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{l}</a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-14 pt-6 border-t border-[#E1DFD7]">
          <span className="mono text-[#B0ADA2] text-[10px]">ACIS SAC · 2026</span>
          <span className="mono text-[#B0ADA2] text-[10px]">Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  )
}
