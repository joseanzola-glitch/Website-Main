import type { Lang } from './language'

/*
  BROWARD NEIGHBORHOODS
  All the text for the Broward neighborhood pages lives in this one file,
  in English (en) and Spanish (es). To fix a typo on any of these pages,
  edit it here.

  Photos: each neighborhood needs a photo saved in public/images/neighborhoods/
  with the file name shown in "image" below (for example coral-ridge.jpg).
*/

type Highlight = { title: string; body: string }

type Content = {
  card: string
  hero: string
  intro: [string, string]
  highlights: [Highlight, Highlight, Highlight]
  sell: [string, string]
  buy: [string, string]
  metaDescription: string
  ogDescription: string
}

export type BrowardNeighborhood = {
  slug: string
  name: string
  seoName: string
  city: string
  image: string
  en: Content
  es: Content
}

const SELL_JOSE: Record<Lang, string> = {
  en: "Jose Anzola of Compass can help homeowners evaluate their property's market position and develop a tailored marketing strategy that highlights its distinctive features and appeal to prospective buyers.",
  es: 'Jose Anzola de Compass puede ayudar a los propietarios a evaluar la posición de su propiedad en el mercado y a desarrollar una estrategia de marketing a la medida que destaque sus características distintivas y su atractivo para posibles compradores.',
}

