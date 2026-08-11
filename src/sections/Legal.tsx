import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

// ponytail: overlay legal controlado por hash, sin router. Si algún día hay
// más páginas standalone, migrar a react-router.

const ACTUALIZADO = '10 de agosto de 2026'

type Doc = { titulo: string; intro: string; secciones: { h: string; b: ReactNode[] }[] }

const privLink = (
  <a href="#privacidad" className="text-[#D6291E] border-b border-[#D6291E]/40 hover:border-[#D6291E]">
    Política de Privacidad
  </a>
)

const privacidad: Doc = {
  titulo: 'Política de Privacidad',
  intro:
    'En ACIS respetamos tu privacidad y tratamos tus datos personales conforme a la Ley N° 29733, Ley de Protección de Datos Personales, y su Reglamento (Decreto Supremo N° 003-2013-JUS). Este documento explica qué datos recopilamos, con qué finalidad, y cómo puedes ejercer tus derechos.',
  secciones: [
    {
      h: '1. Responsable del tratamiento',
      b: [
        'ACIS S.A.C. (en adelante, «ACIS»), con RUC N° [POR COMPLETAR] y domicilio en [DIRECCIÓN FISCAL, Lima, Perú], es responsable del banco de datos personales «Clientes y prospectos», inscrito ante la Autoridad Nacional de Protección de Datos Personales bajo el código [N° DE REGISTRO / EN TRÁMITE].',
        'Para cualquier asunto relacionado con tus datos personales puedes escribirnos a contacto@acis.pe.',
      ],
    },
    {
      h: '2. Datos que recopilamos',
      b: [
        'A través del formulario de contacto de este sitio recopilamos: nombre, empresa, correo electrónico, número de teléfono y el mensaje o consulta que decidas enviarnos.',
        'No recopilamos datos sensibles. Te pedimos no incluir información sensible (salud, origen racial, opiniones políticas, etc.) en el campo de mensaje.',
      ],
    },
    {
      h: '3. Finalidad del tratamiento',
      b: [
        'Utilizamos tus datos únicamente para: (i) atender y responder tu consulta; (ii) elaborar y enviarte una propuesta de servicios; (iii) contactarte por los medios que nos facilitaste para dar seguimiento comercial; y (iv) gestionar la relación en caso decidas contratarnos.',
        'No utilizaremos tus datos para finalidades distintas a las aquí descritas sin obtener previamente tu consentimiento.',
      ],
    },
    {
      h: '4. Consentimiento',
      b: [
        'Al completar el formulario, marcar la casilla de aceptación y enviarlo, otorgas tu consentimiento libre, previo, expreso, inequívoco e informado para el tratamiento de tus datos personales con las finalidades señaladas, conforme a los artículos 5 y 18 de la Ley N° 29733.',
      ],
    },
    {
      h: '5. Carácter facultativo de los datos',
      b: [
        'Los campos marcados como obligatorios (nombre, correo y mensaje) son necesarios para poder atender tu solicitud. Los demás campos son opcionales. La consecuencia de no proporcionar los datos obligatorios es que no podremos dar respuesta a tu consulta.',
      ],
    },
    {
      h: '6. Plazo de conservación',
      b: [
        'Conservaremos tus datos mientras dure la relación comercial y, luego de finalizada, por el plazo necesario para atender eventuales responsabilidades legales, o hasta que solicites su cancelación. Transcurrido dicho plazo, los datos serán suprimidos.',
      ],
    },
    {
      h: '7. Encargados y transferencias',
      b: [
        'Para prestar el servicio podemos apoyarnos en proveedores tecnológicos (correo electrónico, alojamiento web y gestión de contactos) que actúan como encargados de tratamiento y solo procesan los datos bajo nuestras instrucciones.',
        'Algunos de estos proveedores pueden almacenar información en servidores ubicados fuera del Perú (flujo transfronterizo), en todos los casos con niveles de protección adecuados. No vendemos ni cedemos tus datos a terceros con fines comerciales propios de estos.',
      ],
    },
    {
      h: '8. Medidas de seguridad',
      b: [
        'Aplicamos medidas técnicas, organizativas y legales razonables para proteger tus datos contra pérdida, uso indebido, acceso no autorizado, alteración o divulgación, de acuerdo con la Directiva de Seguridad de la Información aplicable.',
      ],
    },
    {
      h: '9. Tus derechos (ARCO)',
      b: [
        'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, cancelación y oposición, así como revocar el consentimiento otorgado, enviando una solicitud a contacto@acis.pe indicando tu nombre completo, el derecho que deseas ejercer y adjuntando copia de tu documento de identidad.',
        'Atenderemos tu solicitud dentro de los plazos establecidos por la normativa vigente.',
      ],
    },
    {
      h: '10. Reclamos ante la autoridad',
      b: [
        'Si consideras que tus derechos no han sido debidamente atendidos, puedes presentar un reclamo ante la Autoridad Nacional de Protección de Datos Personales, a cargo del Ministerio de Justicia y Derechos Humanos (www.gob.pe/minjus).',
      ],
    },
    {
      h: '11. Cambios en esta política',
      b: [
        `Podemos actualizar esta política para reflejar cambios normativos o de nuestros servicios. La versión vigente será siempre la publicada en este sitio. Última actualización: ${ACTUALIZADO}.`,
      ],
    },
  ],
}

