import { useEffect, useState } from 'react'
import { Button } from '@/components/Button'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 transition-all duration-500"
      style={{
        borderBottom: scrolled ? '0.5px solid #1A1A1A' : '0.5px solid transparent',
        background: scrolled ? 'rgba(13,13,13,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <span
        className="text-white text-lg tracking-[0.1em]"
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
      >
        ACIS
      </span>
      <div className="flex items-center gap-5">
        <a
          href="#servicios"
          className="hidden md:block text-white/38 hover:text-white/70 transition-colors text-[10px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Servicios
        </a>
        <a
          href="#productos"
          className="hidden md:block text-white/38 hover:text-white/70 transition-colors text-[10px] uppercase tracking-[0.12em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Productos
        </a>
        <Button variant="primary" size="sm" href="mailto:hola@acis.pe">
          Agendar demo
        </Button>
      </div>
    </nav>
  )
}
