import { AnimateInView } from '@/components/AnimateInView'
import { Button } from '@/components/Button'

export function CTAFinal() {
  return (
    <section
      className="relative px-6 md:px-10 py-36 flex flex-col items-center text-center gap-8 overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#0D0D0D' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(255,255,255,0.025) 0%, transparent 100%)',
        }}
      />

      <AnimateInView className="relative z-10 flex flex-col items-center gap-8 w-full">
        <span
          className="text-white/20 text-[8px] uppercase tracking-[0.22em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · Lima, Perú
        </span>

        <h2
          className="text-white leading-[0.95] max-w-2xl"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(40px, 5.5vw, 72px)',
          }}
        >
          Hablemos de<br />
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>tu operación.</span>
        </h2>

        <p
          className="text-white/30 max-w-sm leading-relaxed"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '14px' }}
        >
          30 minutos. Un diagnóstico honesto de tu situación tecnológica.
          Sin propuesta de ventas, sin compromiso.
        </p>

        <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
          Agendar reunión
        </Button>

        <span
          className="text-white/18 text-[9px] uppercase tracking-[0.14em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          hola@acis.pe · acis.pe · Lima, Perú
        </span>
      </AnimateInView>
    </section>
  )
}
