import { useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { CheckIcon } from './Icons'
import { PRIVACY_POLICY_URL, TERMS_URL } from '../lib/legal'
import { getLanguageInfo } from '../lib/language'

/*
  LANGUAGE SUPPORT
  On pages whose address starts with /es the forms show Spanish text.
  On every other page they show English, exactly as before.

  IMPORTANT: what the form SENDS to Netlify does not change.
  - The field names (name, email, phone, interest, message...) stay the same.
  - Drop-down choices are still sent in English (for example "Selling a home"),
    even when the visitor sees them in Spanish.
  So your Netlify form, notifications and tracking keep working as before.

  The text-message consent paragraph and the small privacy note under the
  button are intentionally left in English (see notes below).
*/
const FORM_TEXT = {
  en: {
    fullName: 'Full Name *',
    email: 'Email *',
    phone: 'Phone',
    phoneRequired: 'Phone *',
    interest: "I'm interested in",
    general: 'General inquiry',
    selling: 'Selling a home',
    buying: 'Buying a home',
    investing: 'Investment properties',
    message: 'Message *',
    messagePlaceholder: 'Tell me about your real estate goals...',
    send: 'Send Message',
    sending: 'Sending...',
    successTitle: 'Message Received',
    successBody: 'Jose will be in touch within 24 hours. Expect a thoughtful, tailored response.',
    property: 'Property Address or MLS # *',
    date: 'Preferred Date',
    timeOfDay: 'Time of Day',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    weekend: 'Weekend',
    notes: 'Notes',
    notesPlaceholder: "Anything specific you'd like me to highlight during the showing?",
    request: 'Request Showing',
    requesting: 'Requesting...',
    showingTitle: 'Showing Requested',
    showingBody: 'Jose will confirm your showing time and property access shortly.',
  },
  es: {
    fullName: 'Nombre Completo *',
    email: 'Correo Electrónico *',
    phone: 'Teléfono',
    phoneRequired: 'Teléfono *',
    interest: 'Me interesa',
    general: 'Consulta general',
    selling: 'Vender una casa',
    buying: 'Comprar una casa',
    investing: 'Propiedades de inversión',
    message: 'Mensaje *',
    messagePlaceholder: 'Cuénteme sobre sus metas inmobiliarias...',
    send: 'Enviar Mensaje',
    sending: 'Enviando...',
    successTitle: 'Mensaje Recibido',
    successBody: 'Jose se pondrá en contacto con usted en un plazo de 24 horas. Espere una respuesta atenta y personalizada.',
    property: 'Dirección de la Propiedad o # MLS *',
    date: 'Fecha Preferida',
    timeOfDay: 'Hora del Día',
    morning: 'Mañana',
    afternoon: 'Tarde',
    evening: 'Noche',
    weekend: 'Fin de semana',
    notes: 'Notas',
    notesPlaceholder: '¿Algo específico que desee que destaque durante la visita?',
    request: 'Solicitar Visita',
    requesting: 'Solicitando...',
    showingTitle: 'Visita Solicitada',
    showingBody: 'Jose confirmará la hora de su visita y el acceso a la propiedad en breve.',
  },
}

/*
  Spanish submissions get one extra line added at the end of the visitor's
  message, so Jose knows to reply in Spanish. English submissions are not changed.
  To turn this off, change the function body to:  return text
*/
function withLanguageNote(text: string, lang: 'en' | 'es') {
  if (lang !== 'es') return text
  const note = '[Submitted from the Spanish page - please reply in Spanish]'
  return text ? `${text}\n\n${note}` : note
}

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

async function submitForm(formName: string, data: Record<string, string>) {
  const res = await fetch('/__forms.html', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encode({ 'form-name': formName, ...data }),
  })
  return res.ok
}

function SuccessMessage({ title, body }: { title: string; body: string }) {
  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-500/20 flex items-center justify-center">
        <CheckIcon className="w-8 h-8 text-gold-600" />
      </div>
      <h3 className="font-serif text-2xl text-luxury-950 mb-3">{title}</h3>
      <p className="text-luxury-600 max-w-sm mx-auto">{body}</p>
    </div>
  )
}

const inputClasses =
  'w-full px-5 py-4 bg-luxury-950/5 border border-luxury-950/10 text-luxury-950 placeholder-luxury-300 rounded-lg focus:outline-none focus:border-gold-400 focus:bg-luxury-950/5 transition-all duration-300 text-sm'

const labelClasses =
  'block text-xs font-medium text-luxury-600 mb-2 uppercase tracking-wider'

const inputLightClasses =
  'w-full px-5 py-4 bg-white border border-luxury-100 text-luxury-900 placeholder-luxury-300 rounded-lg focus:outline-none focus:border-gold-500 transition-all duration-300 text-sm'

const labelLightClasses =
  'block text-xs font-medium text-luxury-500 mb-2 uppercase tracking-wider'

/*
  NOTE: the text-message (SMS) consent paragraph below is intentionally
  still in English. This is legal wording that usually has to match what was
  approved when text messaging was registered. Confirm with Compass / whoever
  handles that approval before translating it.
*/
function SmsConsentCheckbox({
  checked,
  onChange,
  required,
  isLight,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  required: boolean
  isLight: boolean
}) {
  const linkClasses = 'underline underline-offset-2 text-gold-600 hover:text-gold-500 transition-colors duration-300'

  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        name="consent"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        aria-required={required}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-gold-500"
      />
      <span className={`${isLight ? 'text-luxury-500' : 'text-luxury-400'} text-xs leading-relaxed`}>
        By checking this box, I agree to receive text messages (SMS/MMS)
        from Jose Anzola at Compass about my real estate inquiry,
        appointments, showing reminders, and requested property updates.
        Messages may be automated. Consent is not a condition of purchase
        or receiving real estate services. Message frequency varies.
        Message and data rates may apply. Reply STOP to unsubscribe
        or HELP for assistance. Read our{' '}
        <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className={linkClasses}>
          Privacy Policy
        </a>{' '}
        and{' '}
        <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className={linkClasses}>
          Terms of Service
        </a>
        .
      </span>
    </label>
  )
}

