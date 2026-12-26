import { images, site, videos } from './site'
import type { Content } from './types'

const P = '[pendiente]'

export const es: Content = {
  seo: {
    home: {
      title: 'Alejandro Sánchez Cuétara · Desarrollador Full Stack',
      description:
        'Full Stack con visión de negocio: aplicaciones web con Django, React y PostgreSQL, del modelo de datos al despliegue.',
    },
    privacy: {
      title: 'Política de privacidad · Alejandro Sánchez Cuétara',
      description: 'Cómo trato los datos que me envías desde el formulario de contacto.',
    },
    notFound: {
      title: 'Página no encontrada · Page not found · Alejandro Sánchez Cuétara',
      description: 'La página que buscas no existe. · The page you are looking for does not exist.',
    },
    caseSuffix: 'Caso de estudio · Alejandro Sánchez Cuétara',
    jobTitle: 'Desarrollador Full Stack',
  },
  ui: {
    skip: 'Saltar al contenido',
    logoLabel: 'Alejandro Sánchez Cuétara, ir al inicio',
    navLabel: 'Principal',
    menu: 'Menú',
    langLabel: 'Idioma',
    toDark: 'Cambiar a modo oscuro',
    toLight: 'Cambiar a modo claro',
    downloadCv: 'Descargar CV',
    sections: {
      proyectos: 'Proyectos',
      'sobre-mi': 'Sobre mí',
      trayectoria: 'Trayectoria',
      'que-necesitas': '¿Qué necesitas?',
      contacto: 'Contacto',
    },
  },
  hero: {
    kicker: 'Alejandro Sánchez Cuétara · Madrid',
    titleBefore: 'Desarrollador Full Stack con visión de ',
    titleAccent: 'negocio',
    titleAfter: '.',
    lead: 'Construyo aplicaciones web con Django, React y PostgreSQL, desde el modelo de datos hasta el despliegue, y antes de escribir código me pregunto para quién es y qué problema resuelve.',
    ctaProjects: 'Ver proyectos',
    codeLabel: 'Resumen del perfil en formato de código',
    codeName: 'perfil',
    code: [
      { key: 'stack', value: 'Django · React · PostgreSQL' },
      { key: 'antes', value: 'ADE · marketing · finanzas' },
      { key: 'enfoque', value: 'problema → producto' },
      { key: 'en_producción', value: 3 },
      { key: 'idiomas', value: ['es', 'en'] },
    ],
  },
  projects: {
    title: 'Casos de estudio',
    aside:
      'Tres proyectos en producción, contados como se cuentan en una empresa: problema, decisiones y resultado.',
    viewCase: 'Ver caso de estudio',
    soonLabel: 'Próximamente',
    soonName: 'Iris',
    soonText: 'asistente personal por voz que lleva el estado de mis proyectos.',
    moreTitle: 'Más proyectos en GitHub',
  },
  about: {
    title: 'Del negocio al código',
    photoAlt: 'Alejandro Sánchez Cuétara',
    paragraphs: [
      'Desde siempre me ha apasionado el mundo de la empresa, los negocios y los proyectos. Por eso empecé por ADE, Marketing y Gestión Comercial, y lo completé con un Máster en Marketing Digital. Hoy sumo a esa base el desarrollo Full Stack y el desarrollo Blockchain: entiendo qué necesita un negocio y sé construirlo.',
      'Por el camino he trabajado en finanzas, eventos, ventas y operaciones, y ahora hago proyectos reales y desplegados, como la web de la clínica en la que trabajo o una red social que protege de spoilers según tu progreso en cada serie.',
    ],
    cta: {
      before: 'Mira ',
      projects: 'mis proyectos',
      middle: ' o ',
      need: 'cuéntame qué necesitas desarrollar',
      after: '.',
    },
    beforeTitle: 'Antes del código',
    before: [
      { title: 'Finanzas', desc: 'contabilidad, conciliaciones, informes' },
      { title: 'Eventos y contenidos', desc: '@slan, enerTIC, WordPress' },
      { title: 'Ventas', desc: 'también en inglés, en Londres' },
      { title: 'Operaciones', desc: 'día a día de una clínica' },
    ],
    stackTitle: 'Stack',
    stack: [
      { label: 'Backend', value: 'Python · Django · Django Channels' },
      { label: 'Frontend', value: 'React · TypeScript · JavaScript · HTML/CSS' },
      { label: 'Datos', value: 'PostgreSQL · SQLite · SQL · Redis' },
      { label: 'Herramientas', value: 'Git/GitHub · Docker · Linux' },
      { label: 'CMS y SEO', value: 'WordPress · Elementor · SEO' },
      { label: 'IA', value: 'IA generativa · agentes · automatización' },
    ],
  },
  timeline: {
    title: 'Experiencia y formación',
    kinds: { work: 'Trabajo', edu: 'Formación' },
    items: [
      {
        when: 'dic. 2026',
        kind: 'edu',
        title: 'Máster en Desarrollo Web Full Stack',
        place: 'Conquer Blocks',
        desc: 'TFM (RevealLess) defendido y aprobado.',
      },
      {
        when: 'dic. 2026',
        kind: 'edu',
        title: 'Máster en Desarrollo Blockchain',
        place: 'Conquer Blocks',
        desc: 'Solidity, EVM, Ethers.js, Rust, Go y Solana.',
      },
      {
        when: 'mar. 2024 – hoy',
        kind: 'work',
        title: 'Administración, secretaría y asistencia en quirófano',
        place: 'Madrid Hand Surgery Center',
        desc: 'Agenda, citas y documentación; coordinación con pacientes y profesionales; facturación, autorizaciones y aseguradoras.',
      },
      {
        when: 'abr. – oct. 2021',
        kind: 'work',
        title: 'Comercial y soporte logístico',
        place: 'JEMED Importaciones',
        desc: 'Material quirúrgico para profesionales de traumatología.',
      },
      {
        when: '2018 – 2019',
        kind: 'work',
        title: 'Organización de eventos y contenidos',
        place: 'AMPLIATEC',
        desc: 'Eventos para @slan y enerTIC; contenidos web en WordPress; email marketing con Mailchimp.',
      },
      {
        when: '2016 – 2017',
        kind: 'edu',
        title: 'Máster en Marketing Digital',
        place: 'ICEMD',
        desc: 'SEO, estrategia digital, CRM, analítica y e-commerce.',
      },
      {
        when: 'ene. – may. 2016',
        kind: 'work',
        title: 'Agente de ventas',
        place: 'CREDICO · Londres',
        desc: 'Venta directa y atención al cliente en inglés.',
      },
      {
        when: '2013 – 2015',
        kind: 'work',
        title: 'Administración, contabilidad y finanzas',
        place: 'BORMarket',
        desc: 'Facturación, conciliaciones, informes y automatización con Excel.',
      },
      {
        when: '2014 – 2015',
        kind: 'edu',
        title: 'Título Superior en Dirección de Marketing y Gestión Comercial',
        place: 'ESIC',
        desc: 'Investigación de mercados, producto, marcas y precios.',
      },
      {
        when: '2010 – 2015',
        kind: 'edu',
        title: 'Grado en Administración y Dirección de Empresas',
        place: 'URJC (cursado en ESIC)',
        desc: 'Dirección estratégica, finanzas y contabilidad.',
      },
    ],
    languages: 'Idiomas: español nativo · inglés intermedio',
  },
  need: {
    title: 'Cuéntame tu caso y te digo cómo lo resolvería.',
    intro:
      'Tanto si buscas a alguien para tu equipo como si tienes un proyecto o un proceso que mejorar, empiezo igual: entendiendo el problema y lo que necesita tu negocio.',
    steps: [
      { title: 'Me cuentas qué necesitas', desc: 'En pocas líneas, sin tecnicismos.' },
      { title: 'Lo analizo', desc: 'Problema, usuarios, restricciones y opciones.' },
      {
        title: 'Te respondo con una primera propuesta',
        desc: 'Cómo lo enfocaría y qué haría falta.',
      },
    ],
    form: {
      label: 'Cuéntame tu caso',
      needLegend: '¿Qué buscas?',
      needs: {
        equipo: {
          title: 'Un perfil para mi equipo',
          desc: 'Busco a alguien Full Stack o backend.',
        },
        proyecto: { title: 'Un proyecto web', desc: 'Una web, una app o un MVP.' },
        proceso: {
          title: 'Mejorar un proceso',
          desc: 'Automatizar o digitalizar algo de mi negocio.',
        },
      },
      name: 'Nombre',
      email: 'Email',
      company: 'Empresa',
      optional: '(opcional)',
      timeline: 'Plazo',
      timelines: ['Lo antes posible', 'En 1–3 meses', 'Sin prisa, estoy explorando'],
      message: 'Cuéntame el caso',
      messagePlaceholder: 'Qué problema quieres resolver, para quién y qué tienes ahora.',
      consentBefore: 'He leído y acepto la ',
      consentLink: 'política de privacidad',
      consentAfter: '. Solo usaré tus datos para responderte.',
      submit: 'Enviar mi caso',
      sending: 'Enviando…',
      errors: {
        name: 'Escribe tu nombre.',
        email: 'Escribe un email válido, por ejemplo nombre@empresa.com.',
        message: 'Cuéntame en unas líneas qué necesitas.',
        consent: 'Necesito que aceptes la política de privacidad para responderte.',
      },
      successTitle: '¡Recibido!',
      successText:
        'Gracias por contarme tu caso. Te escribiré al email que me has dejado con una primera propuesta.',
      again: 'Enviar otro caso',
      failureTitle: 'No se ha podido enviar.',
      failureText: 'Inténtalo de nuevo en un momento o escríbeme directamente a',
    },
  },
  contact: {
    title: '¿Hablamos?',
    copyright: '© 2026 Alejandro Sánchez Cuétara',
    builtWith: 'React · TypeScript · Vite',
  },
  caseStudy: {
    kicker: 'Caso de estudio',
    allProjects: 'Todos los proyectos',
    allProjectsShort: 'Proyectos',
    meta: { role: 'Papel', context: 'Contexto', stack: 'Stack', links: 'Enlaces' },
    sections: {
      problem: 'Problema',
      constraints: 'Contexto y restricciones',
      decisions: 'Decisiones y trade-offs',
      shots: 'Capturas',
      result: 'Resultado',
      next: 'Qué haría después',
    },
    decision: { choice: 'Qué elegí', why: 'Por qué', cost: 'Qué sacrifiqué' },
    zoom: 'Ampliar imagen',
    prev: 'Imagen anterior',
    next: 'Imagen siguiente',
    show: 'Ver imagen',
    close: 'Cerrar',
    play: 'Reproducir',
    videoNote: 'Al reproducirlo se carga el reproductor de YouTube (youtube-nocookie.com).',
    navLabel: 'Casos de estudio',
    back: 'Volver a proyectos',
    nextCase: 'Siguiente caso',
  },
  privacy: {
    title: 'Política de privacidad',
    updated: 'Última actualización: diciembre de 2026',
    sections: [
      {
        title: 'Quién trata tus datos',
        body: [`Alejandro Sánchez Cuétara, responsable de esta web. Contacto: ${site.email}.`],
      },
      {
        title: 'Qué datos recojo',
        body: [
          'Solo los que envías desde el formulario «¿Qué necesitas?»: nombre, email, empresa (si la indicas), el tipo de consulta, el plazo y tu mensaje.',
        ],
      },
      {
        title: 'Para qué los uso',
        body: [
          'Para responderte y, según lo que elijas, valorar una oferta de empleo o preparar una propuesta para tu proyecto. No los uso para enviarte publicidad ni los cedo a nadie para fines comerciales.',
        ],
      },
      {
        title: 'Base legal',
        body: [
          'Tu consentimiento, que das al marcar la casilla antes de enviar, y la aplicación de medidas precontractuales cuando me pides una propuesta.',
        ],
      },
      {
        title: 'Cuánto tiempo los guardo',
        body: [
          'El tiempo necesario para atender tu consulta. Si no llegamos a colaborar, los borro como máximo 12 meses después del último contacto. Si trabajamos juntos, los conservaré durante los plazos que exija la ley.',
        ],
      },
      {
        title: 'Quién más interviene',
        body: [
          'Para que la web funcione uso estos proveedores, que tratan los datos solo por mi cuenta:',
          [
            'Formspree (EE. UU.): recibe el formulario y me lo reenvía por email.',
            'Google (Gmail): donde recibo y guardo los mensajes.',
            'Cloudflare: aloja la web y, para servirla y protegerla, procesa datos técnicos como tu dirección IP.',
          ],
          'Algunos están fuera del Espacio Económico Europeo. En esos casos, las transferencias se hacen con las garantías que prevé el RGPD, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU.',
        ],
      },
      {
        title: 'Vídeos de YouTube',
        body: [
          'Los vídeos usan el modo de privacidad mejorada y no se carga nada de YouTube hasta que pulsas para reproducirlos. Al hacerlo, Google puede usar cookies según su propia política de privacidad.',
        ],
      },
      {
        title: 'Cookies',
        body: [
          'Esta web no usa cookies propias ni herramientas de analítica. Solo guarda en tu navegador el idioma y el tema (claro u oscuro) que eliges, para recordarlos en tu próxima visita.',
        ],
      },
      {
        title: 'Tus derechos',
        body: [
          `Puedes pedir el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento, limitarlo, pedir su portabilidad o retirar tu consentimiento en cualquier momento. Escríbeme a ${site.email}. Si crees que no he atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`,
        ],
      },
    ],
    back: 'Volver al inicio',
  },
  notFound: {
    kicker: 'Error 404',
    title: 'Esta página no existe.',
    text: 'Puede que el enlace esté mal escrito o que la página se haya movido.',
    cta: 'Volver al inicio',
  },
  cases: [
    {
      slug: 'revealless',
      published: true,
      name: 'RevealLess',
      tag: 'Producto propio · TFM',
      year: '2026',
      summary: 'Red social que oculta los spoilers según dónde vas en cada serie, libro o manga.',
      tagline: 'Red social que oculta los spoilers según dónde vas en cada serie, libro o manga.',
      chips: ['Django', 'React', 'PostgreSQL', 'Channels', 'IA'],
      tint: 'blue',
      role: 'Proyecto propio, de principio a fin',
      context: 'TFM · defendido y aprobado · 2026',
      stack: ['Django', 'React', 'PostgreSQL', 'Channels', 'IA'],
      links: [
        { label: 'revealless.es', href: 'https://revealless.es' },
        { label: 'GitHub', href: 'https://github.com/ASCiiLex/RevealLess' },
      ],
      cover: { alt: 'Captura principal de RevealLess: feed con un spoiler oculto' },
      card: '/img/proyectos/revealless/portada',
      video: {
        id: videos.revealless,
        title: 'Vídeo de presentación de RevealLess',
        poster: images.revealless.poster,
      },
      problem:
        'En las redes sociales no se puede hablar de una serie sin arriesgarte a destripársela a otros, o a que te la destripen a ti.',
      constraints:
        'TFM con una rúbrica que obligaba a usar backend Django, integrar React y desplegarlo en público. Plazo acotado y trabajo en solitario.',
      decisions: [
        {
          choice: 'Visibilidad ligada al progreso por capítulo o episodio',
          why: 'Filtra con precisión para cada usuario, en vez de una etiqueta genérica de «spoiler».',
          cost: 'Un modelo de datos más complejo y un catálogo que importar.',
        },
        {
          choice: 'IA como asistente que sugiere etiquetas y avisa',
          why: 'Más fiable y más barata que un oráculo que lo lee todo.',
          cost: 'La decisión final sigue siendo humana.',
        },
        {
          choice: 'React solo donde aporta; plantillas de Django en el resto',
          why: 'Cumple la rúbrica sin montar una SPA completa.',
          cost: 'Dos formas de pintar interfaz en el mismo proyecto.',
        },
        {
          choice: 'Blindaje entre continuidades (manga y anime)',
          why: 'La misma historia avanza distinto en cada formato.',
          cost: 'Más reglas que probar: 259 tests.',
        },
      ],
      shots: [
        {
          alt: 'Ficha de El Señor de los Anillos (Películas) vista por tres usuarios con un progreso del 33 %, 66 % y 100 %: la descripción de Frodo pasa de «Portador del Anillo» a «Se separó de la Comunidad» y a «Partió a los Puertos Grises».',
          caption:
            'Al avanzar en la obra cambian hasta las fichas de personaje: Frodo pasa de «Portador del Anillo» a «Partió a los Puertos Grises».',
          image: images.revealless.characters,
        },
        {
          alt: 'Formulario de publicación de RevealLess: post comparativo entre El Señor de los Anillos y Star Wars, con el aviso «Crossover: solo lo verá quien haya llegado en las dos obras», un tema nuevo propuesto y la parte de cada obra de la que habla.',
          caption:
            'Publicar con frontera de spoiler: la IA la sugiere y, en un crossover, solo lo ve quien ha llegado en las dos obras.',
          image: images.revealless.publish,
        },
        {
          alt: 'Feed de RevealLess con posts de One Piece: uno compara una viñeta del manga con la misma escena del anime e indica la saga de Arabasta y el arco de Whisky Peak; otros enfrentan a Usopp con Sogeking y a Katakuri con King.',
          caption:
            'Continuidades enlazadas: un post que compara el manga y el anime de One Piece, con su saga y su arco.',
          image: images.revealless.continuities,
        },
        {
          alt: 'Ficha de One Piece (Anime) vista por dos usuarios: en el episodio 313 la recompensa de Luffy es de 300.000.000 ฿ y en el episodio 72, de 30.000.000 ฿, y Zoro y Nami aún no muestran la suya.',
          caption:
            'Las recompensas de los personajes de One Piece cambian según el episodio en el que vas.',
          image: images.revealless.bounties,
        },
        {
          alt: 'Tres usuarios de RevealLess lado a lado: los dos primeros ven en su feed una publicación sobre la muerte de Smaug en El Hobbit; el tercero, que aún no ha llegado a esa parte, tiene el feed vacío.',
          caption:
            'La misma publicación vista por tres usuarios: quien aún no ha llegado a esa parte no la ve.',
          image: images.revealless.feed,
        },
      ],
      result:
        'Desplegado en producción y aprobado como TFM. Aún no está abierto al público general.',
      metrics: [
        { value: '259', label: 'tests en el blindaje entre continuidades' },
        { value: '47', label: 'obras en el catálogo, entre películas, series, libros y manga' },
      ],
      next: 'Abrirlo a un grupo cerrado de usuarios para medir cuánto contenido etiquetan y cuántos avisos de la IA aceptan, antes de ampliar el catálogo.',
    },
    {
      slug: 'sistema-inventario',
      published: true,
      name: 'SistemaInventario',
      tag: 'Producto propio',
      year: '2026',
      summary:
        'Gestión de inventario con dashboard, alertas de stock bajo y auditoría multiusuario.',
      tagline: 'Gestión de inventario con dashboard, alertas y auditoría.',
      chips: ['Django', 'Python', 'PostgreSQL', 'HTMX', 'Docker'],
      tint: 'green',
      role: 'Proyecto propio',
      context: 'Entrega del máster convertida en producto · 2026',
      stack: ['Django', 'Python', 'PostgreSQL', 'HTMX', 'Docker'],
      links: [
        {
          label: 'Probar la demo',
          href: 'https://sistemainventario.up.railway.app',
          primary: true,
          note: 'Sin registro. Si lleva un rato sin visitas, puede tardar en arrancar.',
        },
        { label: 'GitHub', href: 'https://github.com/ASCiiLex/SistemaInventario_Django' },
      ],
      // Portada de marca, decorativa: el nombre del caso ya está en el h1.
      cover: { alt: '', image: images.sistemaInventario.head },
      card: '/img/proyectos/sistema-inventario/portada',
      problem:
        'Un pequeño negocio necesita saber qué stock tiene, cuánto vale y cuándo reponer, sin depender de hojas de cálculo.',
      constraints: 'Empezó como entrega del máster y ha evolucionado hacia un producto real.',
      decisions: [
        {
          choice: 'Renderizado en servidor con Django en vez de una SPA',
          why: 'Menos complejidad y desarrollo más rápido.',
          cost: 'Menos interactividad.',
        },
        {
          choice: 'Alertas de stock bajo y valor del inventario en el dashboard',
          why: 'Lo que importa al negocio, a primera vista.',
          cost: 'Hay que calcular los avisos con cada cambio de stock sin frenar la aplicación.',
        },
        {
          choice: 'Multiusuario con permisos y registro de auditoría',
          why: 'Saber quién cambió qué.',
          cost: 'Más trabajo en modelos y tests.',
        },
        {
          choice: 'Bloqueos y claves únicas en cada movimiento de stock',
          why: 'Que dos personas a la vez, o un doble clic, no descuadren el inventario.',
          cost: 'Más complejidad y tests de concurrencia.',
        },
        {
          choice: 'Una empresa de prueba para cada visitante de la demo',
          why: 'Nadie ve ni estropea los datos de otro.',
          cost: 'Hubo que rehacer la carga de datos: de 2.524 consultas a 46.',
        },
      ],
      shots: [
        {
          alt: 'Dashboard de SistemaInventario a 1440 px con la empresa ficticia «Ferretería Demo»: indicadores de 1288 unidades en stock, 5161,65 € de valor del inventario, 2 pedidos pendientes y 0 productos en riesgo; un gráfico de barras con el stock por categoría (Electricidad, Fijación, Herramientas y Pintura) y la tabla de productos bajo mínimo, como una bombilla LED E27 con 8 unidades en Tienda Centro frente a un mínimo de 20.',
          caption:
            'Panel principal: valor del inventario, stock por categoría y productos bajo mínimo.',
          image: images.sistemaInventario.dashboard,
        },
        {
          alt: 'Lista de notificaciones de SistemaInventario filtrada por stock bajo: cinco avisos nuevos con prioridad «Warning», como «Stock bajo en Almacén Central: Pintura plástica blanca 15 L» o «Stock bajo en Almacén Norte: Taladro percutor 750 W», cada uno con su producto, su fecha y un botón para marcarlo como leído.',
          caption: 'Alertas de stock bajo para reponer antes de quedarse sin existencias.',
          image: images.sistemaInventario.alerts,
        },
        {
          alt: 'Registro de auditoría de SistemaInventario con 308 registros y filtros por fechas, usuario, acción y modelo: cada fila muestra la fecha, el usuario de demo, la acción (Create o Update), el modelo (StockTransfer, StockMovement o StockItem) y los cambios campo a campo, como la cantidad de un artículo que pasa de 39 a 8.',
          caption:
            'Registro de auditoría: quién cambió qué y cuándo, con más de 300 movimientos de demo.',
          image: images.sistemaInventario.audit,
        },
      ],
      result:
        'Desplegado, con demo pública sin registro. Incluye pedidos, transferencias entre almacenes, importación CSV y auditoría.',
      metrics: [
        { value: 'Más de 180', label: 'tests automáticos' },
        { value: '46', label: 'consultas para crear una demo completa, antes 2.524' },
      ],
      next: 'Exportar la auditoría, preferencias de notificación por usuario y edición masiva de productos.',
    },
    {
      slug: 'madrid-hand',
      published: true,
      name: 'Madrid Hand Surgery',
      tag: 'Cliente real',
      year: '2026',
      summary:
        'Web corporativa y reserva de citas online para una clínica. Las citas llegan solo por SEO.',
      tagline: 'Web corporativa y reserva de citas online para una clínica de cirugía de mano.',
      chips: ['WordPress', 'Elementor Pro', 'SEO', 'Amelia'],
      tint: 'orange',
      role: 'Todo, del análisis al despliegue',
      context: 'Cliente real · julio de 2026',
      stack: [
        'WordPress',
        'Elementor Pro',
        'Rank Math',
        'Amelia',
        'Fluent Forms',
        'Wordfence',
        'Members',
      ],
      links: [{ label: 'madridhand.es', href: 'https://madridhand.es' }],
      // Capturas sin datos de pacientes.
      // Portada de marca, decorativa: el nombre del caso ya está en el h1.
      cover: { alt: '', image: images.madridHand.head },
      card: '/img/proyectos/madrid-hand/portada',
      problem:
        'La clínica necesitaba presencia online y una forma de captar pacientes sin depender del teléfono.',
      constraints:
        'Trabajo en la clínica, así que conocía el día a día de secretaría desde dentro. El personal no es técnico y tenía que poder editar la web sin ayuda.',
      decisions: [
        {
          choice: 'WordPress en vez de una web a medida en React',
          why: 'La clínica puede editarla y mantenerla sola.',
          cost: 'Menos control del código a cambio de autonomía del cliente.',
        },
        {
          choice: 'Amelia para las citas en vez de un formulario',
          why: 'El paciente reserva directamente, sin pasar por el teléfono.',
          cost: 'Plugin de pago, elegido tras la aprobación del cliente.',
        },
        {
          choice: 'Rank Math con SEO local',
          why: 'Captar búsquedas de la zona sin gastar en anuncios.',
          cost: P,
        },
        {
          choice: 'Roles con Members y seguridad con Wordfence',
          why: 'Cada persona edita solo lo suyo y el sitio está protegido.',
          cost: P,
        },
      ],
      shots: [
        {
          alt: 'Portada de madridhand.es a 1440 px: logotipo, menú y botón «Pide tu cita aquí»; debajo, el titular «Cirugía de Mano en Madrid: Especialista en Mano y Nervio Periférico», la sede San Francisco de Asís, el horario de martes y miércoles y el botón para pedir cita en esa sede.',
          caption: 'Portada: especialidad, sedes y horario a primera vista.',
          image: images.madridHand.home,
        },
        {
          alt: 'Sección de la portada de madridhand.es «Cirugía de Mano en Madrid con técnicas quirúrgicas avanzadas»: ocho tarjetas con icono para Cirugía de Mano, Nervio Periférico, Túnel Carpiano, Prótesis y placas, Artroscopia, Fracturas, Microcirugía y Lesiones.',
          caption: 'Tratamientos organizados para que el paciente encuentre su caso.',
          image: images.madridHand.treatments,
        },
        {
          alt: 'Página «Pedir cita» de madridhand.es: titular «Consulte con Madrid Hand Surgery Center» y el asistente de reserva online vacío, con los pasos Seleccionar tipo de consulta, Fecha y Hora y Tu Información, y un desplegable para elegir el servicio.',
          caption: 'Reserva de cita online, sin pasar por el teléfono.',
          image: images.madridHand.booking,
        },
        {
          alt: 'Portada de madridhand.es en un móvil de 390 px: menú plegado, logotipo, botón «Pide tu cita aquí» y el titular, la sede y el horario apilados en una columna.',
          caption: 'Diseño adaptado a móvil.',
          image: images.madridHand.mobile,
        },
      ],
      result:
        'Las citas llegan solo por posicionamiento orgánico, sin ninguna promoción. [pendiente: cifras de Search Console y reservas]',
      metrics: [],
      next: P,
    },
    {
      slug: 'iris',
      published: false,
      name: 'Iris',
      tag: 'Producto propio',
      year: '2026',
      summary: 'Asistente personal por voz que lleva el estado de mis proyectos.',
      tagline: 'Asistente personal por voz que lleva el estado de mis proyectos.',
      chips: [],
      tint: 'neutral',
      role: P,
      context: P,
      stack: [],
      links: [],
      cover: { alt: 'Captura principal de Iris' },
      problem: P,
      constraints: P,
      decisions: [],
      shots: [],
      result: P,
      metrics: [],
      next: P,
    },
  ],
}
