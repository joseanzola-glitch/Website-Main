
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/es/articles/what-is-my-home-worth-in-miami-dade',
)({
  head: () => ({
    meta: [
      {
        title:
          '¿Cuánto Vale Mi Casa en Miami-Dade? 5 Maneras de Averiguarlo | Jose Anzola',
      },
      {
        name: 'description',
        content:
          '¿Quieres saber cuánto vale tu casa en Miami-Dade? Descubre 5 maneras de conocer su valor, desde estimaciones en línea hasta una valoración sin compromiso con Jose Anzola.',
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

const backLinkStyle = {
  display: 'inline-block',
  marginBottom: '28px',
  fontSize: '15px',
  color: GOLD,
  textDecoration: 'none',
  fontWeight: 600,
}

const disclaimerStyle = {
  fontSize: '13px',
  color: GRAY,
  marginTop: '32px',
  lineHeight: 1.6,
}

const photoStyle = {
  width: '100%',
  height: 'auto',
  borderRadius: '12px',
  marginBottom: '36px',
  display: 'block',
}

function ArticlePage() {
  return (
    <main style={pageStyle}>
      <a href="/es/articles" style={backLinkStyle}>
        ← Todos los artículos
      </a>

      <p style={eyebrowStyle}>Guía para vendedores</p>

      <h1 style={h1Style}>
        ¿Cuánto Vale Mi Casa en Miami-Dade? 5 Maneras de Averiguarlo
      </h1>

      <p style={bylineStyle}>
        Por Jose Anzola, Compass Real Estate
      </p>

      <img
        src="/articlephoto1.jpg"
        alt="Casa en Miami-Dade con un letrero de Se Vende"
        style={photoStyle}
      />

      <p style={introStyle}>
        Si tienes una casa en Miami-Dade, tarde o temprano te preguntarás:
        "¿Cuánto vale mi casa?". Quizás estés pensando en vender, simplemente
        tengas curiosidad o la venta de la casa de un vecino te haya hecho
        preguntarte cuánto podría valer la tuya. Sea cual sea la razón, conocer
        su valor es importante, y la respuesta no siempre es tan sencilla como
        escribir tu dirección en una página web.
      </p>

      <p style={pStyle}>
        Los valores inmobiliarios en el sur de Florida pueden cambiar de una
        calle a otra e incluso de un edificio a otro. Aquí tienes cinco maneras
        de averiguar cuánto vale tu casa, en el orden en que recomiendo
        utilizarlas.
      </p>

      <h2 style={h2Style}>
        1. Lo que las estimaciones en línea pueden y no pueden mostrar
      </h2>

      <p style={pStyle}>
        Las herramientas en línea para calcular el valor de una vivienda son
        un buen punto de partida. Utilizan registros públicos y ventas recientes
        para ofrecer una cifra rápida, y solo tardan unos 30 segundos. Utiliza
        ese número como una referencia aproximada, no como el precio definitivo
        de tu propiedad.
      </p>

      <p style={pStyle}>
        Esto es lo que esas herramientas no pueden ver: el interior de tu casa.
        No saben si acabas de renovar la cocina, reemplazar el techo o instalar
        ventanas resistentes al impacto. Tampoco saben si tu unidad tiene una
        excelente vista o si tu calle tiene mucho ruido. Dos casas que parecen
        idénticas en los registros pueden tener valores muy diferentes cuando
        entras por la puerta.
      </p>

      <h2 style={h2Style}>2. Ventas recientes de propiedades similares en tu zona</h2>

      <p style={pStyle}>
        Los profesionales inmobiliarios las llaman "comparables" o "comps".
        Se trata de propiedades similares a la tuya que se vendieron
        recientemente en las cercanías. Las mejores comparables están cerca de
        tu casa, tienen un tamaño y estilo similares y se vendieron durante los
        últimos meses. Si tienes un condominio, las mejores comparaciones suelen
        ser unidades de tu propio edificio o de uno muy parecido.
      </p>

      <p style={pStyle}>
        Un consejo: fíjate en cuánto se vendieron realmente las propiedades,
        no solamente en el precio al que fueron anunciadas. El precio de
        publicación es lo que el vendedor espera recibir. El precio de venta
        refleja lo que un comprador estuvo dispuesto a pagar. También es útil
        revisar las propiedades que están actualmente a la venta en tu zona,
        porque representan la competencia que tendrías si decides vender.
      </p>

      <h2 style={h2Style}>
        3. Condición, mejoras, vistas y ubicación
      </h2>

      <p style={pStyle}>
        Aquí es donde las propiedades de Miami-Dade realmente empiezan a
        diferenciarse. Hay varios factores que pueden aumentar o reducir el
        valor de tu casa:
      </p>

      <p style={pStyle}>
        La condición y las mejoras son importantes. Las cocinas y los baños
        renovados, un techo más nuevo, un sistema de aire acondicionado reciente
        y las ventanas resistentes al impacto suelen atraer a los compradores
        de esta zona. La ubicación también importa, incluyendo qué tan cerca
        estás del agua, si tienes vistas al agua y cómo es tu calle. En los
        condominios, los compradores prestan mucha atención a las cuotas
        mensuales de la asociación y a la condición general del edificio.
      </p>

      <p style={pStyle}>
        Una buena valoración toma todos estos factores en cuenta. Esta es una
        de las principales razones por las que visitar la propiedad siempre
        ofrece una perspectiva más completa que una página web.
      </p>

      <h2 style={h2Style}>
        4. Opinión de precio de un agente vs. tasación profesional
      </h2>

      <p style={pStyle}>
        Estas dos herramientas suelen confundirse, pero tienen propósitos
        diferentes.
      </p>

      <p style={pStyle}>
        Una tasación profesional es un informe formal del valor de una propiedad
        elaborado por un tasador autorizado. Generalmente la solicita un banco
        cuando un comprador necesita financiamiento o cuando un propietario
        refinancia su hipoteca. La opinión de precio de un agente inmobiliario
        compara tu casa con las ventas recientes y la competencia actual para
        responder una pregunta práctica: ¿por cuánto podría vender realmente
        esta propiedad en el mercado actual y qué precio debería establecerse
        para atraer compradores?
      </p>

      <p style={pStyle}>
        Si estás pensando en vender, la opinión de precio de un agente suele
        ser el mejor primer paso y no tiene ningún costo.
      </p>

      <h2 style={h2Style}>
        5. Solicita una valoración de tu casa sin compromiso con Jose
      </h2>

      <p style={pStyle}>
        La manera más precisa de conocer el valor de tu casa es pedirle a alguien
        que trabaja en tu vecindario que la evalúe. Cuando me solicitas una
        valoración, reviso las ventas recientes de propiedades en tu zona,
        tomo en cuenta la condición y las características de tu casa y te
        explico el rango de precio que esperaría obtener en el mercado actual.
        También te explico cómo establecería el precio si decides vender.
      </p>

      <p style={pStyle}>
        No hay presión ni compromiso. Si decides esperar, al menos sabrás cuál
        es la situación actual de tu propiedad. Y si decides vender, ya tendrás
        un plan preparado.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>
          ¿Listo para descubrir cuánto vale tu casa?
        </p>

        <p style={ctaTextStyle}>
          Envíame un mensaje y me pondré en contacto contigo para ofrecerte
          una valoración de tu propiedad sin compromiso.
        </p>

        <a href="/es/seller-valuation" style={buttonStyle}>
          Conocer el valor de mi casa
        </a>
      </div>

      <p style={disclaimerStyle}>
        Este artículo contiene información general y no constituye una
        tasación profesional ni garantiza el valor de una propiedad.
      </p>
    </main>
  )
}
