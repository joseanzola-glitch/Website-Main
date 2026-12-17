
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { PhoneIcon, MailIcon } from '../components/Icons'

export const Route = createFileRoute('/es/seller-valuation')({
  component: SellerValuation,
  head: () => ({
    meta: [
      { title: 'Valoración de Propiedad | Jose Anzola Compass Real Estate' },
      {
        name: 'description',
        content: 'Descubra cuánto podría valer su propiedad en Miami. Solicite un análisis gratuito del valor de su vivienda con Jose Anzola.',
      },
    ],
  }),
})

const PHONE_DISPLAY = '(305) 904-5613'
const PHONE_TEL = '+13059045613'
const EMAIL = 'jose.anzola@compass.com'

const TESTIMONIALS: { quote: string; name: string; role: string }[] = [
  {
    quote:
      'El equipo es increíble. Vendieron mis propiedades en tiempo récord e hicieron que todo el proceso fuera muy sencillo. Muchas gracias por todo.',
    name: 'Alfredo Schael',
    role: 'Vendedor',
  },
]

const inputClass =
  'w-full px-4 py-3.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30 text-base'
const labelClass = 'block text-sm font-semibold text-luxury-700 mb-1'

function ContactLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm font-medium text-luxury-700 ${className}`}>
      <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-gold-600">
        <PhoneIcon className="w-4 h-4 text-gold-600" />
        <span>{PHONE_DISPLAY}</span>
      </a>
      <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-gold-600">
        <MailIcon className="w-4 h-4 text-gold-600" />
        <span>{EMAIL}</span>
      </a>
    </div>
  )
}

function SellerValuation() {
  const [step, setStep] = useState<1 | 2>(1)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')
  const [source, setSource] = useState('')
  const [f, setF] = useState({ address: '', name: '', phone: '', email: '' })

  useEffect(() => {
    setSource(window.location.search)
  }, [])

  const update = (key: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setF({ ...f, [key]: e.target.value })
    if (error) setError('')
  }

  const goToStep2 = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!f.phone.trim() && !f.email.trim()) {
      setError('Ingrese un número de teléfono o correo electrónico para que Jose pueda comunicarse con usted.')
      return
    }
    setError('')
    setStatus('sending')

    const bot =
      (e.currentTarget.elements.namedItem('bot-field') as HTMLInputElement)?.value || ''
    const params = new URLSearchParams({
      'form-name': 'seller-valuation',
      'bot-field': bot,
      address: f.address,
      name: f.name,
      phone: f.phone,
      email: f.email,
      source,
    })

    try {
      const doFetch = (window as any).__netlifyFetch || fetch
      const res: Response = await doFetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      })
      if (!res.ok) throw new Error(`Form submit failed: ${res.status}`)

      try {
        ;(window as any).oaiq?.('measure', 'lead_created', { type: 'customer_action' })
      } catch {}
      try {
        ;(window as any).gtag?.('event', 'seller_valuation_lead')
      } catch {}
      setStatus('done')
    } catch (err) {
      console.error(err)
      setStatus('idle')
      setError(`No pudimos enviar su solicitud. Llame o envíe un mensaje de texto a Jose al ${PHONE_DISPLAY}.`)
    }
  }

  return (
    <div className="bg-white text-luxury-950 pb-24 md:pb-0">
      <main className="max-w-xl mx-auto px-5 pt-12 pb-12">

        {/* Formulario estático oculto para que Netlify detecte los campos */}
        <form name="seller-valuation" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="seller-valuation" />
          <input type="text" name="bot-field" />
          <input type="text" name="address" />
          <input type="text" name="name" />
          <input type="tel" name="phone" />
          <input type="email" name="email" />
          <input type="text" name="source" />
        </form>

        <section
          className="mb-10 md:w-[56rem] md:max-w-[calc(100vw-2.5rem)] md:relative md:left-1/2 md:-translate-x-1/2"
          aria-label="Testimonios de clientes"
        >
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative overflow-hidden rounded-2xl border-2 border-gold-400 bg-gradient-to-br from-white to-gold-400/15 p-7 md:p-9 shadow-xl mb-4"
            >
              <span
                aria-hidden="true"
                className="absolute -top-2 right-5 font-serif text-9xl leading-none text-gold-400/30 select-none"
              >
                “
              </span>
              <div className="text-gold-500 text-3xl tracking-widest text-center" role="img" aria-label="5 de 5 estrellas">
                <span aria-hidden="true">★★★★★</span>
              </div>
              <blockquote className="mt-4 italic font-medium text-luxury-900 text-lg md:text-2xl leading-relaxed text-center">
                "{t.quote}"
              </blockquote>
            </figure>
          ))}
        </section>

        <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-center">
          ¿Cuánto podría valer su propiedad en Miami?
        </h1>
        <p className="mt-4 text-lg text-luxury-600 text-center font-light leading-relaxed">
          Reciba un análisis del valor de su propiedad de Jose, agente local de Compass. Es gratis, toma menos de un minuto y no implica ningún compromiso.
        </p>

        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8">
          {status === 'done' ? (
            <div className="text-center py-4" role="status">
              <div className="w-12 h-12 bg-gold-400/20 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                ✓
              </div>
              <h2 className="font-serif text-2xl font-bold mb-2">Solicitud recibida</h2>
              <p className="text-luxury-600 mb-6">
                Jose revisará su propiedad y se comunicará personalmente con usted.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="px-5 py-3 rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 font-semibold text-sm"
                >
                  Llamar a Jose ahora
                </a>
                <a
                  href={`sms:${PHONE_TEL}`}
                  className="px-5 py-3 rounded-lg border border-slate-300 bg-white font-semibold text-sm"
                >
                  Enviar mensaje a Jose
                </a>
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={goToStep2} className="space-y-4">
              <div>
                <label htmlFor="address" className={labelClass}>
                  Dirección de la propiedad
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  autoComplete="street-address"
                  value={f.address}
                  onChange={update('address')}
                  placeholder="123 Main St, Miami, FL 33133"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gold-500 to-gold-400 font-semibold py-4 rounded-lg text-base hover:opacity-95 cursor-pointer"
              >
                Obtener el valor de mi propiedad
              </button>
              <p className="text-center text-sm text-luxury-600">Paso 1 de 2</p>
            </form>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <p className="hidden">
                <label>
                  No complete este campo si es una persona: <input name="bot-field" />
                </label>
              </p>

              <div className="flex items-center justify-between text-sm">
                <span className="text-luxury-600 truncate">{f.address}</span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-gold-600 font-semibold shrink-0 ml-3 cursor-pointer"
                >
                  Cambiar
                </button>
              </div>

              <div>
                <label htmlFor="name" className={labelClass}>
                  Su nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={f.name}
                  onChange={update('name')}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Teléfono
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={f.phone}
                  onChange={update('phone')}
                  placeholder={PHONE_DISPLAY}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Correo electrónico <span className="font-normal text-luxury-500">(se requiere teléfono o correo electrónico)</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={f.email}
                  onChange={update('email')}
                  placeholder="nombre@ejemplo.com"
                  className={inputClass}
                />
              </div>

              <p role="alert" aria-live="polite" className="text-red-600 text-sm font-medium empty:hidden">
                {error}
              </p>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-gradient-to-r from-gold-500 to-gold-400 font-semibold py-4 rounded-lg text-base hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {status === 'sending' ? 'Enviando…' : 'Enviar mi solicitud'}
              </button>

              <p className="text-xs text-slate-500 leading-normal">
                Al enviar este formulario, usted acepta recibir llamadas o mensajes de texto de Jose Anzola relacionados con su consulta. Pueden aplicarse tarifas de mensajes y datos. Su consentimiento no es una condición para recibir el servicio.
              </p>
            </form>
          )}
        </div>

        <ContactLinks className="mt-6" />

        <ul className="mt-6 space-y-2 text-center text-luxury-700 text-base">
          <li>Un análisis personal de Jose, no una estimación automatizada</li>
          <li>Gratis y sin presión para poner su propiedad a la venta</li>
          <li>Agente local de Compass que atiende Miami y el sur de Florida</li>
        </ul>
      </main>

      {/* Barra fija para llamar o enviar mensajes desde teléfonos */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 p-3 flex gap-3">
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex-1 text-center py-3 rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 font-semibold text-sm"
        >
          Llamar a Jose
        </a>
        <a
          href={`sms:${PHONE_TEL}`}
          className="flex-1 text-center py-3 rounded-lg border border-slate-300 font-semibold text-sm"
        >
          Enviar mensaje
        </a>
      </div>
    </div>
  )
}