export function ContactForm({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const isLight = theme === 'light'
  const inp = isLight ? inputLightClasses : inputClasses
  const lab = isLight ? labelLightClasses : labelClasses

  const { pathname } = useLocation()
  const { lang } = getLanguageInfo(pathname)
  const t = FORM_TEXT[lang]

  const [fields, setFields] = useState({ name: '', email: '', phone: '', interest: 'General inquiry', message: '' })
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const ok = await submitForm('contact', {
      ...fields,
      message: withLanguageNote(fields.message, lang),
      consent: consent ? 'Yes' : 'No',
    })
    setLoading(false)
    // GA4: contact form lead (only when the submission was accepted)
    if (ok) {
      try {
        ;(window as any).gtag?.('event', 'contact_form_lead')
      } catch {}
    }
    setSubmitted(true)
  }

  if (submitted) {
    return <SuccessMessage title={t.successTitle} body={t.successBody} />
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don't fill this: <input name="bot-field" />
        </label>
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={lab}>{t.fullName}</label>
          <input type="text" name="name" value={fields.name} onChange={handleChange} required className={inp} />
        </div>
        <div>
          <label className={lab}>{t.email}</label>
          <input type="email" name="email" value={fields.email} onChange={handleChange} required className={inp} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={lab}>{t.phone}</label>
          <input type="tel" name="phone" value={fields.phone} onChange={handleChange} placeholder="(305) 000-0000" className={inp} />
        </div>
        <div>
          <label className={lab}>{t.interest}</label>
          <select name="interest" value={fields.interest} onChange={handleChange} className={inp}>
            <option value="General inquiry">{t.general}</option>
            <option value="Selling a home">{t.selling}</option>
            <option value="Buying a home">{t.buying}</option>
            <option value="Investment properties">{t.investing}</option>
          </select>
        </div>
      </div>
      <div>
        <label className={lab}>{t.message}</label>
        <textarea
          name="message"
          value={fields.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder={t.messagePlaceholder}
          className={`${inp} resize-none`}
        />
      </div>
      <SmsConsentCheckbox checked={consent} onChange={setConsent} required={false} isLight={isLight} />
      <button type="submit" disabled={loading} className="btn-gold w-full py-4 rounded-lg text-base tracking-wide cursor-pointer disabled:opacity-60">
        {loading ? t.sending : t.send}
      </button>
      {/* Intentionally left in English, same reason as the consent paragraph above */}
      <p className={`${isLight ? 'text-luxury-400' : 'text-luxury-400'} text-xs text-center`}>
Your mobile information and SMS consent will not be shared with
third parties or affiliates for marketing or promotional purposes.
      </p>
    </form>
  )
}

export function ShowingForm({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const isLight = theme === 'light'
  const inp = isLight ? inputLightClasses : inputClasses
  const lab = isLight ? labelLightClasses : labelClasses

  const { pathname } = useLocation()
  const { lang } = getLanguageInfo(pathname)
  const t = FORM_TEXT[lang]

  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    property: '',
    date: '',
    time: 'Morning',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [consent, setConsent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await submitForm('schedule-showing', {
      ...fields,
      notes: withLanguageNote(fields.notes, lang),
      consent: consent ? 'Yes' : 'No',
    })
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return <SuccessMessage title={t.showingTitle} body={t.showingBody} />
  }

  return (
    <form
      name="schedule-showing"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="schedule-showing" />
      <p className="hidden">
        <label>
          Don't fill this: <input name="bot-field" />
        </label>
      </p>
      <div>
        <label className={lab}>{t.property}</label>
        <input type="text" name="property" value={fields.property} onChange={handleChange} required className={inp} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lab}>{t.date}</label>
          <input type="date" name="date" value={fields.date} onChange={handleChange} className={inp} />
        </div>
        <div>
          <label className={lab}>{t.timeOfDay}</label>
          <select name="time" value={fields.time} onChange={handleChange} className={inp}>
            <option value="Morning">{t.morning}</option>
            <option value="Afternoon">{t.afternoon}</option>
            <option value="Evening">{t.evening}</option>
            <option value="Weekend">{t.weekend}</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={lab}>{t.fullName}</label>
          <input type="text" name="name" value={fields.name} onChange={handleChange} required className={inp} />
        </div>
        <div>
          <label className={lab}>{t.email}</label>
          <input type="email" name="email" value={fields.email} onChange={handleChange} required className={inp} />
        </div>
      </div>
      <div>
        <label className={lab}>{t.phoneRequired}</label>
        <input type="tel" name="phone" value={fields.phone} onChange={handleChange} required className={inp} />
      </div>
      <div>
        <label className={lab}>{t.notes}</label>
        <textarea
          name="notes"
          value={fields.notes}
          onChange={handleChange}
          rows={3}
          placeholder={t.notesPlaceholder}
          className={`${inp} resize-none`}
        />
      </div>
      <SmsConsentCheckbox checked={consent} onChange={setConsent} required={false} isLight={isLight} />
      <button type="submit" disabled={loading} className="btn-gold w-full py-4 rounded-lg text-base tracking-wide cursor-pointer disabled:opacity-60">
        {loading ? t.requesting : t.request}
      </button>
    </form>
  )
}
