import { createFileRoute } from '@tanstack/react-router'
import { ArticleLayout } from '../components/ArticleLayout'
import type { ArticleContent } from '../components/ArticleLayout'

export const Route = createFileRoute('/es/articles/living-in-miami-shores-neighborhood-guide')({
  head: () => ({
    meta: [
      { title: 'Vivir en Miami Shores: Guía del Vecindario para Compradores y Vendedores | Jose Anzola' },
      {
        name: 'description',
        content: '¿Piensa en casas en venta en Miami Shores? Explore los tipos de casas y precios, los parques, la gastronomía, las escuelas y los tiempos de traslado en la Village Beautiful, con un agente local de Compass.',
      },
    ],
  }),
  component: ArticlePageEs,
})

const content: ArticleContent = {
  eyebrow: 'Guía del Vecindario',
  title: 'Vivir en Miami Shores: Guía del Vecindario para Compradores y Vendedores',
  byline: 'Por Jose Anzola | Compass Real Estate | Sur de Florida',
  photo: '/living-in-miami-shores-guide.jpg',
  photoAlt: 'Calle arbolada en Miami Shores, Florida',
  intro:
    'Si busca casas en venta en Miami Shores, está mirando uno de los rincones más encantadores de Miami-Dade. Conocida como "The Village Beautiful" (la Villa Hermosa), Miami Shores combina el ambiente de un pueblo pequeño con el acceso de una gran ciudad. Ya sea que piense comprar o vender aquí, esta guía explica qué hace especial a la villa.',
  blocks: [
    { h2: '1. Resumen Rápido de Miami Shores' },
    {
      p: 'Miami Shores es una villa dentro de la ciudad, justo al norte del núcleo urbano de Miami, entre Biscayne Boulevard y la bahía de Biscayne. Fue establecida en 1932 y conserva un ambiente tranquilo y de buena vecindad. Piense en calles arboladas, robles que dan sombra y un fuerte sentido de comunidad.',
    },
    {
      p: 'La villa está formada en su mayoría por casas unifamiliares, con solo un pequeño número de propiedades multifamiliares. Su pequeño distrito comercial del centro recorre la Northeast 2nd Avenue, y Barry University y el Miami Shores Country Club forman parte de la identidad de la villa.',
    },
    {
      p: 'Para muchos compradores, ese es el atractivo: un vecindario residencial que aun así se siente cerca de todo.',
    },

    { h2: '2. Tipos de Casas y Rangos de Precio Típicos' },
    {
      p: 'Si quiere una casa con jardín, Miami Shores es un excelente lugar para buscar. La mayoría de las casas aquí son unifamiliares, y se encuentran distintos tamaños y estilos, desde casas acogedoras para quienes comienzan hasta propiedades renovadas más grandes y casas más cercanas a la bahía.',
    },
    {
      p: 'Los precios varían ampliamente según el tamaño, el estado, el lote y la ubicación dentro de la villa. Según una búsqueda en el MLS de listados activos a mediados de noviembre de 2026, las casas unifamiliares en la zona de Miami Shores comienzan en aproximadamente $900,000 y llegan hasta varios millones, con muchos listados entre aproximadamente $1.2 millones y $3.5 millones. Las casas adosadas y los condominios de la zona circundante comienzan alrededor de los $300,000. Como referencia, el precio mediano de venta de casas unifamiliares del condado de Miami-Dade fue de $685,000 en julio de 2026, según Miami Realtors, por lo que Miami Shores se ubica muy por encima del condado en general.',
    },
    { h3: '¿Qué significa esto para usted?' },
    {
      ul: [
        '**Compradores:** Obtenga una idea clara de lo que su presupuesto puede comprar en la parte específica de la villa que le gusta.',
        '**Vendedores:** Su precio depende de las ventas recientes cercanas, del estado de su casa y de cualquier mejora. Un promedio de todo el condado no le dirá cuánto vale su casa.',
      ],
    },
    {
      p: 'Para conocer los precios actuales y las ventas recientes, pídale a Jose una búsqueda personalizada o un [valor de su casa](/seller-valuation).',
    },

    { h2: '3. Parques, Gastronomía y Escuelas' },
    { h3: 'Parques y recreación' },
    {
      p: 'Miami Shores Village cuenta con su propio Departamento de Parques y Recreación, un complejo recreativo, un centro acuático y un club de campo. Bayfront Park es un lugar popular para disfrutar de las vistas de la bahía de Biscayne. La Brockway Memorial Library también es una favorita de la comunidad.',
    },
    { h3: 'Gastronomía y compras' },
    {
      p: 'La villa tiene dos pequeñas zonas comerciales, a lo largo de la Northeast 2nd Avenue y de Biscayne Boulevard, pero muchos de los restaurantes populares de la zona están a poca distancia en auto. Esta es una guía rápida por vecindario:',
    },
    {
      ul: [
        '**MiMo / Upper East Side:** Pinch Kitchen + Bar (comida estadounidense, con jazz en vivo los miércoles y sábados), Battubelin (italiana) y Phuc Yea (platos para compartir de inspiración vietnamita).',
        '**North Miami:** Osteria, una favorita italiana del vecindario.',
        "**Design District:** Michael's Genuine Food & Drink (estadounidense contemporánea) y Nami Nori (hand rolls japoneses).",
        "**Little River:** Fooq's (mediterránea, en horno de leña) y Pastamarket (pasta italiana hecha a mano).",
        '**Bal Harbour y Edgewater:** Makoto (japonesa) y Amara at Paraiso (cenas frente al agua con sabores latinos) para una noche especial.',
      ],
    },
    { p: 'Los menús y horarios cambian, así que verifique antes de ir.' },
    { h3: 'Escuelas' },
    {
      p: 'Las escuelas públicas que sirven a la villa incluyen Miami Shores Elementary School, Horace Mann Middle School (en la cercana El Portal) y Miami Edison Senior High. La villa también alberga Doctors Charter School (grados 6 a 12). Hay varias opciones privadas, incluidas escuelas afiliadas a iglesias y programas Montessori, y Barry University está dentro de la villa.',
    },
    {
      p: '**Consejo para familias:** la zonificación escolar puede cambiar y depende de la dirección exacta, así que confirme siempre con las Escuelas Públicas del Condado de Miami-Dade antes de comprar.',
    },

    { h2: '4. Traslados y Cómo Moverse' },
    {
      p: 'La ubicación es una de las mayores ventajas de Miami Shores. La villa se encuentra entre la Interestatal 95 y Biscayne Boulevard, por lo que tiene dos rutas principales cerca.',
    },
    {
      ul: [
        '**Centro de Miami y Brickell:** A unas 8 millas al sur. Según el tráfico, el trayecto puede tomar entre 15 y 20 minutos.',
        '**Wynwood, el Design District y Midtown:** A solo minutos.',
        '**Aeropuerto Internacional de Miami:** A menos de 10 millas.',
        '**Aeropuerto Internacional de Fort Lauderdale-Hollywood:** A unas 17 millas al norte.',
      ],
    },
    {
      p: 'Como siempre en el sur de Florida, la hora pico puede sumar tiempo, así que pruebe su traslado en los horarios en que realmente viajaría.',
    },

    { h2: '5. Casas en Venta en la Zona + Contacte a Jose' },
    {
      p: 'Miami Shores tiene un número limitado de casas en el mercado en cada momento, y las mejores pueden venderse rápido. Eso hace que la orientación local sea especialmente valiosa.',
    },
    {
      listing: {
        photo: '/153.jpg',
        photoAlt: 'Casa renovada de un solo piso en 153 NE 109th Street en Miami Shores',
        label: 'Listado Destacado',
        title: '153 NE 109th Street, Miami Shores, FL 33161',
        price: '$1,980,000',
        paragraphs: [
          'Ubicada en una tranquila calle sin salida, esta casa de un solo piso con 4 dormitorios y 1,942 pies cuadrados ha sido completamente reimaginada desde los cimientos, conservando solo las paredes exteriores originales. Todo el trabajo se realizó con permisos de la Village of Miami Shores.',
          'En el interior encontrará techos altos, una cocina con electrodomésticos Thermador y lavavajillas Bosch, y clósets con acabados a la medida en cada dormitorio. Entre las mejoras importantes se incluyen un techo completamente nuevo, toda la plomería nueva, y un nuevo tanque séptico y campo de drenaje. En el exterior hay una piscina de agua salada recién construida, árboles maduros de mango y aguacate y un camino de entrada nuevo, todo en un lote de 9,225 pies cuadrados (aproximadamente 0.21 acres). Construida en 1946, ofrece el encanto de una dirección clásica de Miami Shores con la sensación de una casa prácticamente nueva.',
          '[Comuníquese con Jose](/contact) para programar una visita. Las visitas son solo con cita previa.',
        ],
        button: {
          text: 'Ver el Listado en Compass',
          href: 'https://www.compass.com/homedetails/northeast-109th-street-miami-shores-fl-33161/2226187451980537033_lid/?origin=listing_page&origin_type=copy_url&agent_id=676a02c670e3670001b58c7e',
        },
      },
    },
    {
      ul: [
        '**Si está comprando:** Puedo preparar una búsqueda personalizada de casas en venta en Miami Shores, avisarle cuando salgan nuevos listados y acompañarlo por cada vecindario.',
        '**Si está vendiendo:** Puedo darle un valor de su casa sin compromiso, basado en las ventas recientes cercanas, y conversar sobre el mejor momento y la mejor estrategia de precio.',
      ],
    },
    {
      p: 'Como agente inmobiliario del sur de Florida con Compass, me encantaría ayudarle a encontrar su lugar en la Village Beautiful.',
    },
  ],
  cta: {
    title: '¿Listo para explorar Miami Shores?',
    text: 'Comience su búsqueda u obtenga el valor gratuito de su casa.',
    button: 'Comenzar mi Búsqueda',
    secondaryButton: 'Obtener el Valor de mi Casa',
    secondaryHref: '/seller-valuation',
  },
  notes: [
    'Las cifras de precios se basan en una búsqueda en el MLS de listados activos a mediados de noviembre de 2026 y en los datos de Miami Realtors sobre el precio mediano de venta de casas unifamiliares del condado de Miami-Dade en julio de 2026.',
    'Jose Anzola es agente inmobiliario del sur de Florida con Compass y ayuda a propietarios y compradores en Miami-Dade y sus alrededores.',
  ],
}

function ArticlePageEs() {
  return <ArticleLayout lang="es" content={content} />
}
