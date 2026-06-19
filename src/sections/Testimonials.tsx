import { AnimateInView } from '@/components/AnimateInView'

interface Testimonial {
  quote: string
  name: string
  role: string
  avatar: string
}

const row1: Testimonial[] = [
  {
    quote: 'ACIS entregó la integración en tiempo récord. Lo que otros cotizaban en 6 meses, lo tuvieron listo en 7 semanas. Resultado real, no promesas.',
    name: 'Pedro Huanca',
    role: 'Gerente de TI · Grupo Constructor Lima',
    avatar: 'https://i.pravatar.cc/80?img=8',
  },
  {
    quote: 'La auditoría detectó vulnerabilidades críticas que llevaban años sin verse. Profesionalismo técnico de primer nivel.',
    name: 'Carmen Ríos',
    role: 'CFO · Manufactura del Sur S.A.C.',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    quote: 'Trakia cambió completamente cómo gestionamos a nuestros 280 trabajadores en campo. El papel desapareció.',
    name: 'Rodrigo Saavedra',
    role: 'Gerente de Operaciones · BuildPro Perú',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    quote: 'Hablan el idioma técnico y el de negocio al mismo tiempo. Eso no lo encuentras en todas partes del mercado peruano.',
    name: 'Ana Torres',
    role: 'Directora Digital · Corp. Andina',
    avatar: 'https://i.pravatar.cc/80?img=45',
  },
  {
    quote: 'Por fin una empresa que entiende cómo operamos en el Perú. Sin soluciones genéricas del extranjero que nunca encajan.',
    name: 'Miguel Paredes',
    role: 'CEO · LogiSur Operaciones',
    avatar: 'https://i.pravatar.cc/80?img=3',
  },
]

const row2: Testimonial[] = [
  {
    quote: 'La automatización redujo el procesamiento de reportes de 3 días a 20 minutos. El equipo no podía creer los resultados.',
    name: 'Sofía Mendoza',
    role: 'Gerente de RRHH · Textiles del Norte',
    avatar: 'https://i.pravatar.cc/80?img=49',
  },
  {
    quote: 'Cumplieron con cada entregable. Sin excusas, sin sorpresas en el precio. Eso no es lo habitual en este mercado.',
    name: 'Jorge Benavides',
    role: 'Subgerente de Sistemas · EPS Regional',
    avatar: 'https://i.pravatar.cc/80?img=7',
  },
  {
    quote: 'El panel de Trakia me da visibilidad de mis tres obras en tiempo real. Antes vivía pegado al teléfono llamando supervisores.',
    name: 'Luis Cáceres',
    role: 'Jefe de Obra · Constructora Horizonte',
    avatar: 'https://i.pravatar.cc/80?img=15',
  },
  {
    quote: 'Pasamos de Excel a un sistema real en menos de 2 meses. ACIS estuvo presente y comprometido en cada paso.',
    name: 'Valeria Castro',
    role: 'Gerente General · Seguridad Integral S.A.C.',
    avatar: 'https://i.pravatar.cc/80?img=44',
  },
  {
    quote: 'La integración con nuestros sistemas legacy fue impecable. Cero pérdida de datos, cero interrupciones en producción.',
    name: 'Roberto Flores',
    role: 'CTO · Distribuidora Nacional',
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
]

function TestimonialCard({ quote, name, role, avatar }: Testimonial) {
  return (
    <div
      className="flex flex-col gap-4 p-6 rounded-[10px]"
      style={{
        width: '340px',
        flexShrink: 0,
        background: '#0D0D0D',
        border: '0.5px solid #1E1E1E',
      }}
    >
      {/* stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M6 1L7.39 4.26L11 4.63L8.5 6.97L9.18 10.5L6 8.77L2.82 10.5L3.5 6.97L1 4.63L4.61 4.26L6 1Z" fill="rgba(255,255,255,0.35)" />
          </svg>
        ))}
      </div>

      <p className="text-white/45 leading-relaxed flex-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '12.5px' }}>
        "{quote}"
      </p>

      <div className="flex items-center gap-3 pt-3" style={{ borderTop: '0.5px solid #1A1A1A' }}>
        <img
          src={avatar}
          alt={name}
          className="rounded-full object-cover flex-shrink-0"
          style={{ width: '36px', height: '36px', border: '0.5px solid #2E2E2E' }}
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            target.nextElementSibling?.classList.remove('hidden')
          }}
        />
        <div
          className="hidden rounded-full flex-shrink-0 items-center justify-center"
          style={{ width: '36px', height: '36px', background: '#1A1A1A', border: '0.5px solid #2E2E2E' }}
        >
          <span className="text-white/30 text-[9px]" style={{ fontFamily: 'Space Mono, monospace' }}>
            {name.split(' ').map(w => w[0]).join('')}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-white/65 text-[11.5px]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{name}</span>
          <span className="text-white/22 text-[9px] leading-tight" style={{ fontFamily: 'Space Mono, monospace' }}>{role}</span>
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
      style={{ borderTop: '0.5px solid #1A1A1A', background: '#080808' }}
    >
      {/* header */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 mb-14 text-center">
        <AnimateInView>
          <span className="text-white/20 text-[7.5px] uppercase tracking-[0.22em] block mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
            Clientes
          </span>
          <h2 className="text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(26px, 3.5vw, 42px)', letterSpacing: '-0.01em' }}>
            Lo que dicen nuestros clientes.
          </h2>
        </AnimateInView>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="relative overflow-hidden mb-3">
        {/* left vignette */}
        <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none" style={{ width: '180px', background: 'linear-gradient(to right, #080808 30%, transparent 100%)' }} />
        {/* right vignette */}
        <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none" style={{ width: '180px', background: 'linear-gradient(to left, #080808 30%, transparent 100%)' }} />

        <div
          className="marquee-track flex gap-3 px-3"
          style={{ width: 'max-content', animation: 'marquee-left 45s linear infinite' }}
        >
          {track1.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none" style={{ width: '180px', background: 'linear-gradient(to right, #080808 30%, transparent 100%)' }} />
        <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none" style={{ width: '180px', background: 'linear-gradient(to left, #080808 30%, transparent 100%)' }} />

        <div
          className="marquee-track flex gap-3 px-3"
          style={{ width: 'max-content', animation: 'marquee-right 45s linear infinite' }}
        >
          {track2.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </div>
    </section>
  )
}
