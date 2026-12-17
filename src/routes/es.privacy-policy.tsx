
import { createFileRoute } from '@tanstack/react-router'
import { LegalPage, LegalP, LegalList, type LegalSection } from '../components/LegalPage'

export const Route = createFileRoute('/es/privacy-policy')({
  component: PrivacyPolicy,
  head: () => ({
    meta: [
      { title: 'Política de Privacidad | Jose Anzola | Compass Miami Real Estate' },
      {
        name: 'description',
        content:
          'Conozca cómo Jose Anzola, agente de bienes raíces afiliado a Compass en Miami, recopila, utiliza y protege la información enviada a través de este sitio web.',
      },
      { name: 'robots', content: 'index, follow' },
    ],
  }),
})

const EFFECTIVE_DATE = '5 de agosto de 2026'

const sections: LegalSection[] = [
  {
    id: 'overview',
    title: 'Información general',
    body: (
      <>
        <LegalP>
          Esta Política de Privacidad explica cómo Jose Anzola, agente inmobiliario con licencia afiliado a Compass en Miami, Florida ("nosotros" o "nuestro"), maneja la información recopilada a través de este sitio web. Esta política se aplica únicamente a este sitio web y no a sitios web o servicios de terceros que puedan estar vinculados desde aquí.
        </LegalP>
        <LegalP>
          Al utilizar este sitio web, enviar un formulario o comunicarse con nosotros por correo electrónico, teléfono o mensaje de texto, usted acepta las prácticas descritas en esta Política de Privacidad. Si no está de acuerdo, le solicitamos que deje de utilizar el sitio web.
        </LegalP>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Información que recopilamos',
    body: (
      <>
        <LegalP>
          Recopilamos la información que usted proporciona voluntariamente, así como cierta información técnica limitada que se recopila automáticamente cuando navega por el sitio.
        </LegalP>
        <p className="text-luxury-950 font-semibold mb-3">Información que usted proporciona directamente</p>
        <LegalList
          items={[
            'Datos de contacto enviados mediante formularios de contacto, solicitudes de valoración de propiedades, consultas de compradores o vendedores y solicitudes de asesoría. Generalmente incluyen su nombre, correo electrónico y número de teléfono.',
            'El contenido de sus mensajes, incluidas sus preferencias de propiedades, rango de precios, plazos, vecindarios de interés y la dirección de una propiedad que desee vender.',
            'Información que nos envía por correo electrónico, llamada telefónica, mensaje de texto o mediante el asistente de chat del sitio web.',
            'Detalles adicionales que usted decida compartir durante una transacción inmobiliaria o consulta.',
          ]}
        />
        <p className="text-luxury-950 font-semibold mb-3">Información recopilada automáticamente</p>
        <LegalList
          items={[
            'Datos estándar del servidor y registros, como dirección IP, tipo de navegador, dispositivo, sistema operativo, página de referencia y páginas que visita.',
            'Ubicación geográfica general estimada a partir de su dirección IP, utilizada para mostrar información relevante del mercado.',
            'Datos de interacción, como los anuncios de propiedades o páginas que consulta y el tiempo que permanece en ellas.',
          ]}
        />
        <LegalP>
          No recopilamos deliberadamente información de menores de 13 años ni solicitamos categorías sensibles de información personal, como números de Seguro Social o números de cuentas financieras, a través de este sitio web. Los documentos necesarios para una transacción se gestionan mediante los sistemas de Compass y plataformas seguras de transacciones, en lugar de este sitio.
        </LegalP>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    title: 'Cómo utilizamos su información',
    body: (
      <>
        <LegalP>La información recopilada a través de este sitio web se utiliza para:</LegalP>
        <LegalList
          items={[
            'Responder a sus consultas y proporcionar los servicios inmobiliarios, información del mercado o detalles de propiedades que haya solicitado.',
            'Preparar valoraciones de propiedades, análisis comparativos del mercado y recomendaciones de propiedades.',
            'Enviar alertas de propiedades, actualizaciones del mercado o comunicaciones de seguimiento cuando usted las haya solicitado o cuando exista una relación comercial previa.',
            'Operar, mantener, proteger y mejorar el sitio web y su contenido.',
            'Cumplir con las obligaciones de licencias inmobiliarias de Florida, los requisitos de conservación de registros de la agencia y otras leyes aplicables.',
          ]}
        />
        <LegalP>
          No vendemos su información personal. Tampoco alquilamos ni intercambiamos sus datos de contacto con terceros no relacionados para sus propios fines de marketing.
        </LegalP>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies y tecnologías similares',
    body: (
      <>
        <LegalP>
          Este sitio web utiliza cookies y tecnologías similares, pequeños archivos de datos almacenados en su navegador, para mantener el funcionamiento correcto del sitio y comprender cómo lo utilizan los visitantes. Las cookies utilizadas se dividen en las siguientes categorías generales:
        </LegalP>
        <LegalList
          items={[
            'Cookies esenciales, que permiten funciones básicas como la navegación entre páginas, la seguridad y el registro del envío de formularios.',
            'Cookies de preferencias, que recuerdan opciones como búsquedas guardadas o propiedades vistas recientemente.',
            'Cookies de análisis, que nos ayudan a medir el tráfico y comprender qué páginas y anuncios de propiedades son más útiles para los visitantes.',
          ]}
        />
        <LegalP>
          La mayoría de los navegadores permiten rechazar o eliminar cookies desde su configuración. Bloquearlas puede provocar que algunas funciones de este sitio web, incluidas las búsquedas de propiedades y el envío de formularios, no funcionen correctamente. Algunos navegadores también ofrecen una señal de "No rastrear". Debido a que no existe un estándar común de la industria para responder a dicha señal, este sitio web actualmente no responde a ella.
        </LegalP>
      </>
    ),
  },
  {
    id: 'mls-idx-searches',
    title: 'Datos de búsqueda de propiedades MLS / IDX',
    body: (
      <>
        <LegalP>
          La información de propiedades publicada en este sitio web puede proporcionarse mediante fuentes de Internet Data Exchange (IDX) de los servicios locales de listados múltiples (MLS) que prestan servicio a Miami-Dade, Broward y otros condados del sur de Florida. El contenido IDX se muestra conforme a las normas del MLS correspondiente y está destinado exclusivamente al uso personal y no comercial de consumidores que buscan propiedades que podrían estar interesados en comprar o alquilar.
        </LegalP>
        <LegalList
          items={[
            'Los criterios de búsqueda que usted introduce, como ubicación, rango de precios, número de habitaciones o tipo de propiedad, pueden conservarse para responder a su consulta, guardar su búsqueda o enviarle propiedades que coincidan con sus preferencias.',
            'Si crea una búsqueda guardada o solicita alertas de propiedades, conservaremos los criterios y sus datos de contacto durante el tiempo necesario para enviar dichas alertas, hasta que se dé de baja.',
            'Los datos de las propiedades provienen del MLS y de las agencias participantes. Tenemos licencia para mostrarlos y siguen sujetos a las normas del MLS, incluidos los intervalos de actualización obligatorios y las solicitudes de retirada.',
            'Los proveedores de MLS e IDX pueden recibir información técnica limitada necesaria para mostrar datos y fotografías de propiedades en su navegador, y pueden aplicar sus propias medidas de cumplimiento, auditoría y prevención de fraude.',
          ]}
        />
        <LegalP>
          No utilizamos su actividad de búsqueda de propiedades para tomar decisiones automatizadas sobre usted ni de ninguna manera que infrinja las leyes de vivienda justa. Todas las consultas se atienden sin distinción de raza, color, religión, sexo, discapacidad, situación familiar, origen nacional ni ninguna otra categoría protegida.
        </LegalP>
      </>
    ),
  },
  {
    id: 'third-party-services',
    title: 'Análisis y proveedores de servicios externos',
    body: (
      <>
        <LegalP>
          Utilizamos un número limitado de proveedores externos para operar este sitio web y comprender cómo se utiliza. Estos proveedores pueden recopilar o procesar información en nuestro nombre, de acuerdo con sus propias políticas de privacidad:
        </LegalP>
        <LegalList
          items={[
            'Proveedores de alojamiento web y distribución de contenido, que procesan registros del servidor y direcciones IP para mostrar las páginas y proteger el sitio contra usos indebidos.',
            'Proveedores de análisis, que utilizan cookies e identificadores similares para informar sobre patrones generales de tráfico, rendimiento de páginas y fuentes de referencia.',
            'Herramientas de correo electrónico, entrega de formularios y gestión de relaciones con clientes utilizadas para recibir y responder a sus consultas.',
            'Proveedores de listados MLS e IDX que suministran los datos de propiedades publicados en el sitio.',
            'Compass, la agencia inmobiliaria con licencia a la que está afiliado Jose Anzola, para la gestión de transacciones, cumplimiento normativo y conservación de registros según lo exijan la ley y las políticas de la agencia.',
            'Plataformas publicitarias y redes sociales, cuando realizamos campañas de marketing. Estas plataformas pueden instalar sus propias cookies y medir el rendimiento de los anuncios.',
          ]}
        />
        <LegalP>
          También podemos divulgar información cuando lo exija la ley, una citación o una orden judicial; para proteger nuestros derechos legales o la seguridad de otras personas; para investigar fraudes o usos indebidos; o en relación con una venta o reorganización del negocio. Los enlaces a sitios web de terceros se proporcionan únicamente para su comodidad y no somos responsables de sus prácticas de privacidad.
        </LegalP>
      </>
    ),
  },
  {
    id: 'sms-privacy',
    title: 'Privacidad de los mensajes SMS',
    body: (
      <LegalP>
        No vendemos, alquilamos ni compartimos su número de teléfono móvil, los datos de autorización para recibir mensajes SMS ni su consentimiento con terceros o afiliados para fines de marketing o promoción. Esta restricción se aplica a todas las disposiciones sobre intercambio de información de esta política de privacidad. Los proveedores de servicios solo pueden procesar esta información cuando sea necesario para operar y prestar nuestro servicio de mensajes de texto.
      </LegalP>
    ),
  },
  {
    id: 'communications',
    title: 'Comunicaciones por correo electrónico, mensajes de texto y llamadas',
    body: (
      <>
        <LegalP>
          Podemos responder a sus consultas por correo electrónico o teléfono. Proporcionar su número de teléfono o enviar un formulario no significa que quede inscrito automáticamente en nuestro programa de mensajes SMS. Para inscribirse, se requiere su consentimiento afirmativo por separado mediante una casilla opcional que aparece desmarcada de forma predeterminada. Dar su consentimiento no es una condición para comprar ni recibir servicios inmobiliarios.
        </LegalP>
        <LegalP>
          Si acepta recibir mensajes, Jose Anzola de Compass podrá enviarle mensajes de texto relacionados con los servicios inmobiliarios y las actualizaciones descritas al momento de su inscripción. La frecuencia de los mensajes puede variar. Pueden aplicarse tarifas de mensajes y datos.
        </LegalP>
        <LegalP>
          Responda STOP para dejar de recibir mensajes de texto o HELP para obtener ayuda. También puede comunicarse con nosotros en{' '}
          <a
            href="mailto:jose.anzola@compass.com"
            className="text-gold-600 hover:text-gold-700 underline underline-offset-2 transition"
          >
            jose.anzola@compass.com
          </a>{' '}
          o al (305) 904-5613. Después de cancelar su suscripción a los mensajes SMS, cualquier comunicación necesaria relacionada con una transacción activa u obligación legal se realizará mediante otro canal apropiado. Para cancelar los correos electrónicos de marketing, utilice el enlace de cancelación incluido en el correo.
        </LegalP>
      </>
    ),
  },
  {
    id: 'data-retention-security',
    title: 'Conservación y seguridad de los datos',
    body: (
      <>
        <LegalP>
          Conservamos la información de consultas y transacciones durante el tiempo necesario para prestar nuestros servicios y cumplir con los requisitos de conservación de registros inmobiliarios de Florida y las políticas de la agencia. Después de ese período, la información se elimina o se archiva.
        </LegalP>
        <LegalP>
          Utilizamos medidas administrativas y técnicas razonables, incluidas conexiones cifradas y controles de acceso, para proteger la información que conservamos. Sin embargo, ningún método de transmisión o almacenamiento por internet es completamente seguro y no podemos garantizar una seguridad absoluta. No envíe información financiera sensible, como números de cuentas bancarias o de Seguro Social, mediante formularios del sitio web o correos electrónicos sin cifrar.
        </LegalP>
      </>
    ),
  },
  {
    id: 'your-choices',
    title: 'Sus opciones y derechos',
    body: (
      <>
        <LegalP>
          Usted puede solicitar acceso a la información personal que conservamos sobre usted, pedir que se corrija o elimine, y solicitarnos que dejemos de enviarle comunicaciones de marketing. Dependiendo de su lugar de residencia, podría tener derechos adicionales conforme a las leyes de privacidad aplicables.
        </LegalP>
        <LegalP>
          Para realizar una solicitud, comuníquese con nosotros utilizando los datos que aparecen a continuación. Es posible que necesitemos verificar su identidad antes de actuar y que debamos conservar información que estemos obligados a guardar por ley o por las normas de conservación de registros de la agencia.
        </LegalP>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Cambios a esta política',
    body: (
      <LegalP>
        Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios en nuestras prácticas, los servicios ofrecidos en este sitio web o las leyes aplicables. Las modificaciones entran en vigor cuando se publican y la fecha de vigencia indicada arriba se actualizará según corresponda. Le recomendamos revisar esta página periódicamente.
      </LegalP>
    ),
  },
]

function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Política de Privacidad"
      title="Cómo recopilamos y protegemos su información."
      intro="Su privacidad es importante. Esta política explica qué información recopila este sitio web, cómo se utiliza y qué opciones tiene al trabajar con Jose Anzola y Compass en Miami."
      effectiveDate={EFFECTIVE_DATE}
      sections={sections}
    />
  )
}
