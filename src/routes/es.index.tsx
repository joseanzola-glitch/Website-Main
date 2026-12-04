export const config = { runtime: 'html' };
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowRightIcon,
  AwardIcon,
  CalendarIcon,
  CalculatorIcon,
  ChatIcon,
  CheckIcon,
  HomeIcon,
  PhoneIcon,
  QuoteIcon,
  SearchIcon,
  StarIcon,
} from '../components/Icons'
import { CTABanner, StatsBar, TrustStrip, FeatureTile } from '../components/Sections'

/*
  PAGE LINKS
  The Spanish versions of these pages don't exist yet, so for now every
  link points to the English page. When a Spanish page is created
  (for example /es/sell), change the matching line below. Nothing else
  in this file needs to change.
*/
const LINKS = {
  listings: '/listings',
  about: '/about',
  sell: '/sell',
  buy: '/buy',
  contact: '/contact',
  testimonials: '/testimonials',
}

export const Route = createFileRoute('/es/')({
  component: HomeEs,
  head: () => ({
    meta: [
      { title: 'Agente Inmobiliario en Miami para Vendedores | Jose Anzola, Compass' },
      {
        property: 'og:title',
        content: 'Agente Inmobiliario en Miami para Vendedores | Jose Anzola, Compass',
      },
    ],
  }),
})

function HomeEs() {
  return (
    <div className="text-luxury-950 bg-white">
      <HeroSection />
      <TrustStrip />
      <AboutPreviewSection />
      <StatsBar />
      <ServicesSection />
      <AreasWeServeSection />
      <SellerProcessSection />
      <BuyerProcessSection />
      <TestimonialsSection />
      <CTABanner />
    </div>
  )
}

/* ── HERO ──────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden -mt-[72px] pt-[72px]">
      {/* Miami skyline aerial drone background */}
      <div className="absolute inset-0">
        {/* Pure white underlay so any loading gap matches the light aesthetic */}
        <div className="absolute inset-0 bg-white" />

        <video
          className="absolute inset-0 w-full h-full object-cover opacity-90"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/Miami-skyline.mp4" type="video/mp4" />
          <source
            src="https://videos.pexels.com/video-files/3699477/3699477-hd_1920_1080_24fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Clean Luxury Light Overlay: Keeps text perfectly readable without a heavy black mask */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />

        {/* Subtle bottom fade so the video blends cleanly into the white page sections below */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
        <div className="absolute inset-0 hero-grid opacity-5" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-luxury-950/5 border border-gold-400/20 text-gold-600 text-xs font-semibold px-5 py-2.5 rounded-full mb-8 tracking-[0.2em] uppercase backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
          Miami y el Sur de Florida &middot; Compass
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-7 leading-[1.02]">
          Ayudando a los propietarios de Miami
          <span className="block text-gradient-gold mt-2">a vender al mejor precio.</span>
        </h1>

        <p className="text-lg md:text-xl text-luxury-700 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          Marketing estratégico, negociación experta y ojo de inversionista para identificar valor, para vendedores, compradores e inversionistas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center">
          <Link to={LINKS.listings} className="btn-gold px-8 py-4 rounded-lg text-base">
            <HomeIcon className="w-5 h-5 mr-2" />
            Ver Propiedades
          </Link>
          <a
            href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hidden sm:inline-block px-5 py-2.5 rounded-lg text-sm"
          >
            Agende una Llamada
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-luxury-600 text-xs tracking-[0.15em] uppercase font-medium">
          <span className="flex items-center gap-2">
            <AwardIcon className="w-4 h-4 text-gold-600" />
            Galardonado 20 Under 40
          </span>
          <span className="text-gold-500/30 hidden sm:inline">|</span>
          <span>Agente de Compass</span>
          <span className="text-gold-500/30 hidden sm:inline">|</span>
          <span>Inversionista Inmobiliario</span>
          <span className="text-gold-500/30 hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-3 h-3 text-gold-600" />)}
            <span className="ml-1 text-gold-600 normal-case tracking-normal">5.0 Google</span>
          </span>
        </div>
      </div>

      {/* Bottom fade into page */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent z-[5]" />
    </section>
  )
}

