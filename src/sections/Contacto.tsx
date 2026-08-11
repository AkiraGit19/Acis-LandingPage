import { useState } from 'react'
import { AnimateInView } from '@/components/AnimateInView'

const empty = { nombre: '', empresa: '', email: '', telefono: '', mensaje: '' }

export function Contacto() {
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: conecta tu endpoint aquí (Web3Forms, Formspree o API propia)
    // Ej: fetch('https://api.web3forms.com/submit', { method: 'POST', body: JSON.stringify({ access_key, ...form }) })
    console.log('Contacto ACIS →', form)
    setSent(true)
  }

  const field = 'w-full rounded-[2px] bg-white border border-[#D3D0C6] px-4 py-3 text-[15px] text-[#14130F] placeholder:text-[#B0ADA2] outline-none transition-colors focus:border-[#D6291E]'
  const label = 'mono text-[10px] text-[#8C897E] mb-2 block'

  return (
    <section id="contacto" className="px-6 py-28 border-t border-[#E1DFD7]" style={{ background: '#EDECE6' }}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
        {/* left - pitch */}
        <AnimateInView className="lg:pt-2">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 bg-[#D6291E]" />
            <span className="mono text-[11px] text-[#8C897E]">Hablemos</span>
          </div>
          <h2 className="display" style={{ fontSize: 'clamp(34px, 4.6vw, 60px)' }}>
            Cuéntanos qué<br />quieres resolver<span className="accent">.</span>
          </h2>
          <p className="mt-6 max-w-md text-[#55534B] text-[15px]" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
            30 minutos, un diagnóstico honesto y una propuesta concreta en 48 horas.
            Sin discurso de ventas, sin compromiso.
          </p>
          <div className="mt-8 border-t border-[#D3D0C6]">
            {[
              ['Correo', 'contacto@acis.pe'],
              ['Ubicación', 'Lima, Perú'],
              ['Estado', 'Habilitados para contratar con el Estado'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 py-3 border-b border-[#DEDCD3]">
                <span className="mono text-[10px] text-[#B0ADA2] w-20 shrink-0 pt-1">{k}</span>
                <span className="text-[15px] text-[#14130F]" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        </AnimateInView>

        {/* right - form */}
        <AnimateInView delay={0.12}>
          <div className="rounded-[3px] bg-white border border-[#D3D0C6] p-7 md:p-9">
            {sent ? (
              <div className="flex flex-col items-start gap-4 py-14">
                <span className="mono text-[11px] text-[#D6291E]">// mensaje recibido</span>
                <h3 className="display text-[26px]">Gracias{form.nombre ? `, ${form.nombre.split(' ')[0]}` : ''}<span className="accent">.</span></h3>
                <p className="text-[#55534B] text-[15px] max-w-sm" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
                  Te respondemos dentro de las próximas 48 horas al correo que dejaste.
                </p>
                <button onClick={() => { setForm(empty); setSent(false) }} className="mono text-[11px] text-[#14130F] border-b border-[#14130F] pb-0.5 mt-1 hover:text-[#D6291E] hover:border-[#D6291E] transition-colors">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><label className={label}>Nombre *</label><input className={field} placeholder="Tu nombre" value={form.nombre} onChange={set('nombre')} required /></div>
                  <div><label className={label}>Empresa</label><input className={field} placeholder="Tu empresa" value={form.empresa} onChange={set('empresa')} /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><label className={label}>Correo *</label><input type="email" className={field} placeholder="tu@correo.com" value={form.email} onChange={set('email')} required /></div>
                  <div><label className={label}>Teléfono</label><input className={field} placeholder="+51 ..." value={form.telefono} onChange={set('telefono')} /></div>
                </div>
                <div><label className={label}>¿Qué quieres digitalizar o automatizar? *</label><textarea className={field} placeholder="Cuéntanos brevemente tu situación..." rows={4} value={form.mensaje} onChange={set('mensaje')} required /></div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 accent-[#D6291E] shrink-0" />
                  <span className="text-[12.5px] text-[#8C897E]" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}>
                    He leído y acepto la <a href="#privacidad" className="text-[#55534B] underline hover:text-[#D6291E]">Política de Privacidad</a> y autorizo el tratamiento de mis datos personales conforme a la Ley N° 29733.
                  </span>
                </label>
                <button type="submit" className="w-full rounded-[2px] bg-[#14130F] text-[#F5F4F0] py-3.5 text-[15px] font-medium hover:bg-[#D6291E] transition-colors">
                  Enviar mensaje
                </button>
                <p className="mono text-[10px] text-[#B0ADA2]">Respuesta en menos de 48 horas</p>
              </form>
            )}
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}
