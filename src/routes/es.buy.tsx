import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import {
  ArrowRightIcon,
  CalculatorIcon,
  CheckIcon,
} from '../components/Icons'
import { ShowingForm } from '../components/Forms'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/buy')({
  component: BuyEs,
  head: () => ({
    meta: [
      { title: 'Compre una Casa en Miami | Jose Anzola Compass' },
      {
        name: 'description',
        content: 'Compre una casa en Miami o en el sur de Florida con Jose Anzola, Compass. Asesoría experta, acceso privado y un proceso de compra inteligente.',
      },
    ],
  }),
})

function BuyEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Compradores</div>
          <div className="gold-divider mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-[1.05]">
            Encuentre la casa ideal en Miami —<br />
            <span className="text-gradient-gold">con un defensor que reconoce el valor.</span>
          </h1>
          <p className="text-luxury-600 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Desde el acceso a propiedades fuera del mercado hasta ofertas estratégicas, Jose representa
            a compradores en el segmento de más de $700,000 en Miami y el sur de Florida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={pageLink('/listings', 'es')} className="btn-gold px-8 py-4 rounded-lg text-base">
              Explorar Propiedades
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
            <Link to={pageLink('/contact', 'es')} className="btn-gold-outline px-8 py-4 rounded-lg text-base">
              Agende una Consulta
            </Link>
          </div>
        </div>
      </section>

      {/* Buyer process */}
      <section className="bg-ivory-50 py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">El Proceso de Compra</div>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-950 mb-4 leading-tight">
              Cinco pasos hasta tener las llaves en mano.
            </h2>
          </div>
          <div className="grid md:grid-cols-5 gap-4 lg:gap-6">
            {[
              { num: '01', title: 'Encuentre a su agente', body: 'Una consulta para alinear metas, plazos, presupuesto y lista de deseos.' },
              { num: '02', title: 'Obtenga la preaprobación', body: 'Con el financiamiento listo, estará preparado para actuar cuando aparezca la casa ideal.' },
              { num: '03', title: 'Busque propiedades', body: 'Búsqueda personalizada en el MLS y fuera del mercado, con visitas privadas en todo Miami.' },
              { num: '04', title: 'Presente su oferta', body: 'Una oferta estratégica adaptada a las condiciones del mercado, con la negociación de su lado.' },
              { num: '05', title: 'Cierre', body: 'Inspección, tasación y contingencias gestionadas, hasta tener las llaves en mano.' },
            ].map((s) => (
              <div key={s.num} className="luxury-card rounded-2xl p-6 lg:p-7">
                <div className="step-number mb-4 text-3xl">{s.num}</div>
                <h3 className="font-serif text-lg font-bold text-luxury-950 mb-2">{s.title}</h3>
                <p className="text-luxury-500 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools (Mortgage) */}
      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <MortgageCalculatorEs />
        </div>
      </section>

      {/* Schedule showing */}
      <section className="ivory-bg py-20 md:py-28 px-6 text-luxury-900">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Véala en Persona</div>
            <div className="gold-divider mb-6" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Agende una visita.
            </h2>
            <p className="text-luxury-500 text-lg leading-relaxed mb-6">
              Envíe la dirección o el número de MLS y un horario preferido. Jose confirmará el
              acceso y recorrerá la casa con usted.
            </p>
            <ul className="space-y-3 text-luxury-700">
              {['Recorrido privado acompañado por el agente', 'Pros, contras y lectura del precio, con total honestidad', 'Sin presión de ventas, nunca'].map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="ivory-card rounded-2xl p-8 lg:p-10">
            <h3 className="font-serif text-xl font-bold mb-2">Solicite una Visita</h3>
            <p className="text-luxury-500 text-sm mb-6">Normalmente se confirma en cuestión de horas.</p>
            <ShowingForm theme="light" />
          </div>
        </div>
      </section>
    </div>
  )
}

function MortgageCalculatorEs() {
  const [price, setPrice] = useState(1000000)
  const [down, setDown] = useState(20)
  const [rate, setRate] = useState(6.5)
  const [term, setTerm] = useState(30)

  const loan = price - (price * down) / 100
  const monthlyRate = rate / 100 / 12
  const n = term * 12
  const payment = monthlyRate === 0
    ? loan / n
    : (loan * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)

  return (
    <div className="luxury-card rounded-2xl p-8 lg:p-10">
      <div className="w-12 h-12 rounded-xl bg-gold-400/10 flex items-center justify-center text-gold-600 mb-5">
        <CalculatorIcon className="w-6 h-6" />
      </div>
      <h3 className="font-serif text-2xl font-bold text-luxury-950 mb-3">Calculadora de Hipoteca</h3>
      <p className="text-luxury-500 text-sm mb-6">
        Una estimación rápida de su pago mensual. Para cifras exactas, lo conectaré con un prestamista de confianza.
      </p>

      <div className="space-y-5 mb-6">
        <div>
          <div className="flex justify-between text-xs text-luxury-600 mb-2">
            <span className="uppercase tracking-wider">Precio de la Casa</span>
            <span className="text-gold-600 font-semibold">${price.toLocaleString()}</span>
          </div>
          <input type="range" min={300000} max={5000000} step={25000} value={price} onChange={(e) => setPrice(+e.target.value)} className="w-full accent-gold-400" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-luxury-600 mb-2">
            <span className="uppercase tracking-wider">Pago Inicial</span>
            <span className="text-gold-600 font-semibold">{down}%</span>
          </div>
          <input type="range" min={5} max={50} value={down} onChange={(e) => setDown(+e.target.value)} className="w-full accent-gold-400" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-luxury-600 mb-2">
            <span className="uppercase tracking-wider">Tasa de Interés</span>
            <span className="text-gold-600 font-semibold">{rate.toFixed(2)}%</span>
          </div>
          <input type="range" min={3} max={10} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full accent-gold-400" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-luxury-600 mb-2">
            <span className="uppercase tracking-wider">Plazo</span>
            <span className="text-gold-600 font-semibold">{term} años</span>
          </div>
          <select value={term} onChange={(e) => setTerm(+e.target.value)} className="w-full px-4 py-3 bg-luxury-950/5 border border-luxury-950/10 text-luxury-950 rounded-lg text-sm focus:outline-none focus:border-gold-400">
            {[15, 20, 30].map((t) => <option key={t} value={t}>{t} años</option>)}
          </select>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gold-400/20 to-gold-500/5 border border-gold-400/30 rounded-xl p-5 text-center">
        <div className="text-luxury-500 text-xs uppercase tracking-[0.15em] mb-1">Pago Mensual Estimado</div>
        <div className="font-serif text-3xl font-bold text-gradient-gold">
          ${Math.round(payment).toLocaleString()}<span className="text-luxury-500 text-lg font-normal">/mes</span>
        </div>
        <div className="text-luxury-400 text-xs mt-2">Solo capital e intereses. No incluye impuestos, seguro ni cuotas de HOA.</div>
      </div>
    </div>
  )
}
