import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRightIcon,
  CheckIcon,
  HomeIcon,
  PhoneIcon,
  CalendarIcon,
} from '../components/Icons'
import { ContactForm } from '../components/Forms'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/sell')({
  component: SellEs,
  head: () => ({
    meta: [
      { title: 'Venda su Casa en Miami al Mejor Precio | Jose Anzola, Compass' },
      {
        name: 'description',
        content:
          '¿Vende en Miami o en el sur de Florida? Jose Anzola de Compass combina precios basados en datos, marketing sólido y negociación firme para ayudarle a obtener más.',
      },
      {
        property: 'og:title',
        content: 'Venda su Casa en Miami al Mejor Precio | Jose Anzola, Compass',
      },
      {
        property: 'og:description',
        content:
          '¿Vende en Miami o en el sur de Florida? Jose Anzola de Compass combina precios basados en datos, marketing sólido y negociación firme para ayudarle a obtener más.',
      },
    ],
  }),
})

function SellEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Vendedores</div>
            <div className="gold-divider mb-6" />
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-[1.05]">
              Venda al mejor precio.
              <span className="block text-gradient-gold mt-2">Con una estrategia hecha para ganar.</span>
            </h1>
            <p className="text-luxury-600 text-lg leading-relaxed mb-8">
              Vender en Miami es, en partes iguales, preparación, precio y presentación. Jose combina
              comparables en tiempo real, datos de demanda hiperlocales y ojo de inversionista para
              posicionar su casa y lograr el mejor resultado posible, y negocia con firmeza para que
              usted reciba el mayor beneficio neto al cierre.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                'Estrategia de precio basada en datos',
                'Compass Concierge: mejoras previas a la venta sin costo inicial',
                'Pre-marketing Private Exclusive para medir la demanda',
                'Lanzamiento de marketing completo: contenido profesional, impresos, publicidad pagada y open houses',
                'Informes semanales y negociación agresiva',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-3 h-3 text-gold-600" />
                  </span>
                  <span className="text-luxury-700">{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+13059045613" className="btn-gold-outline px-6 py-3 rounded-lg text-sm">
                <PhoneIcon className="w-4 h-4 mr-2" />
                Llamar al (305) 904-5613
              </a>
              <a
                href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold hidden sm:inline-block px-5 py-2.5 rounded-lg text-sm"
              >
                Agende una cita
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <div className="luxury-card rounded-2xl p-7 lg:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center text-gold-600">
                  <HomeIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-luxury-950">Hable con Jose</h2>
                  <p className="text-luxury-400 text-xs">Cuénteme sobre su casa. Sin compromiso.</p>
                </div>
              </div>
              <ContactForm theme="light" />
            </div>
          </div>
        </div>
      </section>

      {/* Seller process */}
      <section className="ivory-bg py-20 md:py-28 px-6 text-luxury-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">El Proceso de Venta</div>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Tres fases. Un camino claro hacia el cierre.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                num: '01',
                phase: 'Antes del Mercado',
                desc: 'Todo lo que sucede antes de salir al mercado.',
                steps: [
                  'Sesión de estrategia y plan de precio',
                  'Preparación recomendada: reparaciones, staging y fotografía profesional',
                  'Contrato de listado y plan de lanzamiento',
                  'Financiamiento de Compass Concierge si lo desea',
                ],
              },
              {
                num: '02',
                phase: 'En el Mercado',
                desc: 'Exposición, interés, ofertas.',
                steps: [
                  'Lanzamiento preliminar Compass Private Exclusive',
                  'Lanzamiento completo en el MLS y sindicación',
                  'Open houses y recorridos para agentes',
                  'Informes semanales con comentarios y métricas',
                ],
              },
              {
                num: '03',
                phase: 'Cierre',
                desc: 'De la oferta a la entrega de llaves.',
                steps: [
                  'Revisión de ofertas y estrategia de contraofertas',
                  'Gestión del cronograma del contrato al cierre',
                  'Manejo de inspecciones, tasación y contingencias',
                  'Cierre limpio, llaves entregadas',
                ],
              },
            ].map((p) => (
              <div key={p.phase} className="ivory-card rounded-2xl p-8">
                <div className="step-number mb-4">{p.num}</div>
                <h3 className="font-serif text-2xl font-bold mb-2">{p.phase}</h3>
                <p className="text-luxury-500 text-sm mb-5">{p.desc}</p>
                <ul className="space-y-2.5">
                  {p.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-luxury-700 text-sm">
                      <CheckIcon className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-ivory-100 border-y border-luxury-950/10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '98%', label: 'Relación precio de lista / precio de venta' },
            { value: '22', label: 'Promedio de días en el mercado' },
            { value: '$100M+', label: 'Volumen de ventas' },
            { value: '240+', label: 'Casas cerradas' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-gradient-gold text-3xl md:text-4xl font-serif font-bold mb-2">{s.value}</div>
              <div className="text-luxury-500 text-xs font-medium uppercase tracking-[0.15em]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Seller proof: reviews + recent sales */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Resultados para Vendedores</div>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-950 leading-tight">
              Lo que dicen los vendedores y lo que se vendió.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-10">
            {[
              {
                text: 'The team is incredible. They sold my properties in record time, and they made the entire process super easy. Thank you for everything.',
                name: 'Alfredo Schael',
                role: 'Seller',
              },
              {
                text: 'Jose and Krystyna did an excellent job during the sales process of our property in the prestigious Coral Ridge section of Fort Lauderdale. They assisted us step by step and helped us overcome many hurdles successfully. They were always available and very responsive. We felt supported and educated throughout the process. We are very pleased and highly recommend their team.',
                name: 'Elfie Wagner',
                role: 'Seller, Coral Ridge',
              },
            ].map((t) => (
              <div key={t.name} className="luxury-card rounded-2xl p-8">
                <p className="text-luxury-600 leading-relaxed mb-6 text-sm italic">"{t.text}"</p>
                <div className="text-luxury-950 font-semibold text-sm">{t.name}</div>
                <div className="text-luxury-400 text-xs">{t.role}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
            {[
              { area: 'Silver Bluff', address: '1930 SW 25th St', price: '$2,320,000' },
              { area: 'Hollywood Beach', address: '2711 S Ocean Dr, Unit 1202', price: '$2,300,000' },
              { area: 'Biscayne Park', address: '835 NE 120th St', price: '$2,250,000' },
            ].map((s) => (
              <div key={s.address} className="luxury-card rounded-2xl p-6 text-center">
                <div className="text-gold-600 text-[10px] font-bold uppercase tracking-widest mb-2">Vendida · {s.area}</div>
                <div className="font-serif text-2xl font-bold text-luxury-950 mb-1">{s.price}</div>
                <div className="text-luxury-500 text-sm">{s.address}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to={pageLink('/listings', 'es')} className="btn-gold-outline px-8 py-4 rounded-lg text-base">
              Ver Todas las Casas Vendidas
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Helpful reading: articles (the articles themselves are still in English) */}
      <section className="py-20 px-6 bg-ivory-100 border-y border-luxury-950/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Lecturas Útiles</div>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-950 leading-tight">
              ¿Piensa vender? Comience aquí.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {[
              {
                link: '/articles/what-is-my-home-worth-in-miami-dade',
                photo: '/articlephoto1.jpg',
                alt: 'Casa en Miami-Dade con un letrero de venta',
                label: 'Guía para Vendedores',
                title: 'What Is My Home Worth in Miami-Dade? 5 Ways to Find Out',
                preview:
                  'Online estimates are a start, but they cannot see inside your home. Here are five ways to find out what your home is really worth.',
              },
              {
                link: '/articles/best-time-to-sell-a-home-in-south-florida',
                photo: '/articlephoto2.jpg',
                alt: 'Casa del sur de Florida en un soleado día de invierno',
                label: 'Momento del Mercado',
                title: 'Best Time to Sell a Home in South Florida: Does Winter Help?',
                preview:
                  'Winter is a strong season to sell in South Florida. See how listing now compares with waiting for spring, plus a simple prep timeline.',
              },
            ].map((a) => (
              <a
                key={a.link}
                href={a.link}
                className="luxury-card rounded-2xl overflow-hidden block hover:shadow-xl transition"
              >
                <img
                  src={a.photo}
                  alt={a.alt}
                  className="w-full aspect-[16/10] object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <div className="text-gold-600 text-[10px] font-bold uppercase tracking-widest mb-2">{a.label}</div>
                  <h3 className="font-serif text-xl font-bold text-luxury-950 mb-3 leading-snug">{a.title}</h3>
                  <p className="text-luxury-500 text-sm leading-relaxed mb-4">{a.preview}</p>
                  <span className="text-gold-600 text-sm font-semibold">Leer artículo (en inglés) →</span>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="/articles" className="btn-gold-outline px-8 py-4 rounded-lg text-base">
              Ver Todos los Artículos (en inglés)
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="gold-divider mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-5">
            ¿Cuánto vale su casa hoy?
          </h2>
          <p className="text-luxury-600 text-lg leading-relaxed mb-10">
            Obtenga una valoración gratuita respaldada por datos y un plan de venta personalizado, sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/seller-valuation" className="btn-gold px-8 py-4 rounded-lg text-base">
              Obtener la Valoración de mi Casa
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
            <a
              href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold hidden sm:inline-block px-8 py-4 rounded-lg text-base"
            >
              Agende una Consulta
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
