import { Button } from '@/components/Button'

export function CTAFinal() {
  return (
    <section
      className="px-6 md:px-8 py-32 flex flex-col items-center text-center gap-8"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0D0D0D' }}
    >
      <h2
        className="text-white leading-tight"
        style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(36px, 5vw, 56px)',
        }}
      >
        ¿Listo para escalar?
      </h2>

      <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
        Agendar demo
      </Button>

      <span
        className="text-white/25 text-[9px] uppercase tracking-[0.14em]"
        style={{ fontFamily: 'Space Mono, monospace' }}
      >
        hola@acis.pe · acis.pe · Lima, Perú
      </span>
    </section>
  )
}
