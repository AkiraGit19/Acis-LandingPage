import { useEffect, useState } from 'react'
import { Button } from '@/components/Button'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Trakia', href: '#trakia' },
  { label: 'Clientes', href: '#clientes' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        borderBottom: scrolled ? '1px solid #E1DFD7' : '1px solid transparent',
        background: scrolled ? 'rgba(245,244,240,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* logo — original Syne 700 */}
        <a href="#top" className="text-[20px] tracking-[0.1em] text-[#14130F] flex items-center gap-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
          ACIS<span className="w-1.5 h-1.5 bg-[#D6291E] rounded-full mb-2" />
        </a>

        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="mono text-[11px] text-[#55534B] hover:text-[#14130F] transition-colors duration-200">
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#contacto" className="mono hidden sm:block text-[11px] text-[#55534B] hover:text-[#14130F] transition-colors duration-200">
            Contáctenos
          </a>
          <Button variant="primary" size="sm" href="#contacto">Agendar reunión</Button>
        </div>
      </div>
    </nav>
  )
}
