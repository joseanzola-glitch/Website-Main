
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/es/articles/getting-your-miami-home-ready-to-sell-before-the-holidays',
)({
  head: () => ({
    meta: [
      {
        title:
          'Cómo Preparar tu Casa en Miami para Venderla Antes de las Fiestas: Lista de 10 Pasos | Jose Anzola',
      },
      {
        name: 'description',
        content:
          '¿Quieres preparar tu casa para venderla en Miami? Sigue esta sencilla lista de 10 pasos, desde organizar y limpiar hasta mejorar la presentación, reunir documentos y establecer el precio.',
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
  marginTop: '44px',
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
        Cómo Preparar tu Casa en Miami para Venderla Antes de las Fiestas:
        Lista de 10 Pasos
      </h1>

      <p style={bylineStyle}>
        Por Jose Anzola | Compass Real Estate | Sur de Florida
      </p>

      <img
        src="/articlephoto4.jpg"
        alt="Sala de estar luminosa y ordenada, preparada para vender una casa en Miami"
        style={photoStyle}
      />

      <p style={introStyle}>
        Si te preguntas cómo preparar tu casa para venderla en Miami, la buena
        noticia es que los pasos más importantes son sencillos: una casa limpia,
        luminosa, bien presentada y con el precio adecuado. Con la temporada de
        fiestas acercándose, un poco de planificación ahora puede ayudarte a
        mostrar tu propiedad a compradores que todavía están buscando
        activamente.
      </p>

      <p style={pStyle}>
        Aquí tienes una lista de 10 pasos que puedes completar poco a poco,
        dedicando un fin de semana a la vez. No tienes que hacerlo todo.
        Comienza por el primer paso y avanza según lo que tenga sentido para tu
        casa.
      </p>

      <h2 style={h2Style}>1. Organiza y despeja cada habitación</h2>
      <p style={pStyle}>
        Los compradores quieren imaginar cómo sería vivir en tu casa, y eso
        puede ser difícil cuando los estantes y las superficies están llenos.
        Despeja las encimeras de la cocina, organiza los armarios y guarda los
        muebles adicionales, las fotografías personales y las colecciones.
      </p>

      <div style={tipBoxStyle}>
        <strong>Consejo:</strong> todo lo que empaques ahora será un adelanto
        del trabajo que tendrás que hacer cuando llegue el momento de mudarte.
      </div>

      <h2 style={h2Style}>2. Haz una limpieza profunda, incluyendo las ventanas</h2>
      <p style={pStyle}>
        Una casa impecable transmite cuidado y mantenimiento. Limpia las
        ventanas para que entre la luz natural del sur de Florida y no olvides
        los detalles que los compradores suelen notar: zócalos, juntas de los
        azulejos, electrodomésticos, ventiladores de techo y garaje. Si tienes
        poco tiempo, contratar un servicio profesional de limpieza puede ser
        una buena inversión.
      </p>

      <h2 style={h2Style}>3. Realiza pequeñas reparaciones</h2>
      <p style={pStyle}>
        Arregla los detalles pequeños: grifos que gotean, manijas flojas,
        azulejos agrietados, mosquiteros rotos, puertas que se atascan y
        bombillas fundidas. Estos pequeños problemas pueden hacer que los
        compradores se pregunten qué otros trabajos de mantenimiento se han
        dejado pendientes.
      </p>

      <h2 style={h2Style}>4. Renueva la pintura con tonos neutros</h2>
      <p style={pStyle}>
        Una capa de pintura fresca es una de las maneras más sencillas de
        actualizar la apariencia de una casa. Los blancos suaves, grises
        cálidos y tonos beige claros funcionan bien porque permiten que los
        compradores imaginen su propio estilo. Incluso retocar las marcas y
        manchas en las paredes puede hacer una gran diferencia.
      </p>

      <h2 style={h2Style}>5. Mejora la apariencia exterior de tu casa</h2>
      <p style={pStyle}>
        Los compradores comienzan a formarse una opinión antes de entrar por
        la puerta. Recorta los arbustos y las palmeras, renueva el mantillo,
        lava a presión la entrada y los caminos, y limpia la puerta principal.
        Un felpudo nuevo, números de casa visibles y algunas plantas en macetas
        pueden mejorar mucho la presentación.
      </p>

      <h2 style={h2Style}>6. Mejora la iluminación</h2>
      <p style={pStyle}>
        Una iluminación clara y uniforme hace que los espacios parezcan más
        amplios y acogedores. Reemplaza las bombillas tenues o diferentes entre
        sí por bombillas de luz blanca cálida, limpia las lámparas y abre las
        persianas. Antes de las visitas y las fotografías, enciende todas las
        luces de la casa.
      </p>

      <h2 style={h2Style}>7. Prepara las habitaciones principales</h2>
      <p style={pStyle}>
        No necesitas preparar toda la casa. Concéntrate en los espacios que
        más les importan a los compradores: la sala, la cocina, la habitación
        principal y las áreas exteriores. Organiza los muebles para que cada
        espacio tenga buena circulación, mantén la ropa de cama y la decoración
        sencillas, y prepara el patio o el área de la piscina para que luzcan
        listas para disfrutarse.
      </p>

      <div style={tipBoxStyle}>
        <strong>Consejo para las fiestas:</strong> si decoras tu casa para la
        temporada, mantén los adornos sencillos y en tonos neutros para que los
        compradores puedan imaginarse viviendo allí.
      </div>

      <h2 style={h2Style}>8. Contrata fotografía profesional</h2>
      <p style={pStyle}>
        La mayoría de los compradores ven tu casa en internet antes de
        visitarla, por lo que las fotografías son la primera impresión de tu
        propiedad. Programa la sesión después de terminar la limpieza, la
        preparación de los espacios y las mejoras exteriores. En el sur de
        Florida, mostrar buenas fotografías de las áreas exteriores, la piscina
        o las vistas puede marcar una gran diferencia.
      </p>

      <h2 style={h2Style}>9. Reúne los documentos (HOA y permisos)</h2>
      <p style={pStyle}>
        Tener la documentación lista puede ayudar a que la venta avance sin
        contratiempos cuando encuentres un comprador interesado. Comienza a
        reunir lo siguiente:
      </p>

      <ul style={listStyle}>
        <li style={liStyle}>
          Información de contacto de la asociación de propietarios (HOA) o
          del condominio, sus reglas y detalles sobre las cuotas.
        </li>
        <li style={liStyle}>
          Permisos y recibos de renovaciones y reparaciones importantes.
        </li>
        <li style={liStyle}>
          Garantías o registros de mantenimiento del techo, aire acondicionado
          y electrodomésticos.
        </li>
        <li style={liStyle}>
          Una copia del plano topográfico de la propiedad (survey), si lo tienes.
        </li>
      </ul>

      <p style={pStyle}>
        Cada propiedad es diferente, y puedo orientarte sobre cuáles documentos
        serán importantes para la venta de tu casa.
      </p>

      <h2 style={h2Style}>10. Reúnete con Jose para hablar del precio</h2>
      <p style={pStyle}>
        Una vez que tu casa esté lista, llega el paso más importante: establecer
        el precio. Revisaremos las ventas recientes de propiedades similares
        en tu zona, la competencia actual y las condiciones y características
        de tu casa. Después, prepararemos una estrategia de precio y un
        calendario que se ajusten a tus objetivos.
      </p>

      <p style={pStyle}>
        No tienes que completar toda la lista antes de comenzar. Si quieres
        saber qué mejoras valen la pena y cuáles puedes dejar para después,
        podemos recorrer tu casa juntos. Sin presión y sin compromiso.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>¿Listo para comenzar?</p>

        <p style={ctaTextStyle}>
          Programa una reunión con Jose para hablar del precio y preparar un
          plan para vender tu casa.
        </p>

        <a
          href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
          target="_blank"
          rel="noopener noreferrer"
          style={buttonStyle}
        >
          Programar una reunión
        </a>
      </div>

      <p style={noteStyle}>
        Este artículo contiene información general y no constituye
        asesoramiento legal o financiero ni garantiza resultados.
      </p>

      <p style={noteStyle}>
        Jose Anzola es agente inmobiliario de Compass en el sur de Florida y
        ayuda a propietarios y compradores en Miami-Dade y las áreas
        circundantes.
      </p>
    </main>
  )
}
