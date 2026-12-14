import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowRightIcon, SearchIcon } from '../components/Icons'
import listingsData from '../data/listings.json'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/listings')({
  component: ListingsEs,
  head: () => ({
    meta: [
      { title: 'Propiedades Destacadas | Jose Anzola Compass Miami' },
      {
        name: 'description',
        content: 'Explore las propiedades activas y recientemente vendidas representadas por Jose Anzola en Compass en Miami y el sur de Florida.',
      },
    ],
  }),
})

type Status = 'All' | 'Active' | 'Sold'
type IdxTab = 'general' | 'active' | 'compass'

// Type-safe dynamic import from listings.json
const listings = listingsData as Array<{
  status: string
  price: string
  beds: number | string
  baths: number | string
  sqft: string
  address: string
  neighborhood: string
  image: string
  compassUrl?: string
}>

// What visitors see on each filter button (the values themselves stay in English)
const filterLabels: Record<Status, string> = {
  All: 'Todas',
  Active: 'En Venta',
  Sold: 'Vendidas',
}

function ListingsEs() {
  const [filter, setFilter] = useState<Status>('All')
  const [activeIdxTab, setActiveIdxTab] = useState<IdxTab>('general')
  const filtered = listings.filter((l) => filter === 'All' || l.status === filter)

  const idxLinks = {
    general: "https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=1eae1f21",
    active: "https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=15691f22",
    compass: "https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=2af81f2b"
  }

  return (
    <div className="bg-white text-luxury-950">

      {/* SECTION 1: HEADER & CURATED IMAGES GALLERY */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Portafolio</div>
          <div className="gold-divider mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-[1.05]">
            Propiedades Destacadas
          </h1>
          <p className="text-luxury-600 text-lg max-w-2xl mx-auto font-light leading-relaxed mb-12">
            Una selección de casas activas y recientemente vendidas en Miami y el sur de Florida.
          </p>

          {/* Gallery Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-16">
            {(['All', 'Active', 'Sold'] as Status[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition cursor-pointer ${
                  filter === f
                    ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-luxury-950'
                    : 'bg-luxury-950/5 border border-luxury-950/10 text-luxury-600 hover:border-gold-400/40'
                }`}
              >
                {filterLabels[f]}
              </button>
            ))}
          </div>

          {/* Curated Listings Photo Grid (Clickable Cards + Image Handler) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-left">
            {filtered.map((l) => {
              // Ensure proper leading slash for /public folder images
              const imageSrc = l.image?.startsWith('http') || l.image?.startsWith('/')
                ? l.image
                : `/${l.image}`

              return (
                <a
                  key={l.address}
                  href={l.compassUrl || '#'}
                  target={l.compassUrl ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-2xl luxury-card block bg-white hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={imageSrc}
                      alt={l.address}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        // Fallback image if local image path fails
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80'
                      }}
                    />
                  </div>

                  <div className="absolute top-4 left-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${
                      l.status === 'Active'
                        ? 'bg-gold-400 text-luxury-950'
                        : 'bg-white/90 text-gold-600 border border-gold-400/40'
                    }`}>
                      {l.status === 'Sold' ? 'Vendida' : 'En Venta'}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="text-gold-600 text-xs tracking-widest uppercase mb-2 font-semibold">{l.neighborhood}</div>
                    <div className="text-luxury-950 font-serif text-2xl font-bold mb-1">{l.price}</div>
                    <div className="text-luxury-500 text-sm mb-3">{l.address}</div>
                    <div className="flex gap-3 text-luxury-400 text-xs mb-4">
                      <span>{l.beds} HAB</span><span>&middot;</span>
                      <span>{l.baths} BAÑOS</span><span>&middot;</span>
                      <span>{l.sqft} PIES²</span>
                    </div>

                    {l.compassUrl && (
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold-600 group-hover:text-gold-500 uppercase tracking-wider transition-colors pt-3 border-t border-slate-100 w-full">
                        <span>Ver el Listado Completo en Compass</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002-2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                    )}
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: LIVE BROAD INTERACTIVE MLS VIEWPANEL */}
      <section className="py-20 px-6 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">Base de Datos del Mercado</div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-luxury-950">
            Portales de Datos Matrix en Vivo
          </h2>
          <p className="text-luxury-500 text-sm font-light max-w-xl mx-auto mb-3 leading-relaxed">
            Explore capas más amplias del mercado, archivos detallados de propiedades por comunidad y directorios completos de corredores, sincronizados de forma dinámica.
          </p>
          <p className="text-luxury-400 text-xs italic max-w-xl mx-auto mb-12">
            Nota: el contenido de estos portales del MLS se muestra en inglés.
          </p>

          <div className="max-w-5xl mx-auto p-4 rounded-2xl bg-white border border-slate-200/60 shadow-md text-left">
            <div className="flex border-b border-slate-200 gap-6 mb-4 overflow-x-auto px-2 pb-1">
              <button
                onClick={() => setActiveIdxTab('general')}
                className={`pb-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeIdxTab === 'general' ? 'border-gold-500 text-gold-600' : 'border-transparent text-luxury-400 hover:text-luxury-600'}`}
              >
                Búsqueda General
              </button>
              <button
                onClick={() => setActiveIdxTab('active')}
                className={`pb-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeIdxTab === 'active' ? 'border-gold-500 text-gold-600' : 'border-transparent text-luxury-400 hover:text-luxury-600'}`}
              >
                Mi Inventario Activo
              </button>
              <button
                onClick={() => setActiveIdxTab('compass')}
                className={`pb-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeIdxTab === 'compass' ? 'border-gold-500 text-gold-600' : 'border-transparent text-luxury-400 hover:text-luxury-600'}`}
              >
                Colección Compass
              </button>
            </div>

            <div className="w-full bg-slate-50 rounded-xl border border-slate-200 overflow-hidden aspect-[16/10] sm:h-[650px]">
              <iframe
                src={idxLinks[activeIdxTab]}
                width="100%"
                height="100%"
                frameBorder="0"
                marginWidth={0}
                marginHeight={0}
                className="w-full h-full"
                title="Portal MLS de Miami en vivo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WISH LIST FOOTER CALL-TO-ACTION */}
      <section className="py-20 px-6 bg-ivory-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gold-400/10 flex items-center justify-center text-gold-600">
            <SearchIcon className="w-7 h-7" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-950 mb-4">
            ¿Busca algo en particular?
          </h2>
          <p className="text-luxury-500 text-lg mb-8 font-light">
            Acceso a propiedades fuera del mercado, exclusivas privadas y opciones seleccionadas a su medida. Envíeme su lista de deseos y yo me encargo de encontrarla.
          </p>
          <Link to={pageLink('/contact', 'es')} className="btn-gold px-8 py-4 rounded-lg text-base">
            Solicite una Búsqueda Personalizada
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}