const terminos: Doc = {
  titulo: 'Términos y Condiciones',
  intro:
    'El acceso y uso de este sitio web implica la aceptación de los presentes Términos y Condiciones. Si no estás de acuerdo con ellos, te pedimos no utilizar el sitio.',
  secciones: [
    {
      h: '1. Titular del sitio',
      b: [
        'Este sitio web es operado por ACIS S.A.C., con RUC N° [POR COMPLETAR] y domicilio en [DIRECCIÓN FISCAL, Lima, Perú]. Correo de contacto: contacto@acis.pe.',
      ],
    },
    {
      h: '2. Objeto',
      b: [
        'El sitio tiene carácter informativo: presenta los servicios de ACIS y permite a los interesados solicitar contacto. La información aquí publicada no constituye una oferta contractual vinculante, salvo que se formalice mediante una propuesta o contrato específico.',
      ],
    },
    {
      h: '3. Propiedad intelectual',
      b: [
        'La marca «ACIS», los logotipos, textos, diseños, código fuente y demás contenidos del sitio son propiedad de ACIS o de sus titulares y están protegidos por la normativa de propiedad intelectual. Queda prohibida su reproducción, distribución o modificación sin autorización previa y por escrito.',
      ],
    },
    {
      h: '4. Uso del sitio',
      b: [
        'Te comprometes a utilizar el sitio de forma lícita y a no realizar actividades que puedan dañarlo, sobrecargarlo, inutilizarlo o afectar su normal funcionamiento, ni intentar acceder a áreas restringidas o a datos de terceros.',
      ],
    },
    {
      h: '5. Enlaces de terceros',
      b: [
        'El sitio puede contener enlaces a páginas de terceros. ACIS no controla ni se responsabiliza por el contenido, las políticas o las prácticas de dichos sitios.',
      ],
    },
    {
      h: '6. Disponibilidad',
      b: [
        'ACIS procura mantener el sitio disponible y actualizado, pero no garantiza su funcionamiento ininterrumpido ni libre de errores, y podrá suspenderlo o modificarlo total o parcialmente sin previo aviso.',
      ],
    },
    {
      h: '7. Limitación de responsabilidad',
      b: [
        'En la medida permitida por la ley, ACIS no será responsable por daños derivados del uso o la imposibilidad de uso del sitio, ni por decisiones tomadas con base en la información aquí publicada.',
      ],
    },
    {
      h: '8. Protección de datos personales',
      b: [<>El tratamiento de los datos que nos facilites se rige por nuestra {privLink}, que forma parte integrante de estos Términos y Condiciones.</>],
    },
    {
      h: '9. Ley aplicable y jurisdicción',
      b: [
        'Estos Términos y Condiciones se rigen por las leyes de la República del Perú. Cualquier controversia se someterá a la competencia de los jueces y tribunales del distrito judicial de Lima.',
      ],
    },
    {
      h: '10. Modificaciones',
      b: [
        `ACIS podrá modificar estos Términos y Condiciones en cualquier momento. La versión vigente será la publicada en este sitio. Última actualización: ${ACTUALIZADO}.`,
      ],
    },
  ],
}

const docs: Record<string, Doc> = { privacidad, terminos }

function hashDoc(): string | null {
  const h = window.location.hash.replace('#', '')
  return docs[h] ? h : null
}

export function Legal() {
  const [key, setKey] = useState<string | null>(hashDoc())

  useEffect(() => {
    const onHash = () => setKey(hashDoc())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.body.style.overflow = key ? 'hidden' : ''
    if (key) window.scrollTo(0, 0)
  }, [key])

  if (!key) return null
  const doc = docs[key]

  const close = () => {
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setKey(null)
  }

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#F5F4F0]">
      <div className="sticky top-0 bg-[#F5F4F0]/90 backdrop-blur border-b border-[#E1DFD7]">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-[#14130F] text-[18px] tracking-[0.1em] flex items-center gap-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            ACIS<span className="w-1.5 h-1.5 bg-[#D6291E] rounded-full mb-2" />
          </span>
          <button onClick={close} className="mono text-[11px] text-[#14130F] border-b border-[#14130F] pb-0.5 hover:text-[#D6291E] hover:border-[#D6291E] transition-colors">
            Cerrar
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-14">
        <span className="mono text-[10px] text-[#B0ADA2]">Documento legal</span>
        <h1 className="display mt-3" style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}>
          {doc.titulo}<span className="accent">.</span>
        </h1>
        <p className="mono text-[10px] text-[#B0ADA2] mt-3">Última actualización: {ACTUALIZADO}</p>

        <p className="mt-8 text-[15px] text-[#3A3934]" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}>
          {doc.intro}
        </p>

        <div className="mt-10 flex flex-col gap-9">
          {doc.secciones.map((s) => (
            <div key={s.h}>
              <h2 className="text-[17px] text-[#14130F] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>{s.h}</h2>
              {s.b.map((p, i) => (
                <p key={i} className="text-[14.5px] text-[#55534B] mb-2.5" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}>{p}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#E1DFD7] flex items-center justify-between">
          <a href={key === 'privacidad' ? '#terminos' : '#privacidad'} className="mono text-[11px] text-[#14130F] border-b border-[#14130F] pb-0.5 hover:text-[#D6291E] hover:border-[#D6291E] transition-colors">
            Ver {key === 'privacidad' ? 'Términos y Condiciones' : 'Política de Privacidad'}
          </a>
          <button onClick={close} className="mono text-[11px] text-[#8C897E] hover:text-[#D6291E] transition-colors">
            Volver al sitio
          </button>
        </div>
      </div>
    </div>
  )
}
