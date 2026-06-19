import { AnimateInView } from '@/components/AnimateInView'

export function Filosofia() {
  return (
    <section
      className="relative px-6 md:px-10 py-28 overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A' }}
    >
      {/* background image with dark overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) brightness(0.15) contrast(1.15)' }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, #0D0D0D 40%, rgba(13,13,13,0.8) 70%, rgba(13,13,13,0.55) 100%)',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="max-w-2xl flex flex-col gap-12">

          <AnimateInView>
            <span
              className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              Por qué existimos
            </span>
          </AnimateInView>

          <AnimateInView delay={0.1}>
            <p
              className="text-white/65 leading-snug"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(22px, 3vw, 36px)',
              }}
            >
              "El Perú tiene empresas serias.<br />
              Merecen software a la altura."
            </p>
          </AnimateInView>

          <AnimateInView delay={0.2}>
            <div style={{ height: '0.5px', width: '40px', background: '#2E2E2E' }} />
          </AnimateInView>

          <AnimateInView delay={0.25}>
            <p
              className="text-white/35 leading-loose"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '13px' }}
            >
              En ACIS no traemos soluciones genéricas del extranjero ni vendemos
              licencias que nadie usa. Construimos software que entiende cómo opera
              tu organización — con la lógica del mercado peruano, soporte real y
              equipos técnicos que se responsabilizan por los resultados.
              <br /><br />
              Trabajamos con empresas privadas y con el Estado porque creemos
              que la digitalización del Perú es un proyecto colectivo, y ACIS
              quiere ser parte de él.
            </p>
          </AnimateInView>

        </div>
      </div>
    </section>
  )
}