export const BROWARD_NEIGHBORHOODS: BrowardNeighborhood[] = [
  {
    slug: 'coral-ridge',
    name: 'Coral Ridge',
    seoName: 'Coral Ridge, Fort Lauderdale',
    city: 'Fort Lauderdale, Florida',
    image: '/images/neighborhoods/coral-ridge.jpg',
    en: {
      card: 'Established residential streets, waterfront homes, and convenient access to Fort Lauderdale Beach and the Intracoastal Waterway.',
      hero: 'Established streets, waterfront properties, and a central Fort Lauderdale location near the Intracoastal Waterway.',
      intro: [
        'Coral Ridge is an established residential neighborhood in northeast Fort Lauderdale, known for its tree-lined streets, mid-century and updated homes, and waterfront properties along canals and the Intracoastal Waterway. Housing includes traditional residences, renovated homes, and newer construction.',
        'Its location provides access to Fort Lauderdale Beach, Las Olas Boulevard, the Galleria Mall area, and major roadways connecting to the rest of Broward County. For many buyers and homeowners, the combination of residential character and proximity to the coast is a key part of its appeal.',
      ],
      highlights: [
        { title: 'Waterfront Living', body: 'Many Coral Ridge properties sit along canals or the Intracoastal Waterway, with boat access and water views varying by property.' },
        { title: 'Established Residential Streets', body: "Mature landscaping, varied architectural styles, and a mix of original and renovated homes contribute to the neighborhood's character." },
        { title: 'Close to the Coast', body: 'Fort Lauderdale Beach, Las Olas Boulevard, dining, and shopping are all within a short drive.' },
      ],
      sell: [
        'Coral Ridge homes vary in lot size, waterfront exposure, renovation level, and architectural style. Understanding these characteristics, along with recent comparable sales and competing listings, helps establish an informed pricing and marketing strategy.',
        "Jose Anzola of Compass has worked with sellers in Coral Ridge and can help homeowners evaluate their property's market position and develop a tailored marketing approach that highlights its distinctive features.",
      ],
      buy: [
        'Buyers exploring Coral Ridge can find a range of properties, including waterfront homes, updated residences, and homes with potential for renovation.',
        'Important considerations may include flood-zone designation, insurance, seawall condition for waterfront properties, bridge clearance for boaters, and local building regulations.',
      ],
      metaDescription: 'Explore Coral Ridge in Fort Lauderdale, including waterfront homes, neighborhood highlights, and real estate opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover homes, waterfront living, and real estate opportunities in Coral Ridge, Fort Lauderdale.',
    },
    es: {
      card: 'Calles residenciales consolidadas, casas frente al agua y acceso conveniente a Fort Lauderdale Beach y al Intracoastal Waterway.',
      hero: 'Calles consolidadas, propiedades frente al agua y una ubicación central en Fort Lauderdale cerca del Intracoastal Waterway.',
      intro: [
        'Coral Ridge es un vecindario residencial consolidado en el noreste de Fort Lauderdale, conocido por sus calles arboladas, sus casas de mediados del siglo XX y actualizadas, y sus propiedades frente al agua a lo largo de canales y del Intracoastal Waterway. Las viviendas incluyen residencias tradicionales, casas renovadas y construcciones más nuevas.',
        'Su ubicación ofrece acceso a Fort Lauderdale Beach, Las Olas Boulevard, la zona de Galleria Mall y las principales vías que conectan con el resto del condado de Broward. Para muchos compradores y propietarios, la combinación de carácter residencial y cercanía a la costa es una parte clave de su atractivo.',
      ],
      highlights: [
        { title: 'Vida Frente al Agua', body: 'Muchas propiedades de Coral Ridge están ubicadas a lo largo de canales o del Intracoastal Waterway, con acceso para botes y vistas al agua que varían según la propiedad.' },
        { title: 'Calles Residenciales Consolidadas', body: 'La vegetación madura, los estilos arquitectónicos variados y la mezcla de casas originales y renovadas contribuyen al carácter del vecindario.' },
        { title: 'Cerca de la Costa', body: 'Fort Lauderdale Beach, Las Olas Boulevard, restaurantes y tiendas están a poca distancia en auto.' },
      ],
      sell: [
        'Las casas de Coral Ridge varían en tamaño del lote, exposición al agua, nivel de renovación y estilo arquitectónico. Comprender estas características, junto con las ventas comparables recientes y los listados de la competencia, ayuda a establecer una estrategia de precio y marketing bien fundamentada.',
        'Jose Anzola de Compass ha trabajado con vendedores en Coral Ridge y puede ayudar a los propietarios a evaluar la posición de su propiedad en el mercado y a desarrollar un enfoque de marketing a la medida que destaque sus características distintivas.',
      ],
      buy: [
        'Los compradores que exploran Coral Ridge pueden encontrar una variedad de propiedades, incluidas casas frente al agua, residencias actualizadas y casas con potencial de renovación.',
        'Entre las consideraciones importantes pueden incluirse la designación de zona de inundación, el seguro, el estado del muro de contención (seawall) en propiedades frente al agua, la altura libre de los puentes para quienes navegan y las regulaciones locales de construcción.',
      ],
      metaDescription: 'Explore Coral Ridge en Fort Lauderdale: casas frente al agua, aspectos destacados del vecindario y oportunidades inmobiliarias para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra casas, vida frente al agua y oportunidades inmobiliarias en Coral Ridge, Fort Lauderdale.',
    },
  },
  {
    slug: 'hollywood',
    name: 'Hollywood',
    seoName: 'Hollywood, FL',
    city: 'Hollywood, Florida',
    image: '/images/neighborhoods/hollywood.jpg',
    en: {
      card: 'Oceanfront living on Hollywood Beach, historic residential streets, and an energetic downtown between Fort Lauderdale and Miami.',
      hero: 'Beachfront condominiums, historic neighborhoods, and a vibrant downtown on the Atlantic coast.',
      intro: [
        'Hollywood is a coastal city in Broward County located between Fort Lauderdale and Miami. It offers a wide range of housing, from oceanfront condominiums along Hollywood Beach to single-family homes in established neighborhoods such as Hollywood Lakes.',
        'Residents enjoy the Hollywood Beach Broadwalk, the restaurants and entertainment of Downtown Hollywood, and public spaces such as ArtsPark at Young Circle.',
      ],
      highlights: [
        { title: 'Hollywood Beach', body: 'Oceanfront condominiums, the Broadwalk, and beachside dining shape the lifestyle along the coast.' },
        { title: 'Historic Neighborhoods', body: 'Areas such as Hollywood Lakes feature established streets and a variety of home styles.' },
        { title: 'Central Location', body: 'Hollywood sits between Fort Lauderdale and Miami, with access to major highways, Fort Lauderdale-Hollywood International Airport, and nearby coastal communities.' },
      ],
      sell: [
        'Hollywood properties range from beachfront condominiums to single-family homes, and pricing depends on building, location, views, condition, and recent comparable sales. For condominiums, association fees and building conditions may also influence buyer decisions.',
        "Jose Anzola of Compass has experience with Hollywood Beach sales and can help owners understand their property's market position and prepare a tailored marketing strategy.",
      ],
      buy: [
        'Buyers can explore oceanfront condominiums, residences near the Intracoastal Waterway, and single-family homes in established neighborhoods.',
        'Important considerations may include association fees, special assessments, building reserves and inspections, insurance, flood zones, and financing eligibility.',
      ],
      metaDescription: 'Explore Hollywood, Florida real estate, including Hollywood Beach condominiums, historic neighborhoods, and opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover oceanfront living and real estate opportunities in Hollywood, Florida.',
    },
    es: {
      card: 'Vida frente al océano en Hollywood Beach, calles residenciales históricas y un centro dinámico entre Fort Lauderdale y Miami.',
      hero: 'Condominios frente a la playa, vecindarios históricos y un centro vibrante en la costa del Atlántico.',
      intro: [
        'Hollywood es una ciudad costera del condado de Broward ubicada entre Fort Lauderdale y Miami. Ofrece una amplia variedad de viviendas, desde condominios frente al océano a lo largo de Hollywood Beach hasta casas unifamiliares en vecindarios consolidados como Hollywood Lakes.',
        'Los residentes disfrutan del Hollywood Beach Broadwalk, de los restaurantes y el entretenimiento del centro de Hollywood y de espacios públicos como ArtsPark at Young Circle.',
      ],
      highlights: [
        { title: 'Hollywood Beach', body: 'Los condominios frente al océano, el Broadwalk y los restaurantes junto a la playa definen el estilo de vida a lo largo de la costa.' },
        { title: 'Vecindarios Históricos', body: 'Zonas como Hollywood Lakes cuentan con calles consolidadas y una variedad de estilos de casas.' },
        { title: 'Ubicación Central', body: 'Hollywood se encuentra entre Fort Lauderdale y Miami, con acceso a las principales autopistas, al Aeropuerto Internacional de Fort Lauderdale-Hollywood y a comunidades costeras cercanas.' },
      ],
      sell: [
        'Las propiedades de Hollywood van desde condominios frente a la playa hasta casas unifamiliares, y el precio depende del edificio, la ubicación, las vistas, el estado y las ventas comparables recientes. En el caso de los condominios, las cuotas de la asociación y el estado del edificio también pueden influir en las decisiones de los compradores.',
        'Jose Anzola de Compass tiene experiencia en ventas en Hollywood Beach y puede ayudar a los propietarios a entender la posición de su propiedad en el mercado y a preparar una estrategia de marketing a la medida.',
      ],
      buy: [
        'Los compradores pueden explorar condominios frente al océano, residencias cerca del Intracoastal Waterway y casas unifamiliares en vecindarios consolidados.',
        'Entre las consideraciones importantes pueden incluirse las cuotas de la asociación, las cuotas especiales, los fondos de reserva y las inspecciones del edificio, el seguro, las zonas de inundación y la elegibilidad de financiamiento.',
      ],
      metaDescription: 'Explore los bienes raíces de Hollywood, Florida: condominios en Hollywood Beach, vecindarios históricos y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra la vida frente al océano y las oportunidades inmobiliarias en Hollywood, Florida.',
    },
  },
  {
    slug: 'hallandale-beach',
    name: 'Hallandale Beach',
    seoName: 'Hallandale Beach, FL',
    city: 'Hallandale Beach, Florida',
    image: '/images/neighborhoods/hallandale-beach.jpg',
    en: {
      card: 'Coastal condominiums, waterfront living, and convenient access to Aventura and Miami along the Broward and Miami-Dade border.',
      hero: 'Oceanfront and Intracoastal residences just north of Aventura, at the southern edge of Broward County.',
      intro: [
        'Hallandale Beach is a coastal city at the southern edge of Broward County, bordering Aventura in Miami-Dade. It is known for its oceanfront and Intracoastal condominiums, waterfront neighborhoods such as Three Islands, and a mix of high-rise and low-rise residences.',
        'Residents have access to the beach, marinas, dining, and shopping destinations including Gulfstream Park, along with convenient connections to Aventura, Sunny Isles Beach, Hollywood, and Miami.',
      ],
      highlights: [
        { title: 'Coastal Condominiums', body: 'Hallandale Beach features oceanfront and Intracoastal condominium communities, with views and amenities varying by building.' },
        { title: 'Waterfront Neighborhoods', body: 'Areas such as Three Islands offer waterfront residences and boating access.' },
        { title: 'Between Miami and Fort Lauderdale', body: 'Its location at the Broward and Miami-Dade border provides access to destinations in both counties.' },
      ],
      sell: [
        'Selling a condominium in Hallandale Beach requires understanding building-specific pricing, floor plans, views, amenities, association fees, and competing listings. Recent comparable sales within the same building or nearby buildings are especially important.',
        "Jose Anzola of Compass can help owners assess their market position and develop a tailored marketing strategy that highlights their residence's features and appeal.",
      ],
      buy: [
        'Buyers can explore oceanfront and Intracoastal condominiums, townhomes, and select single-family properties in waterfront neighborhoods.',
        'Important considerations may include association fees, special assessments, reserve funding, building inspections, rental restrictions, insurance, and financing eligibility.',
      ],
      metaDescription: 'Explore Hallandale Beach, Florida real estate, including coastal condominiums, waterfront living, and opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover coastal living and real estate opportunities in Hallandale Beach, Florida.',
    },
    es: {
      card: 'Condominios costeros, vida frente al agua y acceso conveniente a Aventura y Miami en el límite entre Broward y Miami-Dade.',
      hero: 'Residencias frente al océano y al Intracoastal justo al norte de Aventura, en el extremo sur del condado de Broward.',
      intro: [
        'Hallandale Beach es una ciudad costera en el extremo sur del condado de Broward, que limita con Aventura en Miami-Dade. Es conocida por sus condominios frente al océano y al Intracoastal, sus vecindarios frente al agua como Three Islands y una mezcla de residencias en edificios altos y bajos.',
        'Los residentes tienen acceso a la playa, marinas, restaurantes y destinos de compras como Gulfstream Park, además de conexiones convenientes con Aventura, Sunny Isles Beach, Hollywood y Miami.',
      ],
      highlights: [
        { title: 'Condominios Costeros', body: 'Hallandale Beach cuenta con comunidades de condominios frente al océano y al Intracoastal, con vistas y comodidades que varían según el edificio.' },
        { title: 'Vecindarios Frente al Agua', body: 'Zonas como Three Islands ofrecen residencias frente al agua y acceso para botes.' },
        { title: 'Entre Miami y Fort Lauderdale', body: 'Su ubicación en el límite entre Broward y Miami-Dade brinda acceso a destinos de ambos condados.' },
      ],
      sell: [
        'Vender un condominio en Hallandale Beach requiere comprender los precios específicos de cada edificio, las distribuciones, las vistas, las comodidades, las cuotas de la asociación y los listados de la competencia. Las ventas comparables recientes dentro del mismo edificio o de edificios cercanos son especialmente importantes.',
        'Jose Anzola de Compass puede ayudar a los propietarios a evaluar su posición en el mercado y a desarrollar una estrategia de marketing a la medida que destaque las características y el atractivo de su residencia.',
      ],
      buy: [
        'Los compradores pueden explorar condominios frente al océano y al Intracoastal, casas adosadas y propiedades unifamiliares selectas en vecindarios frente al agua.',
        'Entre las consideraciones importantes pueden incluirse las cuotas de la asociación, las cuotas especiales, los fondos de reserva, las inspecciones del edificio, las restricciones de alquiler, el seguro y la elegibilidad de financiamiento.',
      ],
      metaDescription: 'Explore los bienes raíces de Hallandale Beach, Florida: condominios costeros, vida frente al agua y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra la vida costera y las oportunidades inmobiliarias en Hallandale Beach, Florida.',
    },
  },
  {
    slug: 'pembroke-pines',
    name: 'Pembroke Pines',
    seoName: 'Pembroke Pines, FL',
    city: 'Pembroke Pines, Florida',
    image: '/images/neighborhoods/pembroke-pines.jpg',
    en: {
      card: 'Planned residential communities, parks, and shopping in southwest Broward County.',
      hero: 'Planned residential communities, parks, and convenient shopping in southwest Broward County.',
      intro: [
        "Pembroke Pines is one of Broward County's largest cities, located in the southwest part of the county. It offers a mix of single-family homes, townhouses, and condominiums, many within planned residential communities.",
        'Residents have access to parks and recreational facilities, shopping destinations such as Pembroke Lakes Mall and Pembroke Gardens, and major roadways connecting to Miami-Dade and the rest of Broward County.',
      ],
      highlights: [
        { title: 'Residential Communities', body: 'Pembroke Pines includes planned communities, gated neighborhoods, townhomes, and condominiums with a variety of amenities.' },
        { title: 'Shopping & Dining', body: 'Pembroke Lakes Mall, Pembroke Gardens, and numerous restaurants provide everyday conveniences close to home.' },
        { title: 'Parks & Recreation', body: 'City parks, sports facilities, and open spaces are located throughout Pembroke Pines.' },
      ],
      sell: [
        'Selling a property in Pembroke Pines involves understanding community amenities, association fees, property condition, lot size, and recent comparable sales. Features such as updates, outdoor space, and location within a community can influence how a home is positioned.',
        "Jose Anzola of Compass can help homeowners review comparable listings, evaluate their property's market position, and develop a personalized marketing strategy.",
      ],
      buy: [
        'Buyers can compare single-family homes, townhouses, and condominiums in different communities, with a range of sizes, layouts, and amenities.',
        'Important considerations may include homeowners or condominium association fees, community rules, property condition, insurance, and recent comparable sales.',
      ],
      metaDescription: 'Explore Pembroke Pines, Florida real estate, residential communities, local amenities, and opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover residential communities and real estate opportunities in Pembroke Pines, Florida.',
    },
    es: {
      card: 'Comunidades residenciales planificadas, parques y compras en el suroeste del condado de Broward.',
      hero: 'Comunidades residenciales planificadas, parques y tiendas convenientes en el suroeste del condado de Broward.',
      intro: [
        'Pembroke Pines es una de las ciudades más grandes del condado de Broward, ubicada en la parte suroeste del condado. Ofrece una mezcla de casas unifamiliares, casas adosadas y condominios, muchos dentro de comunidades residenciales planificadas.',
        'Los residentes tienen acceso a parques e instalaciones recreativas, a destinos de compras como Pembroke Lakes Mall y Pembroke Gardens, y a las principales vías que conectan con Miami-Dade y el resto de Broward.',
      ],
      highlights: [
        { title: 'Comunidades Residenciales', body: 'Pembroke Pines incluye comunidades planificadas, vecindarios cerrados, casas adosadas y condominios con una variedad de comodidades.' },
        { title: 'Compras y Gastronomía', body: 'Pembroke Lakes Mall, Pembroke Gardens y numerosos restaurantes ofrecen comodidades cotidianas cerca de casa.' },
        { title: 'Parques y Recreación', body: 'Los parques de la ciudad, las instalaciones deportivas y los espacios abiertos se encuentran por todo Pembroke Pines.' },
      ],
      sell: [
        'Vender una propiedad en Pembroke Pines implica comprender las comodidades de la comunidad, las cuotas de asociación, el estado de la propiedad, el tamaño del lote y las ventas comparables recientes. Características como las actualizaciones, el espacio exterior y la ubicación dentro de una comunidad pueden influir en cómo se posiciona una casa.',
        'Jose Anzola de Compass puede ayudar a los propietarios a revisar listados comparables, evaluar la posición de su propiedad en el mercado y desarrollar una estrategia de marketing personalizada.',
      ],
      buy: [
        'Los compradores pueden comparar casas unifamiliares, casas adosadas y condominios en distintas comunidades, con una variedad de tamaños, distribuciones y comodidades.',
        'Entre las consideraciones importantes pueden incluirse las cuotas de la asociación de propietarios o del condominio, las reglas de la comunidad, el estado de la propiedad, el seguro y las ventas comparables recientes.',
      ],
      metaDescription: 'Explore los bienes raíces de Pembroke Pines, Florida: comunidades residenciales, comodidades locales y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra comunidades residenciales y oportunidades inmobiliarias en Pembroke Pines, Florida.',
    },
  },
  {
    slug: 'coral-springs',
    name: 'Coral Springs',
    seoName: 'Coral Springs, FL',
    city: 'Coral Springs, Florida',
    image: '/images/neighborhoods/coral-springs.jpg',
    en: {
      card: 'A planned city in northwest Broward County with parks, cultural venues, and established residential neighborhoods.',
      hero: 'Planned neighborhoods, parks, and cultural destinations in northwest Broward County.',
      intro: [
        'Coral Springs is a planned city in northwest Broward County known for its residential neighborhoods, parks, and community facilities. Housing includes single-family homes, townhouses, and condominiums across a variety of communities.',
        'The city offers recreational spaces, the Coral Springs Center for the Arts, shopping and dining at destinations such as Coral Square and the Coral Springs Town Center, and access to major roadways connecting to the rest of South Florida.',
      ],
      highlights: [
        { title: 'Residential Neighborhoods', body: 'Coral Springs features established neighborhoods and communities with a variety of home styles, lot sizes, and amenities.' },
        { title: 'Parks & Recreation', body: 'City parks, sports facilities, and outdoor spaces support an active lifestyle.' },
        { title: 'Culture & Shopping', body: 'The Center for the Arts, Coral Square, and local restaurants contribute to everyday convenience.' },
      ],
      sell: [
        'Coral Springs homes vary in age, lot size, renovation level, and community features. Reviewing comparable sales and competing listings is an important step when establishing a pricing and marketing strategy.',
        SELL_JOSE.en,
      ],
      buy: [
        'Buyers exploring Coral Springs can find single-family homes, townhouses, and condominiums in a range of communities and price points.',
        'Important considerations may include association fees and rules, property condition, flood zones, insurance, and proximity to parks, shopping, and major roads.',
      ],
      metaDescription: 'Explore Coral Springs, Florida real estate, neighborhoods, parks, and opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover neighborhoods and real estate opportunities in Coral Springs, Florida.',
    },
    es: {
      card: 'Una ciudad planificada en el noroeste del condado de Broward, con parques, espacios culturales y vecindarios residenciales consolidados.',
      hero: 'Vecindarios planificados, parques y destinos culturales en el noroeste del condado de Broward.',
      intro: [
        'Coral Springs es una ciudad planificada en el noroeste del condado de Broward, conocida por sus vecindarios residenciales, sus parques y sus instalaciones comunitarias. Las viviendas incluyen casas unifamiliares, casas adosadas y condominios en una variedad de comunidades.',
        'La ciudad ofrece espacios recreativos, el Coral Springs Center for the Arts, compras y restaurantes en destinos como Coral Square y Coral Springs Town Center, y acceso a las principales vías que conectan con el resto del sur de Florida.',
      ],
      highlights: [
        { title: 'Vecindarios Residenciales', body: 'Coral Springs cuenta con vecindarios y comunidades consolidados con una variedad de estilos de casas, tamaños de lote y comodidades.' },
        { title: 'Parques y Recreación', body: 'Los parques de la ciudad, las instalaciones deportivas y los espacios al aire libre favorecen un estilo de vida activo.' },
        { title: 'Cultura y Compras', body: 'El Center for the Arts, Coral Square y los restaurantes locales contribuyen a la comodidad cotidiana.' },
      ],
      sell: [
        'Las casas de Coral Springs varían en antigüedad, tamaño del lote, nivel de renovación y características de la comunidad. Revisar las ventas comparables y los listados de la competencia es un paso importante al establecer una estrategia de precio y marketing.',
        SELL_JOSE.es,
      ],
      buy: [
        'Los compradores que exploran Coral Springs pueden encontrar casas unifamiliares, casas adosadas y condominios en una variedad de comunidades y rangos de precio.',
        'Entre las consideraciones importantes pueden incluirse las cuotas y reglas de la asociación, el estado de la propiedad, las zonas de inundación, el seguro y la cercanía a parques, tiendas y vías principales.',
      ],
      metaDescription: 'Explore los bienes raíces de Coral Springs, Florida: vecindarios, parques y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra vecindarios y oportunidades inmobiliarias en Coral Springs, Florida.',
    },
  },
  {
    slug: 'pompano-beach',
    name: 'Pompano Beach',
    seoName: 'Pompano Beach, FL',
    city: 'Pompano Beach, Florida',
    image: '/images/neighborhoods/pompano-beach.jpg',
    en: {
      card: 'Atlantic beaches, the Pompano Beach Pier, Intracoastal waterways, and a mix of coastal condominiums and single-family homes.',
      hero: 'Oceanfront living, boating access, and a growing coastal community in northern Broward County.',
      intro: [
        'Pompano Beach is a coastal city in northern Broward County with Atlantic Ocean beaches, Intracoastal Waterway access, and a variety of housing options. Properties range from oceanfront and Intracoastal condominiums to single-family homes, including waterfront residences along canals.',
        'Residents enjoy the Pompano Beach Pier, beachfront parks, marinas, restaurants, and recreational boating. The city also offers access to major roadways connecting to Fort Lauderdale, Boca Raton, and the rest of South Florida.',
      ],
      highlights: [
        { title: 'Beaches & Waterways', body: 'Pompano Beach offers Atlantic Ocean beaches along with canals and the Intracoastal Waterway for boating enthusiasts.' },
        { title: 'Housing Variety', body: 'The city includes oceanfront condominiums, waterfront homes, townhomes, and established residential neighborhoods.' },
        { title: 'Coastal Lifestyle', body: 'The pier, beachfront dining, parks, and marinas contribute to an active coastal lifestyle.' },
      ],
      sell: [
        'Pompano Beach properties vary widely by location, waterfront access, building amenities, condition, and recent renovations. For waterfront homes, factors such as dock access, seawalls, and canal width can also influence value.',
        SELL_JOSE.en,
      ],
      buy: [
        'Buyers can explore oceanfront and Intracoastal condominiums, waterfront single-family homes, and properties in established neighborhoods.',
        'Important considerations may include flood zones, insurance, seawall and dock condition, association fees, special assessments, and financing eligibility.',
      ],
      metaDescription: 'Explore Pompano Beach, Florida real estate, oceanfront condominiums, waterfront homes, and opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover coastal living and real estate opportunities in Pompano Beach, Florida.',
    },
    es: {
      card: 'Playas del Atlántico, el Pompano Beach Pier, canales del Intracoastal y una mezcla de condominios costeros y casas unifamiliares.',
      hero: 'Vida frente al océano, acceso para botes y una comunidad costera en crecimiento en el norte del condado de Broward.',
      intro: [
        'Pompano Beach es una ciudad costera en el norte del condado de Broward, con playas sobre el océano Atlántico, acceso al Intracoastal Waterway y una variedad de opciones de vivienda. Las propiedades van desde condominios frente al océano y al Intracoastal hasta casas unifamiliares, incluidas residencias frente al agua a lo largo de canales.',
        'Los residentes disfrutan del Pompano Beach Pier, de parques frente a la playa, marinas, restaurantes y la navegación recreativa. La ciudad también ofrece acceso a las principales vías que conectan con Fort Lauderdale, Boca Ratón y el resto del sur de Florida.',
      ],
      highlights: [
        { title: 'Playas y Vías Navegables', body: 'Pompano Beach ofrece playas sobre el océano Atlántico, además de canales y el Intracoastal Waterway para los aficionados a la navegación.' },
        { title: 'Variedad de Viviendas', body: 'La ciudad incluye condominios frente al océano, casas frente al agua, casas adosadas y vecindarios residenciales consolidados.' },
        { title: 'Estilo de Vida Costero', body: 'El muelle, los restaurantes frente a la playa, los parques y las marinas contribuyen a un estilo de vida costero activo.' },
      ],
      sell: [
        'Las propiedades de Pompano Beach varían ampliamente según la ubicación, el acceso al agua, las comodidades del edificio, el estado y las renovaciones recientes. En las casas frente al agua, factores como el acceso a un muelle, los muros de contención y el ancho del canal también pueden influir en el valor.',
        SELL_JOSE.es,
      ],
      buy: [
        'Los compradores pueden explorar condominios frente al océano y al Intracoastal, casas unifamiliares frente al agua y propiedades en vecindarios consolidados.',
        'Entre las consideraciones importantes pueden incluirse las zonas de inundación, el seguro, el estado del muro de contención y del muelle, las cuotas de la asociación, las cuotas especiales y la elegibilidad de financiamiento.',
      ],
      metaDescription: 'Explore los bienes raíces de Pompano Beach, Florida: condominios frente al océano, casas frente al agua y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra la vida costera y las oportunidades inmobiliarias en Pompano Beach, Florida.',
    },
  },
  {
    slug: 'davie',
    name: 'Davie',
    seoName: 'Davie, FL',
    city: 'Davie, Florida',
    image: '/images/neighborhoods/davie.jpg',
    en: {
      card: 'Larger lots, equestrian properties, and a distinctive Western heritage in central Broward County.',
      hero: 'Spacious lots, equestrian properties, and a distinctive Western heritage in central Broward County.',
      intro: [
        'Davie is a town in central Broward County known for its Western heritage, equestrian properties, and a mix of suburban neighborhoods and larger-lot residences. Its housing includes single-family homes, townhouses, condominiums, and properties with room for horses or outdoor space.',
        "Residents enjoy Davie's Western-style downtown, local parks, Flamingo Gardens, and proximity to Nova Southeastern University. The town offers access to major roadways connecting to Fort Lauderdale, Hollywood, and western Broward communities.",
      ],
      highlights: [
        { title: 'Equestrian & Larger Lots', body: 'Parts of Davie feature larger parcels and equestrian-oriented properties that are less common in other parts of Broward County.' },
        { title: 'Western Heritage', body: "Davie's Western-style downtown and local events reflect its distinctive history." },
        { title: 'Central Location', body: 'Davie offers convenient access to Fort Lauderdale, Hollywood, and western Broward communities.' },
      ],
      sell: [
        'Davie properties can differ greatly in lot size, zoning, equestrian features, outbuildings, and renovations. Understanding how these elements affect value, along with recent comparable sales, is important when establishing a pricing strategy.',
        SELL_JOSE.en,
      ],
      buy: [
        'Buyers can explore single-family homes on a range of lot sizes, equestrian properties, townhouses, and condominiums.',
        'Important considerations may include zoning, permitted uses for animals or outbuildings, flood zones, well or septic systems where applicable, insurance, and association rules.',
      ],
      metaDescription: 'Explore Davie, Florida real estate, equestrian properties, neighborhoods, and opportunities for buyers and sellers with Jose Anzola of Compass.',
      ogDescription: 'Discover neighborhoods and real estate opportunities in Davie, Florida.',
    },
    es: {
      card: 'Lotes más grandes, propiedades ecuestres y una herencia del Oeste distintiva en el centro del condado de Broward.',
      hero: 'Lotes amplios, propiedades ecuestres y una herencia del Oeste distintiva en el centro del condado de Broward.',
      intro: [
        'Davie es un pueblo en el centro del condado de Broward conocido por su herencia del Oeste (estilo western), sus propiedades ecuestres y una mezcla de vecindarios suburbanos y residencias en lotes más grandes. Sus viviendas incluyen casas unifamiliares, casas adosadas, condominios y propiedades con espacio para caballos o para actividades al aire libre.',
        'Los residentes disfrutan del centro de estilo western de Davie, de los parques locales, de Flamingo Gardens y de la cercanía a Nova Southeastern University. El pueblo ofrece acceso a las principales vías que conectan con Fort Lauderdale, Hollywood y las comunidades del oeste de Broward.',
      ],
      highlights: [
        { title: 'Zona Ecuestre y Lotes Grandes', body: 'Partes de Davie cuentan con parcelas más grandes y propiedades orientadas a la equitación, menos comunes en otras zonas del condado de Broward.' },
        { title: 'Herencia del Oeste', body: 'El centro de estilo western de Davie y los eventos locales reflejan su historia distintiva.' },
        { title: 'Ubicación Central', body: 'Davie ofrece acceso conveniente a Fort Lauderdale, Hollywood y las comunidades del oeste de Broward.' },
      ],
      sell: [
        'Las propiedades de Davie pueden diferir mucho en tamaño del lote, zonificación, características ecuestres, estructuras adicionales y renovaciones. Comprender cómo influyen estos elementos en el valor, junto con las ventas comparables recientes, es importante al establecer una estrategia de precio.',
        SELL_JOSE.es,
      ],
      buy: [
        'Los compradores pueden explorar casas unifamiliares en lotes de distintos tamaños, propiedades ecuestres, casas adosadas y condominios.',
        'Entre las consideraciones importantes pueden incluirse la zonificación, los usos permitidos para animales o estructuras adicionales, las zonas de inundación, los sistemas de pozo o séptico cuando aplique, el seguro y las reglas de la asociación.',
      ],
      metaDescription: 'Explore los bienes raíces de Davie, Florida: propiedades ecuestres, vecindarios y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      ogDescription: 'Descubra vecindarios y oportunidades inmobiliarias en Davie, Florida.',
    },
  },
]

export function getBrowardNeighborhood(slug: string) {
  return BROWARD_NEIGHBORHOODS.find((n) => n.slug === slug)
}

// The title and sharing tags for a neighborhood page, in English or Spanish
export function neighborhoodMeta(slug: string, lang: Lang) {
  const n = getBrowardNeighborhood(slug)
  if (!n) return []
  const c = n[lang]
  const title =
    lang === 'en'
      ? `${n.seoName} Real Estate & Neighborhood Guide | Jose Anzola, Compass`
      : `Bienes Raíces en ${n.seoName} y Guía del Vecindario | Jose Anzola, Compass`
  const ogTitle =
    lang === 'en'
      ? `${n.seoName} Real Estate | Jose Anzola`
      : `Bienes Raíces en ${n.seoName} | Jose Anzola`
  return [
    { title },
    { name: 'description', content: c.metaDescription },
    { property: 'og:title', content: ogTitle },
    { property: 'og:description', content: c.ogDescription },
  ]
}
