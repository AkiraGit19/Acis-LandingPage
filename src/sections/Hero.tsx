import { Button } from '@/components/Button'

export function Hero() {
  return (
    <section className="flex items-center justify-center min-h-dvh px-6 md:px-8 pt-20">
      <div className="max-w-4xl w-full flex flex-col gap-10">

        <span
          className="text-white/25 text-[10px] uppercase tracking-[0.22em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ACIS SAC · LIMA, PERÚ · 2026
        </span>

        <div className="flex flex-col gap-6">
          <h1
            className="text-white leading-[0.95] tracking-[0.02em]"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(48px, 8vw, 96px)',
            }}
          >
            Infraestructura<br />inteligente.
          </h1>

          <p
            className="text-white/50 leading-relaxed max-w-xl"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '15px' }}
          >
            Diseñamos e implementamos soluciones cloud, agentes IA y automatizaciones
            para empresas que quieren escalar con precisión.
          </p>
        </div>

        <div className="flex items-center gap-6 flex-wrap">
          <Button variant="primary" size="lg" href="mailto:hola@acis.pe">
            Agendar demo
          </Button>
          <Button variant="ghost" size="lg" href="#servicios">
            Ver servicios →
          </Button>
        </div>

      </div>
    </section>
  )
}
