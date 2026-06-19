import { AnimateInView } from '@/components/AnimateInView'

interface Testimonial {
  quote: string
  name: string
  role: string
  initials: string
}

const row1: Testimonial[] = [
  {
    quote: 'ACIS entregó la integración en tiempo récord. Lo que otros cotizaban en 6 meses, lo tuvieron listo en 7 semanas.',
    name: 'Pedro Huanca',
    role: 'Gerente de TI · Grupo Constructor Lima',
    initials: 'PH',
  },
  {
    quote: 'La auditoría de sistemas detectó vulnerabilidades que llevaban años sin verse. Profesionalismo de primer nivel.',
    name: 'Carmen Ríos',
    role: 'CFO · Manufactura del Sur S.A.C.',
    initials: 'CR',
  },
  {
    quote: 'Trakia cambió cómo gestionamos a nuestros 280 trabajadores en campo. El papel desapareció por completo.',
    name: 'Rodrigo Saavedra',
    role: 'Gerente de Operaciones · BuildPro Perú',
    initials: 'RS',
  },
  {
    quote: 'Hablan el idioma técnico y el de negocio al mismo tiempo. Eso no lo encuentras en todas partes del mercado.',
    name: 'Ana Torres',
    role: 'Directora de Transformación Digital · Corp. Andina',
    initials: 'AT',
  },
  {
    quote: 'Por fin una empresa que entiende cómo operamos en el Perú. Nada de soluciones genéricas que no aplican aquí.',
    name: 'Miguel Paredes',
    role: 'CEO · LogiSur Operaciones',
    initials: 'MP',
  },
]

const row2: Testimonial[] = [
  {
    quote: 'La automatización redujo el procesamiento de reportes de 3 días a 20 minutos. El equipo no podía creerlo.',
    name: 'Sofía Mendoza',
    role: 'Gerente de RRHH · Textiles del Norte',
    initials: 'SM',
  },
  {
    quote: 'Cumplieron con cada entregable. Sin excusas, sin sorpresas en el precio. Eso no es común en este mercado.',
    name: 'Jorge Benavides',
    role: 'Subgerente de Sistemas · EPS Regional',
    initials: 'JB',
  },
  {
    quote: 'El panel de Trakia me da visibilidad de mis tres obras en tiempo real. Antes vivía pegado al teléfono.',
    name: 'Luis Cáceres',
    role: 'Jefe de Obra · Constructora Horizonte',
    initials: 'LC',
  },
  {
    quote: 'Pasamos de Excel a un sistema real en menos de 2 meses. ACIS estuvo presente en cada paso del proceso.',
    name: 'Valeria Castro',
    role: 'Gerente General · Seguridad Integral S.A.C.',
    initials: 'VC',
  },
  {
    quote: 'La integración con nuestros sistemas legacy fue impecable. Cero pérdida de datos, cero interrupciones en producción.',
    name: 'Roberto Flores',
    role: 'CTO · Distribuidora Nacional',
    initials: 'RF',
  },
]

function TestimonialCard({ quote, name, role, initials }: Testimonial) {
  return (
    <div
      className="flex flex-col gap-4 p-6 rounded-[8px] select-none"
      style={{
        width: '340px',
        flexShrink: 0,
        background: '#0F0F0F',
        border: '0.5px solid #1E1E1E',
      }}
    >
      {/* quote marks */}
      <span
        className="text-white/10 leading-none"
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '32px' }}
      >
        "
      </span>
      <p
        className="text-white/45 leading-relaxed flex-1"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '12.5px' }}
      >
        {quote}
      </p>
      <div className="flex items-center gap-3 pt-2" style={{ borderTop: '0.5px solid #1A1A1A' }}>
        <div
          className="flex items-center justify-center rounded-full flex-shrink-0"
          style={{
            width: '30px',
            height: '30px',
            background: '#1A1A1A',
            border: '0.5px solid #2E2E2E',
          }}
        >
          <span
            className="text-white/40 text-[8px] tracking-widest"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            {initials}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span
            className="text-white/60 text-[11px]"
            style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
          >
            {name}
          </span>
          <span
            className="text-white/22 text-[9px]"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            {role}
          </span>
        </div>
      </div>
    </div>
  )
}

const track1 = [...row1, ...row1]
const track2 = [...row2, ...row2]

export function Testimonials() {
  return (
    <section
      className="py-24 overflow-hidden"
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#090909' }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 mb-14">
        <AnimateInView>
          <div className="flex flex-col gap-3">
            <span
              className="text-white/20 text-[7.5px] uppercase tracking-[0.22em]"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              Clientes
            </span>
            <h2
              className="text-white"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(26px, 3.5vw, 40px)',
              }}
            >
              Lo que dicen nuestros clientes.
            </h2>
          </div>
        </AnimateInView>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="overflow-hidden mb-3">
        <div
          className="marquee-track flex gap-3"
          style={{
            width: 'max-content',
            animation: 'marquee-left 40s linear infinite',
          }}
        >
          {track1.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="overflow-hidden">
        <div
          className="marquee-track flex gap-3"
          style={{
            width: 'max-content',
            animation: 'marquee-right 40s linear infinite',
          }}
        >
          {track2.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
