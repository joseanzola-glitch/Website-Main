import { createFileRoute } from '@tanstack/react-router'
import { pageLink, SPANISH_PAGES } from '../lib/language'

export const Route = createFileRoute('/es/articles/')({
  head: () => ({
    meta: [
      { title: 'Artículos | Jose Anzola' },
      {
        name: 'description',
        content: 'Artículos y consejos inmobiliarios para vendedores de casas en Miami-Dade y el sur de Florida, de Jose Anzola en Compass.',
      },
    ],
  }),
  component: ArticlesPageEs,
})

/*
  YOUR ARTICLES LIST (Spanish)
  Each article has its English text (title, preview) and its Spanish text (titleEs, previewEs).
  - If the Spanish version of the article exists (it is listed in src/lib/language.ts),
    the card shows the Spanish text and opens the Spanish article.
  - If not, the card shows the English text, opens the English article,
    and says "(en inglés)".
  When you add a new article to the English list, add it here too.
*/
const articles = [
  {
    link: '/articles/should-you-list-your-home-over-the-holidays',
    photo: '/articlephoto7.jpg',
    photoAlt: 'Fachada acogedora de una casa con luces navideñas sencillas al anochecer',
    label: 'Momento del Mercado',
    title: 'Should You List Your Home Over the Holidays?',
    preview:
      'Fewer competing homes and serious buyers, but busier schedules too. See the pros and cons of listing in late December, plus decor, showing and pricing tips.',
    titleEs: '¿Debe Poner Su Casa en Venta Durante las Fiestas?',
    previewEs:
      'Menos casas en competencia y compradores serios, pero también agendas más ocupadas. Conozca las ventajas y desventajas de publicar a finales de diciembre, además de consejos de decoración, visitas y precio.',
  },
  {
    link: '/articles/selling-miami-home-to-international-buyers',
    photo: '/articlephoto6.jpg',
    photoAlt: 'Horizonte de Miami y casas frente al agua al atardecer',
    label: 'Guía para Vendedores',
    title: 'Selling Your Miami Home to International Buyers: What to Know',
    preview:
      'Who international buyers are, how cash and financing work, what paperwork to expect, and how your listing reaches buyers abroad.',
    titleEs: 'Cómo Vender su Casa de Miami a Compradores Internacionales: Lo que Debe Saber',
    previewEs:
      'Quiénes son los compradores internacionales, cómo funcionan el pago en efectivo y el financiamiento, qué documentos esperar y cómo llega su listado a compradores en el extranjero.',
  },
  {
    link: '/articles/selling-a-condo-in-miami',
    photo: '/articlephoto5.jpg',
    photoAlt: 'Condominio moderno y luminoso frente al agua en Miami con documentos de la asociación preparados para una venta',
    label: 'Guía para Vendedores de Condominios en Miami',
    title: 'Selling a Condo in Miami: HOA Documents, Reserves and What Buyers Ask For',
    preview:
      'Selling a condo in Miami? Learn which HOA documents to prepare, how reserves and special assessments affect buyers, and what building rules can mean for your sale.',
    titleEs: 'Vender un Condominio en Miami: Documentos de la Asociación, Reservas y lo que Piden los Compradores',
    previewEs:
      '¿Vende un condominio en Miami? Conozca qué documentos de la asociación preparar, cómo afectan a los compradores las reservas y las cuotas especiales, y qué pueden significar para su venta las reglas del edificio.',
  },
  {
    link: '/articles/getting-your-miami-home-ready-to-sell-before-the-holidays',
    photo: '/articlephoto4.jpg',
    photoAlt: 'Sala luminosa y ordenada lista para la venta de una casa en Miami',
    label: 'Lista de Verificación para Vendedores',
    title: 'Getting Your Miami Home Ready to Sell Before the Holidays: A 10-Step Checklist',
    preview:
      'From decluttering and curb appeal to photos, paperwork and pricing, here is a simple 10-step checklist to get your Miami home ready to sell.',
    titleEs: 'Cómo Preparar su Casa de Miami para Vender Antes de las Fiestas: Lista de 10 Pasos',
    previewEs:
      'Desde despejar y mejorar la fachada hasta las fotos, los documentos y el precio, esta es una lista sencilla de 10 pasos para preparar su casa de Miami para la venta.',
  },
  {
    link: '/articles/living-in-miami-shores-neighborhood-guide',
    photo: '/living-in-miami-shores-guide.jpg',
    photoAlt: 'Calle arbolada en Miami Shores, Florida',
    label: 'Guía del Vecindario',
    title: 'Living in Miami Shores: A Neighborhood Guide for Buyers and Sellers',
    preview:
      'Tree-lined streets, small-town charm and quick access to Miami. See home types and prices, parks, dining, schools and commute times in the Village Beautiful.',
    titleEs: 'Vivir en Miami Shores: Guía del Vecindario para Compradores y Vendedores',
    previewEs:
      'Calles arboladas, encanto de pueblo pequeño y acceso rápido a Miami. Conozca los tipos de casas y precios, los parques, la gastronomía, las escuelas y los tiempos de traslado en la Village Beautiful.',
  },
  {
    link: '/articles/best-time-to-sell-a-home-in-south-florida',
    photo: '/articlephoto2.jpg',
    photoAlt: 'Casa del sur de Florida en un soleado día de invierno',
    label: 'Momento del Mercado',
    title: 'Best Time to Sell a Home in South Florida: Does Winter Help?',
    preview:
      'Winter is a strong season to sell in South Florida. See how listing now compares with waiting for spring, plus a simple prep timeline and pricing tips.',
    titleEs: 'El Mejor Momento para Vender una Casa en el Sur de Florida: ¿Ayuda el Invierno?',
    previewEs:
      'El invierno es una temporada sólida para vender en el sur de Florida. Vea cómo se compara listar ahora con esperar a la primavera, además de un cronograma sencillo de preparación y consejos de precio.',
  },
  {
    link: '/articles/what-is-my-home-worth-in-miami-dade',
    photo: '/articlephoto1.jpg',
    photoAlt: 'Casa en Miami-Dade con un letrero de venta',
    label: 'Guía para Vendedores',
    title: 'What Is My Home Worth in Miami-Dade? 5 Ways to Find Out',
    preview:
      'Online estimates are a start, but they cannot see inside your home. Here are five ways to find out what your Miami-Dade home is really worth.',
    titleEs: '¿Cuánto Vale mi Casa en Miami-Dade? 5 Maneras de Averiguarlo',
    previewEs:
      'Las estimaciones en línea son un comienzo, pero no pueden ver el interior de su casa. Estas son cinco maneras de averiguar cuánto vale realmente su casa de Miami-Dade.',
  },
]


