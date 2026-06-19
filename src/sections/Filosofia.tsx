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
          style={{ filter: 'grayscale(100%) brightness(0.18) contrast(1.1)' }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, #0D0D0D 35%, rgba(13,13,13,0.75) 70%, rgba(13,13,13,0.5) 100%)',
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
              Filosofía
            </span>
          </AnimateInView>

          <AnimateInView delay={0.1}>
            <p
              className="text-white/65 leading-relaxed italic"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(18px, 2.5vw, 26px)' }}
            >
              "No digitalizamos por moda.<br />
              Digitalizamos para que<br />
              tu empresa vuele."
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
              En ACIS diseñamos e implementamos la infraestructura que tu empresa necesita
              para operar con precisión. Cloud, agentes IA y automatización no son buzzwords —
              son las herramientas que usamos para que tus equipos hagan el trabajo que importa.
            </p>
          </AnimateInView>

        </div>
      </div>
    </section>
  )
}
