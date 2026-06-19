import { Button } from '@/components/Button'

export function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-5"
      style={{ borderBottom: '0.5px solid #1A1A1A', background: '#0D0D0D' }}
    >
      <span
        className="text-white text-xl tracking-[0.08em]"
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
      >
        ACIS
      </span>
      <Button variant="primary" size="sm" href="mailto:hola@acis.pe">
        Agendar demo
      </Button>
    </nav>
  )
}
