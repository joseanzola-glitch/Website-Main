
import { createFileRoute, Link } from '@tanstack/react-router'
import { LegalPage, LegalP, LegalList, type LegalSection } from '../components/LegalPage'

export const Route = createFileRoute('/es/terms-and-conditions')({
  component: TermsAndConditions,
  head: () => ({
    meta: [
      { title: 'Términos y Condiciones | Jose Anzola | Compass Miami Real Estate' },
      {
        name: 'description',
        content:
          'Términos y condiciones para el uso del sitio web inmobiliario de Jose Anzola y Compass en Miami, incluyendo información MLS/IDX, propiedad intelectual y vivienda justa.',
      },
      { name: 'robots', content: 'index, follow' },
    ],
  }),
})

const EFFECTIVE_DATE = '5 de agosto de 2026'

const sections: LegalSection[] = [
  {
    id: 'sms-messaging',
    title: 'Términos de mensajería SMS',
    body: (
      <>
        <LegalP>
          El programa de mensajes SMS de Jose Anzola en Compass ofrece respuestas a consultas inmobiliarias, recordatorios de citas y visitas, y actualizaciones de propiedades solicitadas. Las alertas de propiedades y las actualizaciones del mercado solo se envían cuando están incluidas en su consentimiento.
        </LegalP>
        <LegalP>
          Para inscribirse, debe proporcionar su número de teléfono móvil y seleccionar la casilla opcional de consentimiento para recibir mensajes SMS en nuestro formulario de contacto. La casilla aparece desmarcada de forma predeterminada. Proporcionar únicamente su número de teléfono no significa que quede inscrito. El consentimiento no es una condición para comprar ni recibir servicios inmobiliarios.
        </LegalP>
        <LegalP>
          Los mensajes pueden enviarse mediante tecnología automatizada. La frecuencia de los mensajes puede variar. Pueden aplicarse tarifas de mensajes y datos.
        </LegalP>
        <LegalP>
          <strong>Responda STOP para cancelar su suscripción.</strong> Recibirá una confirmación de su solicitud de cancelación y no se enviarán más mensajes, a menos que vuelva a dar su consentimiento.
        </LegalP>
        <LegalP>
          <strong>Responda HELP para recibir asistencia.</strong> También puede comunicarse con Jose Anzola en{' '}
          <a
            href="mailto:jose.anzola@compass.com"
            className="text-gold-600 hover:text-gold-700 underline underline-offset-2 transition"
          >
            jose.anzola@compass.com
          </a>{' '}
          o al (305) 904-5613.
        </LegalP>
        <LegalP>
          Los operadores de telefonía móvil no son responsables de los mensajes retrasados o no entregados.
        </LegalP>
        <LegalP>
          Para obtener información sobre cómo manejamos su número de teléfono móvil y su consentimiento para recibir mensajes SMS, consulte nuestra{' '}
          <Link
            to="/es/privacy-policy"
            className="text-gold-600 hover:text-gold-700 underline underline-offset-2 transition"
          >
            Política de Privacidad
          </Link>
          .
        </LegalP>
      </>
    ),
  },
  {
    id: 'acceptance',
    title: 'Aceptación de los términos',
    body: (
      <>
        <LegalP>
          Este sitio web es operado por Jose Anzola, agente inmobiliario con licencia afiliado a Compass en Miami, Florida ("nosotros" o "nuestro"). Al acceder o utilizar este sitio web, usted acepta estos Términos y Condiciones y nuestra{' '}
          <Link
            to="/es/privacy-policy"
            className="text-gold-600 hover:text-gold-700 underline underline-offset-2 transition"
          >
            Política de Privacidad
          </Link>
          . Si no está de acuerdo, no utilice el sitio web.
        </LegalP>
        <LegalP>
          Podemos modificar estos Términos en cualquier momento. Los cambios entran en vigor cuando se publican, y el uso continuado del sitio web constituye su aceptación de los Términos revisados.
        </LegalP>
      </>
    ),
  },
  {
    id: 'permitted-use',
    title: 'Uso permitido del sitio web',
    body: (
      <>
        <LegalP>
          Este sitio web se proporciona para su uso personal y no comercial con el fin de conocer nuestros servicios inmobiliarios e identificar propiedades que podrían interesarle comprar, vender o alquilar. Usted acepta no:
        </LegalP>
        <LegalList
          items={[
            'Copiar, extraer, recopilar, enmarcar, duplicar o redistribuir cualquier parte del sitio web o del contenido de sus anuncios, ya sea manualmente o mediante herramientas automatizadas como bots, rastreadores o herramientas de extracción de datos.',
            'Utilizar el sitio web o los datos de los anuncios para fines comerciales, incluida la creación de una base de datos inmobiliaria competidora o la generación de clientes potenciales para otra agencia o servicio.',
            'Intentar obtener acceso no autorizado al sitio web, sus servidores o cualquier sistema conectado, ni interferir con su funcionamiento normal o seguridad.',
            'Enviar información falsa, engañosa o fraudulenta mediante cualquier formulario, o proporcionar información de otra persona sin su permiso.',
            'Utilizar el sitio web de cualquier manera que infrinja las leyes federales, estatales o locales aplicables, o las normas de cualquier Servicio de Listados Múltiples cuyos datos aparezcan en el sitio.',
          ]}
        />
        <LegalP>
          Podemos suspender o cancelar el acceso al sitio web, sin previo aviso, por cualquier uso que infrinja estos Términos.
        </LegalP>
      </>
    ),
  },
  {
    id: 'no-agency-relationship',
    title: 'Ausencia de relación de representación inmobiliaria o asesoramiento profesional',
    body: (
      <>
        <LegalP>
          El uso de este sitio web, el envío de un formulario o el intercambio de mensajes con nosotros no crea por sí solo una relación de corretaje, representación o deber fiduciario. Una relación inmobiliaria solo se establece mediante un acuerdo escrito firmado por usted y las partes correspondientes, de conformidad con la legislación de Florida y las políticas de la agencia Compass.
        </LegalP>
        <LegalP>
          El contenido de este sitio web, incluidos comentarios sobre el mercado, estimaciones de valor, información sobre vecindarios y orientación general sobre la compra, venta o inversión inmobiliaria, se proporciona únicamente con fines informativos. No constituye asesoramiento legal, fiscal, contable, de tasación, ingeniería, seguros ni inversión. Consulte con profesionales calificados antes de tomar cualquier decisión inmobiliaria. También debe obtener inspecciones, estudios y revisiones de títulos independientes para cualquier propiedad que tenga intención de comprar.
        </LegalP>
      </>
    ),
  },
  {
    id: 'listing-accuracy',
    title: 'Exactitud de los datos de anuncios MLS / IDX',
    body: (
      <>
        <LegalP>
          Los anuncios de propiedades publicados en este sitio web pueden proporcionarse total o parcialmente mediante fuentes de Internet Data Exchange (IDX) de los Servicios de Listados Múltiples (MLS) locales que prestan servicio a Miami y el sur de Florida. Esta información proviene de los agentes que publican las propiedades y de fuentes externas, no de nosotros, y se proporciona "tal como está" y según su disponibilidad.
        </LegalP>
        <LegalList
          items={[
            'Toda la información de los anuncios, incluidos precios, estado, superficie, tamaño del terreno, número de habitaciones, año de construcción, impuestos, cuotas de asociaciones, zonificación, asignación escolar y fotografías, se considera confiable, pero no está garantizada y debe verificarse de manera independiente.',
            'Los anuncios pueden estar retrasados, incompletos o desactualizados. Una propiedad que aparece como disponible podría estar bajo contrato, retirada del mercado o vendida. Los precios pueden cambiar sin previo aviso.',
            'Las medidas y los planos son aproximados. Las representaciones gráficas, el amueblado virtual y las fotografías podrían no reflejar el estado actual de una propiedad.',
            'Nada de lo publicado en este sitio web constituye una tasación ni una garantía de valor. Las cifras automatizadas o generales de valoración son únicamente estimaciones.',
            'El contenido IDX está destinado al uso personal y no comercial de los consumidores para identificar posibles propiedades y no puede utilizarse para ningún otro propósito. Algunas propiedades pueden ser comercializadas por otras agencias y siguen siendo propiedad de sus respectivos agentes inmobiliarios.',
            'Nos reservamos el derecho de corregir o eliminar el contenido de los anuncios en cualquier momento, incluso cuando así lo solicite el MLS correspondiente o el agente que publica la propiedad.',
          ]}
        />
        <LegalP>
          Los compradores y vendedores son responsables de verificar todos los datos importantes mediante sus propias inspecciones, asesores profesionales y registros públicos antes de confiar en cualquier información presentada aquí.
        </LegalP>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Propiedad intelectual',
    body: (
      <>
        <LegalP>
          Salvo el contenido de terceros identificado a continuación, el diseño, texto, gráficos, fotografías, videos, estructura y código de este sitio web son propiedad de Jose Anzola o se utilizan bajo licencia, y están protegidos por las leyes de derechos de autor, marcas registradas y otras leyes de propiedad intelectual de Estados Unidos. Usted puede consultar e imprimir páginas únicamente para su uso personal y no comercial. Cualquier otra reproducción, modificación, distribución, republicación o creación de obras derivadas requiere nuestro permiso previo por escrito.
        </LegalP>
        <LegalList
          items={[
            'El nombre, logotipo y marcas relacionadas de "Compass" son propiedad de Compass, Inc. y se utilizan de acuerdo con sus normas de marca. Jose Anzola es un agente afiliado a Compass y no es propietario de dichas marcas.',
            'Los datos de los anuncios MLS, las fotografías de las propiedades y las compilaciones relacionadas siguen siendo propiedad del MLS correspondiente, del agente que publica la propiedad o del fotógrafo, y se utilizan bajo licencia.',
            'Los nombres de productos, logotipos y marcas registradas de terceros que aparecen en este sitio web pertenecen a sus respectivos propietarios y se utilizan únicamente con fines de identificación.',
          ]}
        />
        <LegalP>
          Si considera que algún contenido de este sitio web infringe sus derechos de autor, comuníquese con nosotros e incluya una descripción del material y su ubicación. Investigaremos el asunto y responderemos oportunamente.
        </LegalP>
      </>
    ),
  },
  {
    id: 'fair-housing',
    title: 'Compromiso con la vivienda justa',
    body: (
      <>
        <LegalP>
          Estamos plenamente comprometidos con la letra y el espíritu de la política de Estados Unidos para garantizar la igualdad de oportunidades de vivienda en todo el país. Jose Anzola y Compass respaldan y cumplen con la Ley Federal de Vivienda Justa (Fair Housing Act), la Ley de Estadounidenses con Discapacidades (Americans with Disabilities Act), la Ley de Vivienda Justa de Florida y las ordenanzas aplicables del condado de Miami-Dade.
        </LegalP>
        <LegalP>
          No discriminamos en la venta, alquiler, financiación o comercialización de viviendas, ni en la prestación de servicios de corretaje inmobiliario, por motivos de raza, color, religión, sexo, discapacidad, situación familiar, origen nacional ni ninguna otra característica protegida por las leyes federales, estatales o locales aplicables.
        </LegalP>
        <LegalP>
          Las descripciones de propiedades y vecindarios de este sitio web tienen como finalidad describir la propiedad en sí y nunca indicar una preferencia ni dirigir a una persona hacia o fuera de una comunidad por una característica protegida. La información sobre escuelas, datos demográficos y comentarios sobre vecindarios de fuentes externas se proporciona únicamente con fines informativos generales y cada comprador debe verificarla de manera independiente según sus propias necesidades. Todas las consultas recibidas a través de este sitio web se atienden por igual.
        </LegalP>
      </>
    ),
  },
  {
    id: 'third-party-links',
    title: 'Enlaces y servicios de terceros',
    body: (
      <LegalP>
        Este sitio web puede incluir enlaces o integrar sitios web y servicios de terceros, como herramientas de búsqueda MLS, calculadoras hipotecarias, proveedores de mapas, herramientas de programación de citas, plataformas de reseñas y redes sociales. Estos servicios son controlados por terceros. No los respaldamos ni somos responsables de su contenido, exactitud, disponibilidad, términos o prácticas de privacidad. El uso de cualquier servicio de terceros se rige por los términos de su propio proveedor.
      </LegalP>
    ),
  },
  {
    id: 'limitation-of-liability',
    title: 'Exenciones de responsabilidad y limitación de responsabilidad',
    body: (
      <>
        <LegalP>
          Este sitio web y todo su contenido se proporcionan "tal como están" y "según disponibilidad", sin garantías de ningún tipo, expresas o implícitas. En la máxima medida permitida por la ley, rechazamos todas las garantías, incluidas las garantías implícitas de comerciabilidad, idoneidad para un propósito particular, titularidad, ausencia de infracción y cualquier garantía de que el sitio web funcione sin interrupciones, sea seguro, esté libre de errores o que su contenido, incluidos los datos de anuncios, sea exacto, completo o esté actualizado.
        </LegalP>
        <LegalP>
          En la máxima medida permitida por la ley, Jose Anzola, Compass y sus respectivas empresas afiliadas, agentes, empleados y proveedores de contenido no serán responsables por daños indirectos, incidentales, especiales, consecuentes, ejemplares o punitivos, ni por pérdida de beneficios, oportunidades o datos, que surjan de o estén relacionados con el uso de este sitio web o la confianza depositada en cualquier información obtenida del mismo, incluidos datos MLS o IDX inexactos o retrasados, incluso si se les ha informado de la posibilidad de dichos daños.
        </LegalP>
        <LegalP>
          Cuando la responsabilidad no pueda excluirse, nuestra responsabilidad total y acumulada relacionada con el sitio web se limitará a cien dólares estadounidenses (US$100). Nada de lo dispuesto en estos Términos limita ninguna responsabilidad que legalmente no pueda limitarse, incluidas las obligaciones derivadas de la legislación de licencias inmobiliarias de Florida en relación con una contratación real de servicios de corretaje. Algunas jurisdicciones no permiten determinadas exclusiones de garantías o limitaciones de responsabilidad, por lo que algunas partes de esta sección podrían no aplicarse a usted.
        </LegalP>
      </>
    ),
  },
  {
    id: 'indemnification',
    title: 'Indemnización',
    body: (
      <LegalP>
        Usted acepta indemnizar y eximir de responsabilidad a Jose Anzola y Compass, así como a sus respectivas empresas afiliadas, agentes y empleados, frente a cualquier reclamación, pérdida, responsabilidad, daño, costo y gasto, incluidos honorarios razonables de abogados, que surjan de su uso de este sitio web, del incumplimiento de estos Términos o de la violación de cualquier ley aplicable o de los derechos de terceros.
      </LegalP>
    ),
  },
  {
    id: 'governing-law',
    title: 'Ley aplicable y divisibilidad',
    body: (
      <LegalP>
        Estos Términos se rigen por las leyes del estado de Florida, sin tener en cuenta sus normas sobre conflictos de leyes. Cualquier disputa que surja de o esté relacionada con este sitio web o estos Términos deberá presentarse exclusivamente ante los tribunales estatales o federales ubicados en el condado de Miami-Dade, Florida, y usted acepta la jurisdicción de dichos tribunales. Si alguna disposición de estos Términos se considera inaplicable, dicha disposición se limitará o eliminará en la medida mínima necesaria y las disposiciones restantes continuarán en pleno vigor. Estos Términos, junto con la Política de Privacidad, constituyen el acuerdo completo entre usted y nosotros con respecto al uso de este sitio web.
      </LegalP>
    ),
  },
]

function TermsAndConditions() {
  return (
    <LegalPage
      eyebrow="Términos y Condiciones"
      title="Las condiciones que rigen el uso de este sitio web."
      intro="Lea atentamente estos términos. Describen cómo puede utilizar este sitio web, cómo interpretar la información de anuncios MLS e IDX, la propiedad intelectual, nuestro compromiso con la vivienda justa y los límites de nuestra responsabilidad."
      effectiveDate={EFFECTIVE_DATE}
      sections={sections}
    />
  )
}
