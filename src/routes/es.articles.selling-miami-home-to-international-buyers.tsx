
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/es/articles/selling-miami-home-to-international-buyers',
)({
  head: () => ({
    meta: [
      {
        title:
          'Vender tu Casa en Miami a Compradores Internacionales: Lo que Debes Saber | Jose Anzola',
      },
      {
        name: 'description',
        content:
          '¿Estás pensando en vender tu casa en Miami a compradores internacionales? Conoce quiénes son, cómo funcionan las compras en efectivo y con financiamiento, qué documentos necesitarás y cómo promocionar tu propiedad en el extranjero.',
      },
    ],
  }),
  component: ArticlePage,
})

// ---- COLORS ----
const GOLD = '#9a7429'
const DARK = '#1a1a1a'
const TEXT = '#333333'
const GRAY = '#6b6b6b'
const LINE = '#e5e2dc'
const BEIGE = '#f3f1ec'

// ---- STYLES ----
const pageStyle = {
  maxWidth: '740px',
  margin: '0 auto',
  padding: '56px 24px 80px',
}

const backLinkStyle = {
  display: 'inline-block',
  marginBottom: '28px',
  fontSize: '15px',
  color: GOLD,
  textDecoration: 'none',
  fontWeight: 600,
}

const eyebrowStyle = {
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.18em',
  textTransform: 'uppercase' as const,
  color: GOLD,
  marginBottom: '16px',
}

const h1Style = {
  fontSize: 'clamp(30px, 5vw, 44px)',
  fontWeight: 700,
  lineHeight: 1.15,
  color: DARK,
  marginBottom: '20px',
}

const bylineStyle = {
  fontSize: '15px',
  color: GRAY,
  paddingBottom: '28px',
  marginBottom: '36px',
  borderBottom: `1px solid ${LINE}`,
}

const photoStyle = {
  width: '100%',
  height: 'auto',
  borderRadius: '12px',
  marginBottom: '36px',
  display: 'block',
}

const h2Style = {
  fontSize: '26px',
  fontWeight: 700,
  lineHeight: 1.25,
  color: DARK,
  marginTop: '48px',
  marginBottom: '14px',
}

const pStyle = {
  fontSize: '18px',
  lineHeight: 1.75,
  color: TEXT,
  marginBottom: '20px',
}

const introStyle = { ...pStyle, fontSize: '20px', color: DARK }

const listStyle = {
  listStyleType: 'disc' as const,
  paddingLeft: '26px',
  marginBottom: '20px',
}

const liStyle = {
  fontSize: '18px',
  lineHeight: 1.7,
  color: TEXT,
  marginBottom: '12px',
}

const tipBoxStyle = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderLeft: `4px solid ${GOLD}`,
  borderRadius: '8px',
  padding: '18px 22px',
  marginBottom: '24px',
  fontSize: '17px',
  lineHeight: 1.65,
  color: TEXT,
}

const ctaBoxStyle = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderRadius: '12px',
  padding: '36px 28px',
  marginTop: '56px',
  textAlign: 'center' as const,
}

const ctaTitleStyle = {
  fontSize: '24px',
  fontWeight: 700,
  color: DARK,
  marginBottom: '10px',
}

const ctaTextStyle = {
  fontSize: '17px',
  lineHeight: 1.6,
  color: TEXT,
  marginBottom: '24px',
}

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

const noteStyle = {
  fontSize: '14px',
  color: GRAY,
  marginTop: '32px',
  lineHeight: 1.6,
}

