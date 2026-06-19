export function Filosofia() {
  return (
    <section
      className="px-6 md:px-8 py-24"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#080808' }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-12">

        <span
          className="text-white/20 text-[7.5px] uppercase tracking-[0.2em]"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          Filosofía
        </span>

        <div className="flex flex-col gap-8 max-w-2xl">
          <p
            className="text-white/50 leading-relaxed italic"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '20px' }}
          >
            "No digitalizamos por moda. Digitalizamos para que tu empresa vuele."
          </p>

          <div style={{ height: '0.5px', width: '32px', background: '#2E2E2E' }} />

          <p
            className="text-white/40 leading-loose"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '13px' }}
          >
            En ACIS diseñamos e implementamos la infraestructura que tu empresa necesita
            para operar con precisión. Cloud, agentes IA y automatización no son buzzwords —
            son las herramientas que usamos para que tus equipos hagan el trabajo que importa.
          </p>
        </div>

      </div>
    </section>
  )
}
