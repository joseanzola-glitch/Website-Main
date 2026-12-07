import { createFileRoute, Link } from '@tanstack/react-router'
import {
  AwardIcon,
  ArrowRightIcon,
  CheckIcon,
  HomeIcon,
  QuoteIcon,
  StarIcon,
} from '../components/Icons'
import { CTABanner } from '../components/Sections'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/about')({
  component: AboutEs,
  head: () => ({
    meta: [
      { title: 'Sobre Jose Anzola | Agente Inmobiliario de Compass en Miami' },
      {
        name: 'description',
        content: 'Conozca a Jose Anzola: agente inmobiliario de Compass en Miami, galardonado 20 Under 40 e inversionista inmobiliario activo con experiencia en flips.',
      },
    ],
  }),
})

function AboutEs() {
  return (
    <div className="bg-white text-luxury-950">
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-ivory-100 relative border border-luxury-950/10 shadow-2xl">
              <img
                src="/jose-anzola.jpg"
                alt="Jose Anzola — agente inmobiliario de Compass en Miami"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Sobre Mí</div>
            <div className="gold-divider mb-6" />
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-[1.1]">
              Un inversionista, un defensor de sus intereses y un conocedor de Miami.
            </h1>
            <p className="text-luxury-600 text-lg leading-relaxed mb-6">
              Hola, soy Jose Anzola — agente de bienes raíces con Compass, especializado en
              propiedades residenciales en Miami y el sur de Florida. Ayudo a los compradores a
              encontrar la casa de sus sueños y a los vendedores a maximizar el valor de su
              propiedad mediante marketing estratégico y negociación experta. Ya sea que compre,
              venda o invierta, lo guío en cada paso del proceso.
            </p>
            <p className="text-luxury-600 text-lg leading-relaxed mb-8">
              Lo que me distingue es que no solo vendo casas: también las poseo, las renuevo para
              revenderlas (flips) e invierto en ellas. Esa mentalidad de inversionista guía cada
              propiedad que listo, cada negociación que dirijo y cada comprador al que represento.
              Sé qué crea valor, qué lo destruye y cómo posicionar una propiedad para que los
              números funcionen.
            </p>
            <p className="text-luxury-600 text-sm italic leading-relaxed mb-6">
              Jose es un agente inmobiliario con licencia de Florida (Licencia #3396503) con Compass, con más de 9 años de experiencia en bienes raíces.
            </p>
            <p className="text-luxury-600 text-sm italic leading-relaxed mb-6">
              En 2024, Jose fue nombrado parte de la clase 20 Under 40 de MIAMI REALTORS, un reconocimiento anual de la MIAMI Association of Realtors y su Young Professionals Network.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 px-6 border-y border-luxury-950/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-luxury-950/5 border border-gold-400/20 rounded-2xl p-8">
            <AwardIcon className="w-8 h-8 text-gold-600 mb-4" />
            <h3 className="font-serif text-xl font-bold text-luxury-950 mb-2">20 Under 40</h3>
            <p className="text-luxury-500 text-sm leading-relaxed">
              Reconocido entre los mejores jóvenes profesionales del sur de Florida por su impacto
              en el sector inmobiliario y en la comunidad.
            </p>
          </div>
          <div className="bg-luxury-950/5 border border-gold-400/20 rounded-2xl p-8">
            <HomeIcon className="w-8 h-8 text-gold-600 mb-4" />
            <h3 className="font-serif text-xl font-bold text-luxury-950 mb-2">Inversionista Inmobiliario</h3>
            <p className="text-luxury-500 text-sm leading-relaxed">
              Inversionista y flipper activo: trabajo con mi propio capital de la misma manera que
              con el de mis clientes, con rigor y con un plan.
            </p>
          </div>
          <div className="bg-luxury-950/5 border border-gold-400/20 rounded-2xl p-8">
            <StarIcon className="w-7 h-7 text-gold-600 mb-4" />
            <h3 className="font-serif text-xl font-bold text-luxury-950 mb-2">Calificación de 5.0 Estrellas</h3>
            <p className="text-luxury-500 text-sm leading-relaxed">
              Calificado constantemente con 5 estrellas por sus clientes por su capacidad de
              respuesta, claridad y resultados.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 ivory-bg text-luxury-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Cómo Trabajo</div>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Mi promesa a mis clientes.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Perspectiva de inversionista', body: 'Cada propiedad se evalúa como si fuera mía: le doy los números reales, no el discurso de ventas.' },
              { title: 'Conocimiento local', body: 'Vivo y trabajo aquí. Sé qué edificios se están moviendo, qué zonas están en auge y dónde se está formando la próxima ola.' },
              { title: 'Plataforma de Compass', body: 'Marketing Private Exclusive, Concierge y una red nacional de compradores: el mejor conjunto de herramientas de la industria.' },
              { title: 'Siempre receptivo', body: 'Nunca se preguntará dónde estoy. Mensajes, llamadas, correos: yo me encargo.' },
            ].map((p) => (
              <div key={p.title} className="ivory-card rounded-2xl p-7">
                <div className="flex items-start gap-3">
                  <span className="mt-1 w-5 h-5 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-3 h-3 text-gold-700" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-bold mb-2">{p.title}</h3>
                    <p className="text-luxury-500 text-sm leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to={pageLink('/contact', 'es')} className="btn-dark px-8 py-4 rounded-lg text-base">
              Hablemos
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <QuoteIcon className="w-14 h-14 text-gold-600 mx-auto mb-6" />
          <blockquote className="font-serif text-2xl md:text-3xl text-luxury-950 leading-snug mb-6">
            "Los bienes raíces no son solo transacciones: son la decisión más grande que toma la
            mayoría de las familias. Mi trabajo es hacerla clara, estratégica y exitosa."
          </blockquote>
          <div className="text-gold-600 uppercase tracking-[0.3em] text-xs font-semibold">— Jose Anzola</div>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 px-6 border-y border-luxury-950/10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-1 mb-5">
            <StarIcon className="w-5 h-5 text-gold-600" />
            <StarIcon className="w-5 h-5 text-gold-600" />
            <StarIcon className="w-5 h-5 text-gold-600" />
            <StarIcon className="w-5 h-5 text-gold-600" />
            <StarIcon className="w-5 h-5 text-gold-600" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Escúchelo de mis clientes.</h2>
          <p className="text-luxury-600 text-lg leading-relaxed mb-8">
            La mejor manera de saber cómo es trabajar conmigo es escuchar a quienes ya lo han
            hecho. Lea lo que compradores y vendedores han dicho sobre su experiencia.
          </p>
          <Link to={pageLink('/testimonials', 'es')} className="btn-gold px-8 py-4 rounded-lg text-base">
            Lea los Testimonios de Clientes
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      <CTABanner lang="es" />
    </div>
  )
}
