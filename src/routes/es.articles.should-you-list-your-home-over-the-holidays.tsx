import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/es/articles/should-you-list-your-home-over-the-holidays')({
  head: () => ({
    meta: [
      { title: '¿Debe Poner Su Casa en Venta Durante las Fiestas? | Jose Anzola' },
      {
        name: 'description',
        content: '¿Piensa vender su casa durante las fiestas? Conozca las ventajas y desventajas de publicar a finales de diciembre, cómo manejar las visitas, qué decoración ayuda y cómo fijar el precio.',
      },
    ],
    links: [
      {
        rel: 'alternate',
        hrefLang: 'en',
        href: 'https://joseguillermoanzola.com/articles/should-you-list-your-home-over-the-holidays',
      },
      {
        rel: 'alternate',
        hrefLang: 'es',
        href: 'https://joseguillermoanzola.com/es/articles/should-you-list-your-home-over-the-holidays',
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
const pageStyle = { maxWidth: '740px', margin: '0 auto', padding: '56px 24px 80px' }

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
  textTransform: 'uppercase',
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

const h3Style = {
  fontSize: '20px',
  fontWeight: 700,
  color: DARK,
  marginTop: '28px',
  marginBottom: '10px',
}

const pStyle = {
  fontSize: '18px',
  lineHeight: 1.75,
  color: TEXT,
  marginBottom: '20px',
}

const introStyle = { ...pStyle, fontSize: '20px', color: DARK }

const listStyle = {
  listStyleType: 'disc',
  paddingLeft: '26px',
  marginBottom: '20px',
}

const liStyle = {
  fontSize: '18px',
  lineHeight: 1.7,
  color: TEXT,
  marginBottom: '12px',
}

const linkStyle = { color: GOLD, fontWeight: 600, textDecoration: 'underline' }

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
  textAlign: 'center',
}

const ctaTitleStyle = { fontSize: '24px', fontWeight: 700, color: DARK, marginBottom: '10px' }

const ctaTextStyle = { fontSize: '17px', lineHeight: 1.6, color: TEXT, marginBottom: '24px' }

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

const noteStyle = { fontSize: '14px', color: GRAY, marginTop: '32px', lineHeight: 1.6 }

function ArticlePage() {
  return (
    <main style={pageStyle}>
      <a href="/articles" style={backLinkStyle}>
        ← Ver todos los artículos (en inglés)
      </a>

      <p style={eyebrowStyle}>Momento de Vender</p>
      <h1 style={h1Style}>¿Debe Poner Su Casa en Venta Durante las Fiestas?</h1>
      <p style={bylineStyle}>Por Jose Anzola | Compass Real Estate | Sur de la Florida</p>

      <img
        src="/articlephoto7.jpg"
        alt="Fachada acogedora de una casa con luces navideñas sencillas al anochecer"
        style={photoStyle}
      />

      <p style={introStyle}>
        Vender una casa durante las fiestas sorprende a muchos propietarios.
        Muchos piensan que finales de diciembre es una época sin movimiento y
        deciden esperar hasta la primavera. La realidad es más equilibrada.
        Publicar su casa durante las fiestas puede funcionar muy bien para la
        propiedad adecuada y con el plan correcto, pero también puede no ser
        buena idea si su agenda o su casa todavía no están listas. Así puede
        decidir.
      </p>

      <h2 style={h2Style}>1. Ventajas y Desventajas de Publicar a Finales de Diciembre</h2>

      <h3 style={h3Style}>Las ventajas</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Menos competencia:</strong> muchos vendedores esperan hasta
          después del Año Nuevo, así que normalmente hay menos casas entre las
          cuales elegir. Su propiedad puede destacar.
        </li>
        <li style={liStyle}>
          <strong>Compradores motivados:</strong> las personas que siguen
          buscando casa durante las fiestas suelen hablar en serio. Algunos se
          están mudando, otros tienen días libres del trabajo y otros visitan el
          sur de la Florida por la temporada y están listos para comprar.
        </li>
        <li style={liStyle}>
          <strong>Excelente clima:</strong> los días secos y soleados del
          invierno en el sur de la Florida hacen que las casas luzcan mejor,
          tanto en persona como en las fotos.
        </li>
      </ul>

      <h3 style={h3Style}>Las desventajas</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Agendas ocupadas:</strong> los viajes, las reuniones familiares
          y los eventos pueden significar menos visitas en ciertos días.
        </li>
        <li style={liStyle}>
          <strong>Respuestas más lentas:</strong> los prestamistas, las
          compañías de título y los inspectores pueden tener horarios reducidos
          durante las fiestas, lo que puede alargar algunas partes del proceso.
        </li>
        <li style={liStyle}>
          <strong>Su propio calendario:</strong> mantener la casa lista para
          mostrar mientras recibe a su familia o viaja requiere esfuerzo.
        </li>
      </ul>

      <p style={pStyle}>
        Para una visión más amplia sobre el mejor momento para vender, consulte
        nuestra guía (en inglés):{' '}
        <a href="/articles/best-time-to-sell-a-home-in-south-florida" style={linkStyle}>
          el mejor momento para vender una casa en el sur de la Florida
        </a>
        .
      </p>

      <h2 style={h2Style}>2. Las Visitas Durante los Días Festivos</h2>
      <p style={pStyle}>
        La clave para las visitas durante las fiestas es la flexibilidad. Los
        compradores tienen poco tiempo, así que mientras más fácil les haga ver
        su casa, mejor. Algunos hábitos sencillos ayudan:
      </p>
      <ul style={listStyle}>
        <li style={liStyle}>
          Esté abierto a visitas con poco aviso, incluyendo las noches y los
          fines de semana.
        </li>
        <li style={liStyle}>
          Planifique con anticipación los días festivos más importantes. Decida
          qué días no habrá visitas y deje que su agente comparta ese calendario
          con tiempo.
        </li>
        <li style={liStyle}>
          Mantenga la casa lista cada día: camas hechas, superficies despejadas
          y la basura afuera.
        </li>
        <li style={liStyle}>
          Ofrezca buenas fotos, videos y recorridos virtuales para los
          compradores que estén de viaje o fuera de la ciudad.
        </li>
      </ul>
      <div style={tipBoxStyle}>
        <strong>Consejo:</strong> sea flexible también con las fechas límite de
        las ofertas y con las fechas de cierre. Es normal que el proceso tome un
        poco más de tiempo durante las fiestas, y un vendedor flexible resulta
        atractivo para los compradores.
      </div>

      <h2 style={h2Style}>3. La Decoración Navideña: Lo Que Ayuda y Lo Que Perjudica</h2>
      <p style={pStyle}>
        Un toque festivo puede hacer que una casa se sienta acogedora. Demasiada
        decoración puede distraer de la casa en sí. La meta es que los
        compradores se imaginen sus propias fiestas aquí.
      </p>

      <h3 style={h3Style}>Lo que ayuda</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          Detalles sencillos y de buen gusto, como una corona, luces blancas
          suaves o un árbol pequeño.
        </li>
        <li style={liStyle}>
          Colores neutros que combinen con el estilo de su casa.
        </li>
        <li style={liStyle}>
          Iluminación cálida en el interior, con todas las lámparas y luces
          encendidas durante las visitas.
        </li>
      </ul>

      <h3 style={h3Style}>Lo que perjudica</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          Exhibiciones grandes, figuras inflables o adornos que bloquean los
          pasillos y esconden lo mejor de su casa.
        </li>
        <li style={liStyle}>
          Decoración personal o religiosa muy marcada, que hace más difícil que
          todos los compradores se imaginen viviendo allí.
        </li>
        <li style={liStyle}>
          El desorden, los cables y las superficies llenas, que hacen que los
          cuartos se vean más pequeños.
        </li>
        <li style={liStyle}>
          Aromas navideños muy fuertes que pueden abrumar a los compradores.
        </li>
      </ul>
      <p style={pStyle}>
        Si va a tomar las fotos de la publicación, mantenga la decoración al
        mínimo. Las fotos permanecen en internet mucho después de que terminan
        las fiestas, y un estilo limpio y atemporal funciona durante todo el año.
      </p>

      <h2 style={h2Style}>4. Cómo Fijar el Precio con Menos Casas en Competencia</h2>
      <p style={pStyle}>
        Tener menos casas en competencia puede jugar a su favor, pero no es una
        razón para fijar un precio demasiado alto. Los compradores siguen
        comparando su casa con las ventas recientes, y un precio inflado puede
        hacer que su propiedad se quede sin vender mientras se desvanece el
        mejor interés inicial.
      </p>
      <p style={pStyle}>
        Un buen precio empieza con las ventas comparables recientes en su
        vecindario o edificio, las casas que están a la venta cerca de usted y
        el estado y las características de su propiedad. Cuando hay menos
        competencia, una casa con el precio correcto puede atraer atención
        rápidamente.
      </p>

      <h2 style={h2Style}>5. Hable con Jose Sobre un Plan para Enero</h2>
      <p style={pStyle}>
        No tiene que elegir entre publicar ahora o esperar hasta la primavera.
        Muchos vendedores aprovechan las fiestas para prepararse y luego
        publican a principios de enero, cuando los compradores regresan al
        mercado con nuevos planes para el año. De esa forma, su casa está lista,
        las fotos están hechas y el precio está definido antes de que empiece la
        siguiente ola de compradores.
      </p>
      <p style={pStyle}>
        Como agente de bienes raíces con Compass en el sur de la Florida, puedo
        evaluar su casa, su vecindario y sus metas, y ayudarle a decidir si
        conviene publicar ahora o crear un plan para enero. Sin presión y sin
        compromiso.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>¿Está pensando en vender?</p>
        <p style={ctaTextStyle}>
          Contacte a Jose para crear un plan de venta que se ajuste a su casa y a
          su calendario.
        </p>
        <a href="/es/contact" style={buttonStyle}>
          Planificar Mi Venta en Enero
        </a>
      </div>

      <p style={noteStyle}>
        Este artículo es información general. Las condiciones del mercado y el
        momento adecuado varían según el vecindario y la propiedad.
      </p>
      <p style={noteStyle}>
        Jose Anzola es agente de bienes raíces con Compass en el sur de la
        Florida y ayuda a propietarios y compradores en Miami-Dade y sus
        alrededores.
      </p>
    </main>
  )
}