/* ── ABOUT PREVIEW ─────────────────────────────────────────── */

function AboutPreviewSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-ivory-100 relative border border-luxury-950/10 shadow-2xl">
            <img
              src="/jose-anzola.jpg"
              alt="Jose Anzola — agente inmobiliario de Compass en Miami"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-950/70 via-luxury-950/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-white font-serif text-2xl font-bold">Jose Anzola</div>
              <div className="text-gold-300 text-[10px] tracking-[0.3em] uppercase font-semibold mt-1">Compass · Miami</div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
          </div>
          <div className="absolute -bottom-5 -right-5 bg-ivory-100 border border-gold-400/30 text-gold-600 font-semibold px-6 py-3 rounded-xl shadow-2xl text-sm tracking-wide">
            Agente de Compass
          </div>
          <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-gold-400/20 rounded-tl-2xl" />
        </div>

        <div>
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Sobre Jose</div>
          <div className="gold-divider mb-8" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-950 mb-8 leading-tight">
            Un asesor nativo de Miami con ventaja de inversionista.
          </h2>
          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Hola, soy Jose Anzola — agente de bienes raíces con Compass, especializado en
            propiedades residenciales en Miami y el sur de Florida. Ayudo a los compradores a
            encontrar la casa de sus sueños y a los vendedores a maximizar el valor de su
            propiedad mediante marketing estratégico y negociación experta. Ya sea que compre,
            venda o invierta, lo guío en cada paso del proceso.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-luxury-950/5 border border-gold-400/20 rounded-xl px-5 py-4">
              <div className="flex items-center gap-2 text-gold-600 mb-1">
                <AwardIcon className="w-4 h-4" />
                <div className="text-xs uppercase tracking-wider font-semibold">Reconocimiento</div>
              </div>
              <div className="text-luxury-950 font-semibold text-sm">Galardonado 20 Under 40</div>
            </div>
            <div className="bg-luxury-950/5 border border-gold-400/20 rounded-xl px-5 py-4">
              <div className="flex items-center gap-2 text-gold-600 mb-1">
                <HomeIcon className="w-4 h-4" />
                <div className="text-xs uppercase tracking-wider font-semibold">Experiencia</div>
              </div>
              <div className="text-luxury-950 font-semibold text-sm">Inversionista y Flipper</div>
            </div>
          </div>

          <Link to={LINKS.about} className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-lg text-sm">
            Conozca Mi Historia Completa
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ── SERVICES ──────────────────────────────────────────────── */