// ---- COLORS ----
const GOLD = '#9a7429'
const DARK = '#1a1a1a'
const TEXT = '#333333'
const GRAY = '#6b6b6b'
const LINE = '#e5e2dc'
const BEIGE = '#f3f1ec'

// ---- STYLES ----
const pageStyle = { maxWidth: '1000px', margin: '0 auto', padding: '56px 24px 80px' }

const eyebrowStyle = {
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: GOLD,
  marginBottom: '16px',
}

const h1Style = {
  fontSize: 'clamp(32px, 5vw, 46px)',
  fontWeight: 700,
  lineHeight: 1.15,
  color: DARK,
  marginBottom: '16px',
}

const introStyle = {
  fontSize: '19px',
  lineHeight: 1.7,
  color: TEXT,
  maxWidth: '640px',
  marginBottom: '48px',
}

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '28px',
}

const cardStyle = {
  display: 'block',
  textDecoration: 'none',
  backgroundColor: '#ffffff',
  border: `1px solid ${LINE}`,
  borderRadius: '14px',
  overflow: 'hidden',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
}

const cardPhotoStyle = {
  width: '100%',
  aspectRatio: '16 / 10',
  objectFit: 'cover',
  display: 'block',
  backgroundColor: BEIGE,
}

const cardBodyStyle = { padding: '24px' }

const cardLabelStyle = {
  fontSize: '12px',
  fontWeight: 600,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: GOLD,
  marginBottom: '10px',
}

const cardTitleStyle = {
  fontSize: '22px',
  fontWeight: 700,
  lineHeight: 1.3,
  color: DARK,
  marginBottom: '12px',
}

const cardPreviewStyle = {
  fontSize: '16px',
  lineHeight: 1.65,
  color: TEXT,
  marginBottom: '18px',
}

const cardLinkStyle = { fontSize: '15px', fontWeight: 600, color: GOLD }

const bottomBoxStyle = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderRadius: '12px',
  padding: '32px 28px',
  marginTop: '56px',
  textAlign: 'center',
}

const bottomTitleStyle = { fontSize: '22px', fontWeight: 700, color: DARK, marginBottom: '8px' }

const bottomTextStyle = { fontSize: '16px', lineHeight: 1.6, color: TEXT, marginBottom: '20px' }

const buttonStyle = {
  display: 'inline-block',
  backgroundColor: GOLD,
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: 600,
  padding: '14px 28px',
  borderRadius: '8px',
  textDecoration: 'none',
}

function ArticlesPageEs() {
  return (
    <main style={pageStyle}>
      <p style={eyebrowStyle}>Jose Anzola · Compass</p>
      <h1 style={h1Style}>Artículos</h1>
      <p style={introStyle}>
        Respuestas directas y consejos prácticos para propietarios de
        Miami-Dade y el sur de Florida que están pensando en vender.
      </p>

      <div style={gridStyle}>
        {articles.map((article) => {
          // Is the Spanish version of this article published?
          const hasSpanish = SPANISH_PAGES.includes(article.link)
          return (
            <a key={article.link} href={pageLink(article.link, 'es')} style={cardStyle}>
              <img src={article.photo} alt={article.photoAlt} style={cardPhotoStyle} />
              <div style={cardBodyStyle}>
                <p style={cardLabelStyle}>{article.label}</p>
                <p style={cardTitleStyle}>{hasSpanish ? article.titleEs : article.title}</p>
                <p style={cardPreviewStyle}>{hasSpanish ? article.previewEs : article.preview}</p>
                <span style={cardLinkStyle}>
                  {hasSpanish ? 'Leer artículo →' : 'Leer artículo (en inglés) →'}
                </span>
              </div>
            </a>
          )
        })}
      </div>

      <div style={bottomBoxStyle}>
        <p style={bottomTitleStyle}>¿Curiosidad por saber cuánto vale su casa?</p>
        <p style={bottomTextStyle}>
          Obtenga una valoración gratuita y sin compromiso de su casa con Jose.
        </p>
        <a href={pageLink('/contact', 'es')} style={buttonStyle}>
          Obtener el Valor de mi Casa
        </a>
      </div>
    </main>
  )
}
