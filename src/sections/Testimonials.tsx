import { AnimateInView } from '@/components/AnimateInView'

interface Testimonial { quote: string; name: string; role: string; avatar: string }

const row1: Testimonial[] = [
  { quote: 'Lo que otros cotizaban en 6 meses, ACIS lo tuvo en producción en 7 semanas. Resultado real, cero excusas.', name: 'Pedro Huanca', role: 'Gerente de TI · Grupo Constructor Lima', avatar: 'https://i.pravatar.cc/80?img=8' },
  { quote: 'La auditoría destapó vulnerabilidades críticas que llevaban años ocultas. Nivel técnico de primera.', name: 'Carmen Ríos', role: 'CFO · Manufactura del Sur S.A.C.', avatar: 'https://i.pravatar.cc/80?img=47' },
  { quote: 'Reemplazaron el papel de 280 trabajadores en campo por un sistema que sí usamos todos los días.', name: 'Rodrigo Saavedra', role: 'Gerente de Operaciones · BuildPro Perú', avatar: 'https://i.pravatar.cc/80?img=12' },
  { quote: 'Hablan el idioma técnico y el de negocio al mismo tiempo. Eso no abunda en el mercado peruano.', name: 'Ana Torres', role: 'Directora Digital · Corp. Andina', avatar: 'https://i.pravatar.cc/80?img=45' },
  { quote: 'Por fin un equipo que entiende cómo operamos acá, sin recetas importadas que nunca encajan.', name: 'Miguel Paredes', role: 'CEO · LogiSur Operaciones', avatar: 'https://i.pravatar.cc/80?img=3' },
]

const row2: Testimonial[] = [
  { quote: 'El procesamiento de reportes pasó de 3 días a 20 minutos. El equipo no lo podía creer.', name: 'Sofía Mendoza', role: 'Gerente de RRHH · Textiles del Norte', avatar: 'https://i.pravatar.cc/80?img=49' },
  { quote: 'Cumplieron cada entregable, sin sorpresas en el precio. Eso no es lo habitual por acá.', name: 'Jorge Benavides', role: 'Subgerente de Sistemas · EPS Regional', avatar: 'https://i.pravatar.cc/80?img=7' },
  { quote: 'Veo mis tres obras en tiempo real. Antes vivía llamando supervisores para enterarme de algo.', name: 'Luis Cáceres', role: 'Jefe de Obra · Constructora Horizonte', avatar: 'https://i.pravatar.cc/80?img=15' },
  { quote: 'Pasamos de Excel a un sistema real en menos de 2 meses, con ACIS presente en cada paso.', name: 'Valeria Castro', role: 'Gerente General · Seguridad Integral S.A.C.', avatar: 'https://i.pravatar.cc/80?img=44' },
  { quote: 'La integración con nuestros sistemas legacy fue impecable: cero pérdida de datos, cero paradas.', name: 'Roberto Flores', role: 'CTO · Distribuidora Nacional', avatar: 'https://i.pravatar.cc/80?img=5' },
]

function TestimonialCard({ quote, name, role, avatar }: Testimonial) {
  return (
    <div className="rounded-[3px] p-6 flex flex-col gap-4 bg-white border border-[#E1DFD7]" style={{ width: '350px', flexShrink: 0 }}>
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M6 1L7.39 4.26L11 4.63L8.5 6.97L9.18 10.5L6 8.77L2.82 10.5L3.5 6.97L1 4.63L4.61 4.26L6 1Z" fill="#D6291E" />
          </svg>
        ))}
      </div>
      <p className="text-[#3F3F3F] leading-relaxed flex-1 text-[13.5px]" style={{ fontWeight: 400 }}>"{quote}"</p>
      <div className="flex items-center gap-3 pt-3 border-t border-[#EFEFEC]">
        <img
          src={avatar} alt={name} className="rounded-full object-cover flex-shrink-0"
          style={{ width: '38px', height: '38px', border: '1px solid #E7E7E4' }} loading="lazy"
          onError={(e) => { const t = e.target as HTMLImageElement; t.style.display = 'none'; t.nextElementSibling?.classList.remove('hidden') }}
        />
        <div className="hidden rounded-full flex-shrink-0 items-center justify-center" style={{ width: '38px', height: '38px', background: '#F4F4F2', border: '1px solid #E7E7E4' }}>
          <span className="text-[#8A8A85] text-[10px]" style={{ fontWeight: 600 }}>{name.split(' ').map(w => w[0]).join('')}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[#14130F] text-[13px]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>{name}</span>
          <span className="mono text-[#A8A59B] text-[9px] leading-tight">{role}</span>
        </div>
      </div>
    </div>
  )
}

const track1 = [...row1, ...row1]
const track2 = [...row2, ...row2]
const vg = (dir: 'right' | 'left') => ({ width: '180px', background: `linear-gradient(to ${dir}, #F5F4F0 30%, transparent 100%)` })

export function Testimonials() {
  return (
    <section id="clientes" className="py-28 overflow-hidden border-t border-[#E1DFD7]">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <AnimateInView className="flex items-end justify-between gap-6 flex-wrap">
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4.6vw, 60px)' }}>Lo que dicen<br />nuestros clientes<span className="accent">.</span></h2>
          <span className="mono text-[11px] text-[#8C897E] pb-2">Clientes · sector privado + Estado</span>
        </AnimateInView>
      </div>

      <div className="relative overflow-hidden mb-4">
        <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none" style={vg('right')} />
        <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none" style={vg('left')} />
        <div className="marquee-track flex gap-4 px-4" style={{ width: 'max-content', animation: 'marquee-left 48s linear infinite' }}>
          {track1.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none" style={vg('right')} />
        <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none" style={vg('left')} />
        <div className="marquee-track flex gap-4 px-4" style={{ width: 'max-content', animation: 'marquee-right 48s linear infinite' }}>
          {track2.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </div>
    </section>
  )
}