function ServicesSection() {
  const services = [
    {
      title: 'Vender',
      primary: true,
      badge: 'Enfoque principal',
      desc: "Venda al mejor precio con una estrategia integral: precio respaldado por datos, contenido profesional, herramientas de marketing exclusivas de Compass y una negociación incansable para que reciba el mayor beneficio neto al cierre.",
      features: ['Estrategia previa al lanzamiento', 'Preparación con Compass Concierge', 'Marketing multicanal', 'Cierre con la negociación como prioridad'],
      cta: 'Explore los Servicios para Vendedores',
      href: LINKS.sell,
    },
    {
      title: 'Comprar',
      desc: "Encuentre la casa ideal en el dinámico mercado de Miami. Acceso exclusivo a propiedades fuera del mercado, ofertas estratégicas y un defensor que reconoce el valor cuando lo ve.",
      features: ['Consulta privada para compradores', 'Acceso a propiedades fuera del mercado', 'Estrategia de oferta', 'Inspección y cierre'],
      cta: 'Explore los Servicios para Compradores',
      href: LINKS.buy,
    },
    {
      title: 'Invertir',
      desc: "Una perspectiva de inversionista a inversionista. Ayudo a mis clientes a identificar oportunidades de alto rendimiento — flips, alquileres, preconstrucción — y a estructurar negocios que construyen riqueza a largo plazo.",
      features: ['Análisis de negocios', 'Experiencia en flips', 'Modelado de ROI en alquileres', 'Estrategia de portafolio'],
      cta: 'Explore Inversiones',
      href: LINKS.contact,
    },
  ]

  return (
    <section className="py-24 md:py-32 px-6 bg-ivory-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Servicios</div>
          <div className="gold-divider mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-950 mb-5">Tres maneras en que puedo ayudarle.</h2>
          <p className="text-luxury-500 text-lg max-w-2xl mx-auto font-light">
            Vender es mi enfoque principal, pero ya sea que compre o invierta, recibe el mismo
            servicio estratégico y meticuloso.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className={`relative rounded-2xl p-8 lg:p-10 transition-all duration-500 ${
                s.primary
                  ? 'bg-gradient-to-br from-gold-100 via-white to-ivory-50 border-2 border-gold-400/50 shadow-2xl scale-[1.02]'
                  : 'luxury-card'
              }`}
            >
              {s.badge && (
                <div className="absolute -top-3 left-8 bg-gradient-to-r from-gold-500 to-gold-400 text-luxury-950 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {s.badge}
                </div>
              )}
              <h3 className="font-serif text-3xl font-bold text-luxury-950 mb-3">{s.title}</h3>
              <p className="text-luxury-500 leading-relaxed mb-6 text-sm">{s.desc}</p>
              <ul className="space-y-2.5 mb-8">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-luxury-600 text-sm">
                    <CheckIcon className="w-4 h-4 text-gold-600 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={s.href}
                className={`inline-flex items-center gap-2 font-semibold text-sm transition ${
                  s.primary ? 'text-gold-600 hover:text-gold-500' : 'text-gold-600 hover:text-gold-600'
                }`}
              >
                {s.cta}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── SELLER PROCESS (3 phases) ─────────────────────────────── */

function SellerProcessSection() {
  const phases = [
    {
      num: '01',
      phase: 'Antes del Mercado',
      steps: [
        'Consulta de estrategia y plan de precio',
        'Preparación (reparaciones, staging y fotografía)',
        'Contrato de listado y plan de lanzamiento',
      ],
    },
    {
      num: '02',
      phase: 'En el Mercado',
      steps: [
        'Prueba con Compass Private Exclusive',
        'Lanzamiento completo, marketing y open houses',
        'Informes semanales y comentarios',
      ],
    },
    {
      num: '03',
      phase: 'Cierre',
      steps: [
        'Revisión de ofertas y negociación',
        'Gestión de inspección y contingencias',
        'Cierre limpio, llaves en mano',
      ],
    },
  ]

  return (
    <section className="ivory-bg py-24 md:py-32 px-6 text-luxury-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">El Proceso de Venta</div>
          <div className="gold-divider mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-5 leading-tight">
            De la estrategia al cierre: un camino comprobado.
          </h2>
          <p className="text-luxury-500 text-lg max-w-2xl mx-auto font-light">
            Un enfoque estructurado en tres fases para que nada quede al azar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {phases.map((p, i) => (
            <div key={p.phase} className="relative">
              {i < phases.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-px step-connector z-0" style={{ transform: 'translateX(-2rem)' }} />
              )}
              <div className="ivory-card rounded-2xl p-8 relative z-10">
                <div className="step-number mb-5">{p.num}</div>
                <h3 className="font-serif text-2xl font-bold mb-5">{p.phase}</h3>
                <ul className="space-y-3">
                  {p.steps.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-luxury-700 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to={LINKS.sell} className="btn-dark px-8 py-4 rounded-lg text-base">
            Vea la Guía Completa para Vendedores
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ── BUYER PROCESS (5 steps) ───────────────────────────────── */

function BuyerProcessSection() {
  const steps = [
    { num: '01', title: 'Encuentre a su agente', desc: 'Comience con una consulta para alinear metas, plazos y presupuesto.' },
    { num: '02', title: 'Obtenga la preaprobación', desc: "Asegure su financiamiento para estar listo cuando aparezca la casa ideal." },
    { num: '03', title: 'Busque propiedades', desc: "Búsquedas personalizadas, visitas privadas y acceso a propiedades fuera del mercado en todo Miami." },
    { num: '04', title: 'Presente su oferta', desc: 'Ofertas estratégicas con tácticas de negociación adaptadas al mercado.' },
    { num: '05', title: 'Cierre', desc: 'Inspección, tasación y un camino sin contratiempos del contrato a las llaves.' },
  ]

  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">El Proceso de Compra</div>
          <div className="gold-divider mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-950 mb-5 leading-tight">
            Cinco pasos, sin adivinanzas.
          </h2>
          <p className="text-luxury-500 text-lg max-w-2xl mx-auto font-light">
            Un camino guiado desde la curiosidad hasta el cierre, con un defensor experimentado en cada paso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-6">
          {steps.map((s) => (
            <div key={s.num} className="luxury-card rounded-2xl p-6 lg:p-7">
              <div className="step-number mb-4 text-3xl">{s.num}</div>
              <h3 className="font-serif text-lg font-bold text-luxury-950 mb-2">{s.title}</h3>
              <p className="text-luxury-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to={LINKS.buy} className="btn-gold-outline px-8 py-4 rounded-lg text-base">
            Vea la Guía Completa para Compradores
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ── TESTIMONIALS (written) ────────────────────────────────── */

function TestimonialsSection() {
  const testimonials = [
    {
      text: "¡Jose G. Anzola es un agente excepcional! Hizo que nuestra primera mudanza a Miami fuera tranquila, guiándonos en todo, desde la selección del vecindario hasta la negociación final. Manejó con facilidad las complejidades de los seguros y las inspecciones, asegurando que consiguiéramos el mejor trato posible. También intervino de manera proactiva cuando surgieron algunos obstáculos, demostrando gran capacidad para resolver problemas y excelente manejo de las relaciones. Recomendamos ampliamente a Jose por su experiencia y su dedicación incansable a sus clientes.",
      name: 'Guillermo Donayre',
      role: 'Cliente',
    },
    {
      text: "El equipo es increíble. Vendieron mis propiedades en tiempo récord e hicieron que todo el proceso fuera muy fácil. Gracias por todo.",
      name: 'Alfredo Schael',
      role: 'Vendedor',
    },
    {
      text: "Jose y Krystyna hicieron un excelente trabajo durante la venta de nuestra propiedad en la prestigiosa zona de Coral Ridge, en Fort Lauderdale. Nos acompañaron paso a paso y nos ayudaron a superar con éxito muchos obstáculos. Siempre estuvieron disponibles y respondieron con rapidez. Nos sentimos apoyados e informados durante todo el proceso. Estamos muy satisfechos y recomendamos ampliamente a su equipo.",
      name: 'Elfie Wagner',
      role: 'Vendedora, Coral Ridge',
    },
    {
      text: "Un amigo de la familia de toda la vida me recomendó a Jose. Durante todo el proceso fue muy conocedor y servicial. Me explicó cada detalle con claridad. Su profesionalismo es de primer nivel y estoy muy feliz de haberlos elegido.",
      name: 'Sharon Johnson',
      role: 'Cliente',
    },
    {
      text: "Recientemente tuve la oportunidad de co-listar una casa con Jose y fue una experiencia fantástica. Es receptivo, proactivo y un gran compañero de equipo. Trabajamos juntos para lograr el mejor resultado posible para nuestro vendedor.",
      name: 'Gerardo Gonzalez',
      role: 'Agente Co-listador',
    },
    {
      text: "Trabajar con Jose y Krystyna fue una verdadera bendición. Jose me guió en cada paso y me mantuvo informada en todo momento. Superó mis expectativas e hizo que un proceso estresante se sintiera manejable. Elegirlo fue la mejor decisión que tomé.",
      name: 'Obradella Rudolph',
      role: 'Cliente',
    },
  ]

  return (
    <section className="py-24 md:py-32 px-6 bg-ivory-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Historias de Clientes</div>
          <div className="gold-divider mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-950 mb-5 leading-tight">
            La confianza de vendedores, compradores e inversionistas.
          </h2>
          <p className="text-luxury-500 text-lg max-w-2xl mx-auto font-light">
            Historias reales de clientes reales en todo el sur de Florida. Testimonios traducidos del inglés.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {testimonials.map((t) => (
            <div key={t.name} className="luxury-card rounded-2xl p-8 relative">
              <QuoteIcon className="absolute top-5 right-5 w-10 h-10 text-gold-600" />
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-4 h-4 text-gold-600" />)}
              </div>
              <p className="text-luxury-600 leading-relaxed mb-6 text-sm italic">"{t.text}"</p>
              <div>
                <div className="text-luxury-950 font-semibold text-sm">{t.name}</div>
                <div className="text-luxury-400 text-xs">{t.role}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to={LINKS.testimonials} className="btn-gold-outline px-8 py-4 rounded-lg text-base">
            Lea Más Historias
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ── AREAS WE SERVE ────────────────────────────────────────── */

function AreasWeServeSection() {
  const areas = [
    {
      icon: '🌴',
      title: 'Lujo en el Corazón de Miami',
      neighborhoods: 'Brickell · Edgewater · Downtown Miami · Wynwood · Midtown',
      description:
        "El corazón de rascacielos de la ciudad. Condominios de prestigio, residencias de marca y preconstrucción con fuertes rendimientos de alquiler y demanda de compradores de todo el mundo. Ideal para inversionistas que buscan activos de lujo líquidos y listos para generar flujo de efectivo.",
    },
    {
      icon: '🏡',
      title: 'Familiar y Consolidado',
      neighborhoods: 'Coral Gables · Coconut Grove · Pinecrest · South Miami',
      description:
        "Calles arboladas, escuelas de primer nivel y arquitectura histórica. Casas unifamiliares que conservan su valor en cada ciclo, ideales para la apreciación a largo plazo y el patrimonio familiar en los enclaves más estables de Miami.",
    },
    {
      icon: '🌊',
      title: 'Costa y Frente al Agua',
      neighborhoods: 'Miami Beach · Key Biscayne · Bal Harbour · Sunny Isles · Fort Lauderdale',
      description:
        "Acceso directo al océano, la bahía y el canal intracostero. Residencias frente al agua y condominios frente a la playa que mantienen precios premium todo el año y se convierten fácilmente en ingresos por alquiler de corta estadía y de temporada.",
    },
    {
      icon: '📈',
      title: 'Crecimiento y Valor',
      neighborhoods: 'Little River · Allapattah · North Miami · Doral · Hialeah · Miami Shores',
      description:
        "Vecindarios emergentes con gran potencial de valorización. Donde los inversionistas astutos entran temprano: flips, multifamiliares de valor agregado y preconstrucción a precios que el mercado central dejó atrás.",
    },
  ]

  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Cobertura</div>
          <div className="gold-divider mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-950 mb-5 leading-tight">
            Zonas que Atendemos
          </h2>
          <p className="text-luxury-500 text-lg max-w-2xl mx-auto font-light">
            Conocimiento profundo, a nivel de vecindario, en Miami y el sur de Florida, organizado
            según el tipo de oportunidad que mejor ofrece cada zona.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {areas.map((a) => (
            <div
              key={a.title}
              className="luxury-card rounded-2xl p-7 lg:p-8 flex flex-col h-full transition-transform hover:-translate-y-1 duration-300"
            >
              <div className="text-4xl mb-4" aria-hidden="true">{a.icon}</div>
              <h3 className="font-serif text-xl font-bold text-luxury-950 mb-2 leading-snug">{a.title}</h3>
              <div className="text-gold-600 text-[11px] tracking-[0.15em] uppercase font-semibold mb-4">
                {a.neighborhoods}
              </div>
              <p className="text-luxury-500 text-sm leading-relaxed flex-1">{a.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to={LINKS.contact} className="btn-gold-outline px-8 py-4 rounded-lg text-base">
            Hablemos de su Zona de Interés
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}