function ArticlePage() {
  return (
    <main style={pageStyle}>
      <a href="/es/articles" style={backLinkStyle}>
        ← Todos los artículos
      </a>

      <p style={eyebrowStyle}>Guía para vendedores</p>

      <h1 style={h1Style}>
        Vender tu Casa en Miami a Compradores Internacionales: Lo que Debes Saber
      </h1>

      <p style={bylineStyle}>
        Por Jose Anzola | Compass Real Estate | Sur de Florida
      </p>

      <img
        src="/articlephoto6.jpg"
        alt="Horizonte de Miami y casas frente al agua al atardecer"
        style={photoStyle}
      />

      <p style={introStyle}>
        Miami siempre ha atraído a compradores de todas partes del mundo. Si
        estás pensando en vender tu casa en Miami a compradores internacionales,
        es importante conocer quiénes son, cómo suelen comprar y qué puedes
        esperar durante el proceso. La venta es muy similar a cualquier otra,
        aunque hay algunos pasos adicionales que conviene tener en cuenta.
      </p>

      <h2 style={h2Style}>1. ¿Quiénes son los compradores internacionales?</h2>

      <p style={pStyle}>
        Florida es el principal destino de los compradores internacionales de
        viviendas en Estados Unidos. Según el informe internacional de 2026 de
        la Asociación Nacional de Realtors (NAR), que abarca el período de abril
        de 2025 a marzo de 2026, Florida recibió aproximadamente el 20% de los
        compradores extranjeros a nivel nacional, especialmente de Canadá y
        América Latina. En todo el país, Canadá, México y China fueron los tres
        principales países de origen.
      </p>

      <p style={pStyle}>
        También es importante entender que el término "comprador internacional"
        puede referirse a diferentes tipos de personas:
      </p>

      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Compradores que viven en el extranjero:</strong> buscan una
          casa de vacaciones, una propiedad para sus familiares o una inversión
          en Miami.
        </li>
        <li style={liStyle}>
          <strong>Inmigrantes recientes y personas con visa:</strong> ya viven
          en Estados Unidos. Según NAR, este grupo representó más de la mitad
          de las compras extranjeras en todo el país.
        </li>
      </ul>

      <p style={pStyle}>
        Cada tipo de comprador puede tener objetivos, plazos y necesidades de
        financiamiento diferentes. Por eso, es importante entender quiénes
        están interesados en tu propiedad.
      </p>

      <h2 style={h2Style}>2. Compras en efectivo y opciones de financiamiento</h2>

      <p style={pStyle}>
        Los compradores internacionales tienen mayor probabilidad de pagar en
        efectivo. NAR encontró que el 48% de los compradores extranjeros pagó
        el precio completo en efectivo, en comparación con el 28% de todos los
        compradores de viviendas existentes. Para un vendedor, una oferta en
        efectivo puede ser atractiva porque elimina la necesidad de depender
        de un prestamista hipotecario.
      </p>

      <p style={pStyle}>
        Los compradores que necesitan financiamiento suelen utilizar programas
        de préstamos diseñados para personas que no residen en Estados Unidos.
        Estos préstamos generalmente requieren un pago inicial más alto y
        documentación adicional. Además, los prestamistas pueden evaluar los
        ingresos, los activos y el historial crediticio del comprador de una
        manera diferente a la de un comprador estadounidense tradicional.
      </p>

      <div style={tipBoxStyle}>
        <strong>Consejo para vendedores:</strong> ya sea que recibas una oferta
        en efectivo o con financiamiento, revisa el comprobante de fondos o la
        aprobación del préstamo del comprador, no solamente el precio ofrecido.
        Una buena oferta es aquella que realmente puede llegar al cierre.
      </div>

      <h2 style={h2Style}>3. Plazos y documentación</h2>

      <p style={pStyle}>
        Una venta a un comprador internacional puede avanzar tan rápido como
        cualquier otra, pero algunos pasos pueden tomar un poco más de tiempo.
        Estos son algunos aspectos que debes tener en cuenta:
      </p>

      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Fondos provenientes del extranjero:</strong> las transferencias
          bancarias internacionales pueden tardar más. Por eso, es importante
          consultar con el equipo del comprador cómo y cuándo llegará el dinero.
        </li>
        <li style={liStyle}>
          <strong>Identificación y documentos:</strong> las compañías de títulos
          de propiedad pueden solicitar identificación e información adicional
          del comprador.
        </li>
        <li style={liStyle}>
          <strong>Firma de documentos desde el extranjero:</strong> algunos
          compradores firman a distancia o mediante un representante, lo que
          puede agregar pasos al proceso de cierre.
        </li>
        <li style={liStyle}>
          <strong>Aprobación de la asociación:</strong> si estás vendiendo un
          condominio o una propiedad dentro de una asociación de propietarios
          (HOA), la asociación podría tener que revisar al comprador, lo que
          puede afectar los plazos.
        </li>
      </ul>

      <p style={pStyle}>
        Como los requisitos pueden variar, contar con una compañía de títulos
        con experiencia y un abogado especializado en bienes raíces es
        importante. Si tú mismo no eres residente de Estados Unidos, consulta
        con un profesional de impuestos desde el principio para entender cómo
        podrían aplicarse las reglas de retención de impuestos a tu venta.
      </p>

      <h2 style={h2Style}>4. Cómo llegan las propiedades a compradores en el extranjero</h2>

      <p style={pStyle}>
        Muchos compradores internacionales comienzan su búsqueda por internet,
        incluso mucho antes de visitar Miami. Por eso, la presentación de tu
        propiedad en línea es especialmente importante. Estos son algunos
        elementos que pueden ayudar a que tu casa destaque:
      </p>

      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Fotografías y videos profesionales:</strong> los compradores
          que no pueden visitar la propiedad de inmediato dependen de buenas
          imágenes y recorridos virtuales.
        </li>
        <li style={liStyle}>
          <strong>Información clara:</strong> proporcionar datos precisos sobre
          impuestos, cuotas de asociaciones, reglas de alquiler y políticas del
          edificio ayuda a los compradores a tomar decisiones con confianza.
        </li>
        <li style={liStyle}>
          <strong>Amplia exposición:</strong> tu propiedad se publica en el MLS
          y se comparte en importantes portales inmobiliarios. También la
          promociono mediante las herramientas de marketing de Compass y mis
          propios canales en línea.
        </li>
        <li style={liStyle}>
          <strong>Redes de agentes:</strong> muchos compradores internacionales
          trabajan con su propio agente. Por eso, conectar con agentes que
          atienden a clientes en el extranjero puede ayudar a presentar tu
          propiedad a las personas adecuadas.
        </li>
      </ul>

      <h2 style={h2Style}>5. Trabajar con Jose</h2>

      <p style={pStyle}>
        Vender a un comprador internacional no tiene por qué ser complicado.
        Como agente inmobiliario de Compass en el sur de Florida, puedo ayudarte
        a establecer el precio de tu casa, presentarla de manera atractiva en
        internet, revisar las ofertas cuidadosamente y mantener la venta
        encaminada hasta el cierre. Si tú o tus compradores prefieren
        comunicarse en español, también puedo ayudarlos en español.
      </p>

      <p style={pStyle}>
        Si estás considerando vender tu propiedad, con gusto puedo explicarte
        tus opciones. Sin presión y sin compromiso.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>
          ¿Estás pensando en vender tu casa en Miami?
        </p>

        <p style={ctaTextStyle}>
          Comunícate con Jose para conversar sobre tus plazos, el precio de tu
          propiedad y cómo llegar a los compradores adecuados.
        </p>

        <a href="/es/contact" style={buttonStyle}>
          Hablar con Jose
        </a>
      </div>

      <p style={noteStyle}>
        Nota sobre las fuentes: las estadísticas sobre compradores provienen
        del informe 2026 de la Asociación Nacional de Realtors (NAR), titulado
        International Transactions in U.S. Residential Real Estate, que abarca
        el período de abril de 2025 a marzo de 2026. Las cifras corresponden
        a datos nacionales.
      </p>

      <p style={noteStyle}>
        Este artículo contiene información general y no constituye
        asesoramiento legal, fiscal o financiero. Consulta con un abogado
        autorizado y un profesional de impuestos sobre tu situación particular.
      </p>

      <p style={noteStyle}>
        Jose Anzola es agente inmobiliario de Compass en el sur de Florida y
        ayuda a propietarios y compradores en Miami-Dade y las áreas
        circundantes.
      </p>
    </main>
  )
}
