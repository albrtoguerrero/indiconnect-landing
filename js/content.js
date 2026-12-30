/*
 * ÚNICA fuente de contenido de la landing.
 * Para actualizar avances al cierre de un sprint edita SOLO este archivo
 * (estados de `progress.sprints`, `lastUpdated`, estados de las decisiones, equipo).
 *
 * Estados válidos:
 *   decisiones/modelo: "Borrador" | "En revisión" | "Aprobado" | "Descartado"
 *   hitos:             "Pendiente" | "En curso" | "Entregado"
 */

// Nombre provisional del grupo y de la plataforma. Cámbialo aquí y solo aquí.
var BRAND_NAME = "IndiConnect";

window.CONTENT = {
  brand: {
    name: BRAND_NAME,
    tagline: "Proyecto universitario · Ingeniería del Software"
  },

  lastUpdated: "2026-12-07", // formato AAAA-MM-DD

  legal: "Proyecto académico ficticio, sin vinculación con Inditex ni con ninguna otra empresa o marca real.",

  ui: {
    skipLink: "Saltar al contenido",
    demoButton: "Ver demo",
    navLabel: "Secciones de la página",
    themeToDark: "Modo oscuro",
    themeToLight: "Modo claro",
    themeLabel: "Cambiar tema de color",
    updatedLabel: "Última actualización:",
    legalLabel: "Aviso legal",
    noscript: "Esta página necesita JavaScript para mostrar su contenido.",
    locale: "es-ES",
    and: "y",
    ofWord: "de",
    inDraft: "en Borrador",
    approved: "aprobadas",
    metaDescription: "Landing de un proyecto académico ficticio de Ingeniería del Software: carrito unificado con subpedidos por marca.",
    langToggle: { label: "English", aria: "Cambiar el idioma a inglés" },
    snapshot: {
      title: "Estado del proyecto",
      current: "Hito actual",
      delivered: "Hitos entregados",
      decisions: "Decisiones de diseño",
      needs: "Necesidades documentadas",
      criteria: "Criterios de aceptación",
      updated: "Actualizado"
    },
    heroTimelineTitle: "Cronograma del proyecto",
    heroTimelineLink: "Ver la documentación",
    heroDefence: "Defensa grupal: 15 de enero de 2027",
    viewLabels: { contexto: "Contexto", definicion: "Definición", requisitos: "Requisitos", seguimiento: "Seguimiento" },
    viewsLabel: "Vistas de la página",
    searchBtn: "Buscar",
    promptsLink: "Ver los prompts de esta sección",
    searchTitle: "Buscar en la documentación",
    searchPlaceholder: "Una palabra o un identificador (RF-36, pago, S-01…)",
    searchClose: "Cerrar",
    searchHint: "Consejo: pulsa / en cualquier momento para abrir el buscador.",
    searchCount: "{n} resultados",
    searchOne: "1 resultado",
    searchMore: "Se muestran los primeros {n}. Afina la búsqueda para ver el resto.",
    searchNone: "Sin resultados para «{q}».",
    backToTop: "Volver arriba",
    reqNavLabel: "Contenido de esta sección",
    filterLabel: "Filtrar filas de las tablas",
    filterPlaceholder: "Escribe un identificador o una palabra (RF-36, pago, N-02…)",
    filterClear: "Borrar filtro",
    filterCount: "{n} de {total} filas visibles",
    filterNone: "Ninguna fila coincide con el filtro.",
    tableRegion: "Tabla desplazable",
    byLabel: "Responsable del cambio:",
    whatLabel: "Qué cambió",
    whyLabel: "Por qué",
    taskLabel: "Tarea en Asana"
  },

  nav: [
    { id: "problema", label: "Problema" },
    { id: "como-funciona", label: "Solución" },
    { id: "negocio", label: "Negocio" },
    { id: "alcance", label: "Alcance" },
    { id: "decisiones", label: "Decisiones" },
    { id: "riesgos", label: "Riesgos" },
    { id: "diseno", label: "Diseño" },
    { id: "requisitos", label: "Requisitos" },
    { id: "cambios", label: "Cambios" },
    { id: "validacion", label: "Validación" },
    { id: "trazabilidad", label: "Trazabilidad" },
    { id: "avances", label: "Avances" },
    { id: "documentacion", label: "Documentación" },
    { id: "evolucion", label: "Evolución" },
    { id: "testing", label: "Testing" },
    { id: "uso-ia", label: "Uso de IA" },
    { id: "equipo", label: "Equipo" }
  ],

  hero: {
    title: "Un solo carrito para todas las marcas del grupo",
    value: "Plataforma ficticia que reúne el catálogo de varias marcas de un mismo grupo textil y, al pagar, divide el pedido en subpedidos: uno por marca.",
    cta: { label: "Cómo funciona", href: "#como-funciona" },
    cta2: { label: "Ver la landing comercial", href: "comercial/" }
  },

  problem: {
    title: "El problema",
    intro: "Quien compra en varias marcas del mismo grupo debe entrar y pagar por separado en cada tienda online.",
    points: [
      { title: "Un pago por tienda", text: "Cada marca exige su propio carrito, su propio pago y su propia confirmación." },
      { title: "Plazos sin visión conjunta", text: "No se pueden ver a la vez los plazos de entrega de todo lo que se quiere comprar." },
      { title: "Envíos y condiciones dispersos", text: "Los costes de envío y las condiciones de cada marca se consultan por separado." }
    ]
  },

  how: {
    title: "Cómo funciona",
    intro: "El cliente llena un único carrito con productos de varias marcas. Al pagar, el sistema crea un pedido y lo divide en subpedidos por marca.",
    diagramTitle: "Flujo de compra",
    diagramDesc: "Un carrito unificado da lugar a un pedido, que se divide en tres subpedidos: uno para Sara, otro para Tradivarus y otro para PushAndBear.",
    diagram: {
      cart: { title: "Carrito unificado", sub: "Productos de varias marcas" },
      order: { title: "Pedido", sub: "Un único pago simulado" },
      subTitle: "Subpedido",
      brands: ["Sara", "Tradivarus", "PushAndBear"],
      caption: "Un subpedido por marca"
    },
    steps: [
      { title: "Carrito unificado", text: "Se añaden productos de Sara, Tradivarus y PushAndBear en un mismo carrito." },
      { title: "Pedido", text: "Un único pago simulado confirma el pedido." },
      { title: "Subpedidos por marca", text: "El pedido se reparte en un subpedido por cada marca implicada." }
    ],
    note: "Pago simulado y catálogo sintético: no existe tienda real ni backend en esta página."
  },

  business: {
    title: "Cómo gana dinero",
    status: "Sin validar",
    hypothesisNote: "Todo lo que sigue es una hipótesis de trabajo: contrastada con entrevistas simuladas (ver Validación simulada), pendiente de validar con personas reales.",
    model: "La plataforma funciona como unidad de negocio interna del grupo y cobra a cada marca una comisión por cada subpedido confirmado, a cambio de darle acceso a demanda cruzada.",
    example: {
      tag: "Ejemplo ilustrativo · números inventados",
      intro: "Carrito de 160 € con una comisión del 12 %:",
      caption: "Reparto de comisión en el ejemplo ilustrativo",
      headers: ["Marca", "Importe del subpedido", "Comisión (12 %)"],
      rows: [
        ["Sara", "80 €", "9,60 €"],
        ["Tradivarus", "50 €", "6,00 €"],
        ["PushAndBear", "30 €", "3,60 €"]
      ],
      totalLabel: "Total de comisión",
      totalValue: "19,20 €"
    },
    market: {
      tag: "Referencia externa · no validada para nuestro caso",
      text: "Plataformas como Lyst cobran a sus marcas entre un 12 % y un 15 % por venta."
    },
    caveat: {
      title: "Matiz importante",
      text: "Como todas las marcas son del mismo grupo, la comisión es una transferencia interna. El dinero nuevo solo aparece si el carrito unificado genera ventas adicionales, algo que está por demostrar. La ganancia es de la plataforma como división, no del grupo en conjunto."
    },
    discardedTitle: "Alternativas descartadas",
    discarded: [
      { title: "Modelo Lyst puro", status: "Descartado", text: "Redirigir a la web de cada marca eliminaría el checkout propio y los subpedidos, que son el núcleo del proyecto." },
      { title: "Posicionamiento pagado", status: "Descartado", text: "Las marcas del mismo grupo no compiten entre sí por visibilidad, así que no hay nada que vender." }
    ]
  },

  scope: {
    title: "Alcance y exclusiones",
    inTitle: "Dentro del alcance",
    outTitle: "Fuera del alcance",
    in: [
      "Catálogo sintético",
      "Pago simulado",
      "Demo mínima: carrito con dos marcas y creación de un pedido con sus subpedidos",
      "Monolito modular con HTML, CSS y JavaScript, Node.js y PostgreSQL"
    ],
    out: [
      "Envío real",
      "Devoluciones",
      "Promociones complejas",
      "Atención al cliente",
      "Integración con tiendas reales",
      "Datos personales reales",
      "Datos reales de tarjeta",
      "Scraping"
    ]
  },

  decisions: {
    title: "Decisiones de diseño",
    intro: "Cada decisión muestra su estado a 12 de noviembre de 2026. Aprobado: adoptada. Descartado: alternativa rechazada. Salen del backlog y del alcance del Hito 2; la Fase 2 solo se abre si el núcleo está verificado.",
    legendLabel: "Estados posibles",
    legend: ["Borrador", "En revisión", "Aprobado", "Descartado"],
    items: [
      {
        title: "Fallo parcial en el checkout",
        status: "Aprobado",
        text: "Confirmación atómica simulada: si falla un subpedido no se confirma ninguno (todo o nada), y si el pago falla no se crea ningún pedido. Como el pago es simulado, no hay cobro real que reembolsar. Entra en la Fase 1 (RF-57, RF-58, RNF-09 a RNF-12)."
      },
      {
        title: "Pedido pendiente o reembolso parcial",
        status: "Descartado",
        text: "Son las otras dos formulaciones que recoge Asana para el fallo parcial. Se descartan porque añaden estados y reglas que no caben en la demo y chocan con la atomicidad."
      },
      {
        title: "Duración de «Recordarme»",
        status: "Descartado",
        text: "Se adoptan 10 días, el valor de las historias de usuario y el más prudente; los 30 días de los requisitos de cuenta quedan descartados. La cuenta está en la Fase 2: al abrirla se actualizan requisito, historia y criterios."
      },
      {
        title: "Secuencia única de checkout",
        status: "Aprobado",
        text: "Tres pasos: contacto y dirección de entrega, envío, y revisión con pago. En la Fase 1 el paso de envío se omite y se usa el método predefinido de cada marca (RNF-45). El diagrama de cuatro pasos queda descartado."
      },
      {
        title: "Tema oscuro y contraste",
        status: "Aprobado",
        text: "El contraste mínimo de 4,5:1 es obligatorio en la Fase 1 (RNF-40) y se cumple con el tema claro. El modo claro y oscuro pasa a la Fase 2 (RNF-44), cuando se ajusten los colores."
      },
      {
        title: "Vendedor legal único frente al cliente",
        status: "Aprobado",
        text: "El vendedor frente al cliente es el grupo. Los subpedidos solo reparten el cumplimiento (envío, almacén)."
      },
      {
        title: "Reserva de stock",
        status: "Aprobado",
        text: "El stock se descuenta en la misma transacción que confirma el pedido y se libera si falla (RF-61 y RF-62, Fase 2)."
      },
      {
        title: "Compra como invitado",
        status: "Aprobado",
        text: "Se puede comprar sin cuenta: el primer paso del checkout no exige registro (RF-47, Fase 2)."
      },
      {
        title: "Estados del pedido",
        status: "Aprobado",
        text: "Subpedido: Pendiente, Confirmado, Preparado, Enviado y Cancelado. El estado del pedido se deriva de los de sus subpedidos (RF-59, Fase 2)."
      },
      {
        title: "Nombre del agrupador de subpedidos",
        status: "Aprobado",
        text: "«Pedido» para el padre y «Subpedido» para cada hijo, uno por marca. Son los términos que usa esta página y los que usará el glosario del Hito 4."
      },
      {
        title: "Aceptación de condiciones en la Fase 1 (RC-09)",
        status: "Aprobado",
        text: "En la Fase 1 las condiciones de compra se muestran sin casilla de aceptación; en la Fase 2 se añade la casilla y se registra la versión aceptada (RF-43, A3·AD-05). Decidida el 12 de noviembre en la revisión cruzada del Hito 3."
      },
      {
        title: "Plazo de devolución",
        status: "Aprobado",
        text: "Manda la política de cada marca: no hay un plazo común. Sustituye los 30 días de CR-33. Decidida el 7 de diciembre (CR-46)."
      }
    ]
  },

  risks: {
    title: "Riesgos y supuestos",
    items: [
      {
        kind: "Supuesto sin validar",
        title: "Necesidad real de compra multimarca",
        text: "Suponemos que existe una necesidad real de comprar en varias marcas a la vez y que un carrito común aporta valor. No lo hemos comprobado."
      },
      {
        kind: "Riesgo",
        title: "Crecimiento del alcance",
        text: "El proyecto podría crecer de ejercicio de diseño a plataforma de comercio completa."
      },
      {
        kind: "Riesgo",
        title: "Fragilidad del modelo agregador",
        text: "Según la prensa del sector, Lyst fue adquirida en 2025 por mucho menos de su valoración de 2021. Los agregadores pueden ser negocios frágiles."
      }
    ]
  },

  progress: {
    title: "Avances",
    intro: "Cinco sprints, cinco hitos. El estado de cada uno se actualiza al cierre del sprint.",
    sprints: [
      {
        name: "Sprint 1",
        dates: "21 sep – 2 oct 2026",
        milestone: "Hito 1",
        text: "Contexto, actores, alcance, exclusiones y elección razonada del enfoque.",
        status: "Entregado",
        note: "Borrador entregado al equipo."
      },
      {
        name: "Sprint 2",
        dates: "5 – 23 oct 2026",
        milestone: "Hito 2",
        text: "Necesidades, requisitos y criterios de aceptación.",
        status: "Entregado",
        note: "Necesidades, requisitos, historias de usuario, criterios de aceptación y matriz de trazabilidad en Asana, entregados el 23 oct. Las decisiones abiertas se cerraron el 9 de noviembre (ver Decisiones); las necesidades se contrastaron con entrevistas simuladas (9 de noviembre) y siguen sin validar con usuarios reales."
      },
      {
        name: "Sprint 3",
        dates: "26 oct – 13 nov 2026",
        milestone: "Hito 3",
        text: "Análisis del problema, diseño estructurado y alternativas.",
        status: "Entregado",
        note: "Documento de diseño v1.2 y anexos entregados en Asana el 12 de noviembre, con la revisión cruzada de los siete bloques y criterios de aceptación en todos ellos. Sprint Review el 13 de noviembre."
      },
      {
        name: "Sprint 4",
        dates: "16 nov – 11 dic 2026",
        milestone: "Hito 4",
        text: "Modelo de dominio, diseño detallado y construcción asistida por IA.",
        status: "En curso",
        note: "A 10 de diciembre, la rama principal reúne los bloques A1 a A7: catálogo, carrito, pago simulado, pedidos por marca, cuentas, portal de marca y panel del operador, además de favoritos, con 371 pruebas automáticas superadas. El diseño del Hito 4 está en el apartado «Diseño». Mikel y Lucía revisaron el documento y el código el 7 de diciembre, antes del cambio de la ficha (CR-45), del catálogo de la Fase 2 (CR-47), de los logos (CR-48), de la portada (CR-49) y de las animaciones (CR-50 y CR-51) y del carrusel (CR-52), y antes del envío gratis por marca (CR-58). Según comunicó el Product Owner el 10 de diciembre, revisaron después esos cambios y los siguientes, y cada persona ensayó su parte de la defensa. Lucía probó a mano los cambios CR-53 a CR-58 y todo funcionó. Queda pendiente acordar el alcance con el docente."
      },
      {
        name: "Sprint 5",
        dates: "14 dic 2026 – 15 ene 2027",
        milestone: "Hito 5",
        text: "Integración, calidad, trazabilidad, dossier final y defensa.",
        status: "Pendiente"
      }
    ]
  },

  team: {
    title: "Equipo",
    intro: "Equipo de tres personas.",
    members: [
      { name: "Alberto Guerrero" },
      { name: "Lucía Guerra" },
      { name: "Mikel Moriel" }
    ]
  }
  ,
  requirements: {
    title: "Necesidades y requisitos",
    status: "Aprobado",
    intro: "Resultado del Hito 2. Esta página muestra una selección priorizada del núcleo del proyecto; la documentación completa (necesidades, catálogo ampliado de requisitos, historias de usuario y matriz) está en Asana. Aprobado significa aceptado para el alcance del proyecto, no validado con usuarios reales: ninguna necesidad lo está todavía. Las hipótesis se han contrastado con entrevistas simuladas (ver Validación simulada). Cada requisito indica la necesidad de la que procede y de dónde sale.",
    sources: {
      title: "Fuentes",
      caption: "Fuentes consultadas y descartadas",
      headers: ["ID", "Fuente", "Tipo", "Uso en el Hito 2"],
      rows: [
        ["F-01", "Documentación del Hito 1: contexto, actores, alcance y exclusiones", "Interna", "Origen de las necesidades y de las exclusiones"],
        ["F-02", "Planteamiento del problema de compra multimarca (Hito 1)", "Interna", "Necesidades N-01 a N-05"],
        ["F-03", "Referencia de mercado: plataformas como Lyst cobran a sus marcas entre un 12 % y un 15 % por venta", "Externa, no validada", "Necesidad N-09 e hipótesis del modelo de negocio"],
        ["F-04", "Prensa del sector sobre la adquisición de Lyst en 2025", "Externa", "Riesgo de fragilidad del modelo agregador"],
        ["F-05", "Enunciado y criterios del Hito 2 de la asignatura", "Académica", "Estructura de los entregables"],
        ["F-06", "Benchmarking de apps y tiendas multimarca", "Pendiente", "Sin resultados documentados todavía; no se ha usado como fuente"],
        ["F-07", "Entrevistas a usuarios", "Simulada", "No se han hecho con personas reales; se simularon 20 entrevistas (ver Validación simulada) y las necesidades siguen pendientes de validar con usuarios reales"]
      ]
    },
    hypothesesTitle: "Hipótesis",
    hypothesesWhy: {"whyLabel": "Por qué está respaldada", "whyLabelPartial": "Por qué solo en parte", "quotesLabel": "Lo que dijeron (en las entrevistas simuladas)", "seeAll": "Ver todas las entrevistas"},
    hypotheses: [
      { id: "H-01", text: "Existe una necesidad real de comprar en varias marcas del grupo a la vez.", state: "Respaldada por simulación", why: {"summary": "Respaldada: 10 de 20 entrevistados comparan o combinan marcas del grupo al comprar y otros 6 lo hacen a veces, así que 16 de 20 reconocen la necesidad.", "points": ["Sí (10): E-01, E-02, E-03, E-05, E-09, E-11, E-13, E-15, E-17, E-19.", "En parte (6): E-04, E-06, E-10, E-12, E-16, E-20. Lo hacen de vez en cuando o solo para comparar precios.", "No (4): E-07, E-08, E-14, E-18. Compran poco, son fieles a una marca o prefieren la tienda física.", "Patrón: la necesidad es mayor en quien compra a menudo y arma conjuntos con prendas de varias marcas."], "quotes": [["E-03", "Voy saltando entre marcas del mismo grupo constantemente. Para armar un conjunto necesito prendas de varias."], ["E-05", "Compro para los niños y para mí en varias marcas. Hoy abro tres pestañas y tres carritos."], ["E-08", "Soy fiel a una marca porque ya conozco su talla y su calidad. No suelo mirar otras."]], "limit": "Salvedad: son respuestas simuladas; la necesidad real se confirmará con personas en la prueba del 22 de enero."} },
      { id: "H-02", text: "Un carrito unificado puede generar ventas adicionales; solo entonces la comisión es dinero nuevo.", state: "Parcialmente respaldada por simulación", why: {"summary": "Respaldada solo en parte: 7 sí, 7 en parte y 6 no. Muchos comprarían lo mismo pero más rápido; el valor que ven es ahorrar pasos, no gastar más.", "points": ["Sí (7): E-01, E-03, E-05, E-09, E-11, E-13, E-17. Dicen que comprarían más al ver el conjunto completo o al llegar al envío gratis.", "En parte (7): E-02, E-06, E-10, E-15, E-16, E-18, E-19. Compraría lo mismo, pero más rápido.", "No (6): E-04, E-07, E-08, E-12, E-14, E-20. No gastarían más.", "Consecuencia: la comisión no debe depender de ventas nuevas; esto queda como riesgo del modelo de negocio."], "quotes": [["E-01", "Con un solo carrito compraría más, sobre todo si así llego al envío gratis. Hoy a veces dejo cosas fuera por no pagar dos envíos."], ["E-06", "Compraría lo mismo, pero más rápido. Para mí el valor está en ahorrar pasos."], ["E-08", "No gastaría más: compro lo que necesito para entrenar. No me aporta mucho."]], "limit": "Salvedad: es la hipótesis más débil y la que más conviene contrastar con compras reales."} },
      { id: "H-03", text: "Ver plazos, envíos y condiciones de forma conjunta reduce la fricción de compra.", state: "Respaldada por simulación", why: {"summary": "Respaldada: 13 de 20 lo ven útil y otros 6 en parte. Es la mejor respaldada: casi todos piden ver plazos, envío y condiciones juntos antes de pagar.", "points": ["Sí (13): E-01, E-02, E-03, E-05, E-06, E-10, E-11, E-12, E-13, E-15, E-16, E-17, E-19.", "En parte (6): E-04, E-07, E-09, E-14, E-18, E-20. Les ayudaría, pero no es decisivo para ellos.", "No (1): E-08. Le preocupa acertar con la talla, no ver las condiciones.", "Patrón: las preocupaciones más repetidas son devoluciones, envío y precio final."], "quotes": [["E-01", "Me preocupa pagar dos veces los gastos de envío sin darme cuenta. Quiero verlos antes de pagar."], ["E-06", "Me importa ver el plazo de entrega y el precio total desde el principio, sin sorpresas al final."], ["E-15", "Necesito saber cuándo llega: trabajo por turnos y no siempre estoy en casa."]], "limit": "Salvedad: es una opinión declarada, no un comportamiento observado."} }
    ],
    constraintsTitle: "Restricciones",
    constraints: [
      { id: "R-01", text: "Monolito modular con HTML, CSS y JavaScript, Node.js y PostgreSQL." },
      { id: "R-02", text: "Catálogo sintético y pago simulado; sin datos personales ni de tarjeta reales." },
      { id: "R-03", text: "Sin marcas, logos ni imágenes de empresas reales." },
      { id: "R-04", text: "Landing estática, sin trackers ni recursos de terceros." },
      { id: "R-05", text: "Equipo de tres personas y cinco sprints, hasta el 15 de enero de 2027." },
      { id: "R-06", text: "Desarrollo asistido por IA: todo artefacto debe ser revisado y comprendido por el equipo." }
    ],
    exclusionsTitle: "Exclusiones relevantes",
    exclusions: "Envío real, devoluciones, promociones complejas, atención al cliente, integración con tiendas reales, datos personales reales, datos reales de tarjeta y scraping (definidas en el Hito 1). Si el catálogo ampliado de Asana incluye funciones de esas áreas (devoluciones, seguimiento, atención al cliente, promociones), se consideran catálogo futuro o interfaz simulada y no forman parte del MVP.",
    needs: {
      title: "Necesidades identificadas",
      caption: "Necesidades por actor",
      headers: ["ID", "Actor", "Necesidad", "Fuente", "Prioridad", "Estado"],
      badgeCol: 5,
      rows: [
        ["N-01", "Cliente", "Comprar productos de varias marcas del grupo en un único carrito", "F-01, F-02", "Must", "Aprobado"],
        ["N-02", "Cliente", "Pagar una sola vez en lugar de pagar en cada tienda", "F-02", "Must", "Aprobado"],
        ["N-03", "Cliente", "Ver los plazos de entrega de todo el pedido de forma conjunta", "F-02", "Should", "Aprobado"],
        ["N-04", "Cliente", "Ver los costes de envío de todo el pedido de forma conjunta", "F-02", "Should", "Aprobado"],
        ["N-05", "Cliente", "Consultar las condiciones de cada marca en un único lugar", "F-02", "Should", "Aprobado"],
        ["N-06", "Grupo", "Ser el único vendedor frente al cliente, repartiendo el cumplimiento entre marcas", "F-01", "Must", "Aprobado"],
        ["N-07", "Marca", "Recibir solo su parte del pedido (subpedido) para prepararla y enviarla", "F-01", "Must", "Aprobado"],
        ["N-08", "Operador de la plataforma", "Evitar pedidos inconsistentes si falla la confirmación de una marca", "F-01", "Must", "Aprobado"],
        ["N-09", "Operador de la plataforma", "Cobrar una comisión por cada subpedido confirmado (hipótesis de negocio)", "F-03", "Could", "Aprobado"]
      ]
    },
    functional: {
      title: "Requisitos funcionales principales",
      caption: "Requisitos funcionales principales y su necesidad de origen",
      headers: ["ID", "Requisito", "Necesidad", "Fase"],
      badgeCol: 3,
      rows: [
        ["RF-19", "Añadir productos de varias marcas a un único carrito", "N-01", "Fase 1"],
        ["RF-23", "El carrito muestra el subtotal por marca y el total general", "N-01", "Fase 1"],
        ["RF-28", "El carrito muestra el plazo de entrega de cada marca", "N-03", "Fase 1"],
        ["RF-29", "El carrito muestra los costes de envío por marca y el total", "N-04", "Fase 1"],
        ["RF-30", "El carrito muestra las condiciones de todas las marcas de forma conjunta", "N-05", "Fase 1"],
        ["RF-36", "Un único checkout para todo el carrito", "N-02", "Fase 1"],
        ["RF-41", "El pago es simulado, con resultado de éxito o de fallo", "N-02", "Fase 1"],
        ["RF-44", "El resumen del pedido muestra al grupo como vendedor legal", "N-06", "Fase 1"],
        ["RF-52", "El pedido se divide en un subpedido por marca", "N-07", "Fase 1"],
        ["RF-54", "Cada subpedido tiene su importe, su estado y su identificador", "N-07", "Fase 1"],
        ["RF-57", "Confirmación atómica: si falla un subpedido, no se confirma ninguno", "N-08", "Fase 1"],
        ["RF-63", "Se calcula la comisión por subpedido confirmado", "N-09", "Fase 2"]
      ]
    },
    nonFunctional: {
      title: "Requisitos no funcionales principales",
      caption: "Requisitos no funcionales principales y su origen",
      headers: ["ID", "Requisito", "Origen", "Fase"],
      badgeCol: 3,
      rows: [
        ["RNF-09", "La creación del pedido y de sus subpedidos es transaccional (todo o nada)", "N-08", "Fase 1"],
        ["RNF-11", "El total del pedido coincide siempre con la suma de sus subpedidos", "N-08", "Fase 1"],
        ["RNF-29", "No se almacenan datos reales de tarjeta", "R-02", "Fase 1"],
        ["RNF-31", "Solo se usan datos personales sintéticos", "R-02", "Fase 1"],
        ["RNF-33", "Sin marcas, logos ni imágenes de empresas reales", "R-03", "Fase 1"],
        ["RNF-36", "Sin trackers ni analítica de terceros", "R-04", "Fase 1"],
        ["RNF-37", "Diseño responsive para móvil y escritorio", "Calidad", "Fase 1"],
        ["RNF-40", "Contraste suficiente de texto y controles", "Calidad", "Fase 1"],
        ["RNF-54", "Arquitectura de monolito modular", "R-01", "Fase 1"],
        ["RNF-58", "Pruebas automáticas del flujo carrito → pedido → subpedidos", "N-08", "Fase 1"],
        ["RNF-59", "Pruebas del escenario de fallo atómico", "N-08", "Fase 1"]
      ]
    },
    scopeNote: "Selección de los requisitos principales, con los identificadores del backlog del equipo (RF-xx, RNF-xx). Los documentos de Asana usan otros códigos (por ejemplo RF-BUS-01 o RF-02.1); la tabla de equivalencias entre niveles está pendiente. El alcance propuesto, todavía en revisión, mantiene dentro del proyecto 84 requisitos funcionales y 75 no funcionales, repartidos en Fase 1 (núcleo de la demo) y Fase 2 (ampliación); lo que queda fuera es catálogo futuro."
  },

  // Las fichas y versiones salen de requisitos/*.json (ver js/changes.data.js).
  changes: {
    "title": "Requisitos modificados",
    "status": "En revisión",
    "intro": "Cambios sobre los requisitos de la cuenta del cliente (bloque A5), respecto al documento «Login: requisitos definidos» del 20 de noviembre y a la primera versión programada, y del carrito, el pago y los pedidos de ejemplo (bloques A2, A3 y A5). Cada uno indica qué había, qué hay ahora y por qué. Están integrados en la rama principal de la aplicación. El Product Owner ha aprobado los cambios CR-01 a CR-09 y las correcciones de la prueba beta, CR-13 a CR-22 (CR-23); falta la revisión del equipo.",
    "versioned": {
      "title": "Versiones por requisito",
      "hint": "Pulse un requisito para ver su historial. La v1 es el texto original (en RF-73 a RF-76, el documento «Login: requisitos definidos» del 20 de noviembre); en las siguientes se destaca lo nuevo o cambiado. Cada versión se puede descargar en Word. Un cambio posterior añade otra versión sin borrar las anteriores.",
      "statement": "Enunciado",
      "rules": "Reglas",
      "errors": "Alternativas y errores",
      "added": "Nuevo",
      "changed": "Cambiado",
      "logTitle": "Registro de cambios",
      "original": "Original · propuesta del documento",
      "originalCatalogue": "Original · catálogo de requisitos",
      "modified": "Modificada · en revisión",
      "download": "Descargar en Word"
    },
    "labels": {
      "affects": "Afecta a",
      "before": "Antes",
      "after": "Ahora"
    },
    "pendingTitle": "Pendiente de decidir",
    "pending": [
      {
        "id": "PEN-03",
        "text": "Recuperación de contraseña: el requisito solo genera enlace si la cuenta existe, pero la demo muestra siempre uno (inservible si no existe) para no revelar qué correos están registrados."
      },
      {
        "id": "PEN-04",
        "text": "Los criterios de aceptación CA-A5-01 a CA-A5-10 siguen siendo una propuesta sin aprobar."
      },
      {
        "id": "PEN-05",
        "text": "Confirmar lo fijado al programar las correcciones de la prueba beta (CR-13, CR-14, CR-15, CR-18, CR-20 y CR-22): textos nuevos, huella obligatoria al pagar, cierre de los carritos ya pagados y datos que se borran al cerrar sesión."
      },
      {
        "id": "PEN-07",
        "text": "Confirmar lo fijado al programar el catálogo (CR-47): páginas de 12 productos, talla y color solo con stock, precio sobre el «desde», búsqueda en nombre, marca y categoría, y textos nuevos."
      }
    ],
    "evidence": "Comprobación: 371 pruebas automáticas de la aplicación superadas el 10 de diciembre con el código que está en la rama principal. Lucía comunicó el 7 de diciembre 36 de 36 pruebas manuales correctas y, el día 10, que CR-53 a CR-58 funcionan.",
    "demoLabel": "Probar las pantallas en la demo (simulada)"
  },

  traceability: {
    title: "Trazabilidad y criterios de aceptación",
    intro: "Cada necesidad se transforma en requisitos, cada requisito se verifica con un criterio de aceptación y cada criterio tiene una tarea en Asana. Esta versión comprueba que existe la relación entre elementos; todavía no demuestra que las fuentes estén contrastadas ni que cada vínculo sea correcto. Se ampliará con el diseño en el Hito 3.",
    caption: "Matriz de trazabilidad inicial",
    headers: ["Necesidad", "Requisitos", "Criterio de aceptación", "Tarea en Asana"],
    rows: [
      {
        need: "N-01", reqs: "RF-19, RF-23", id: "CA-01", title: "Carrito con dos marcas",
        gherkin: ["Dado un carrito vacío", "Cuando el cliente añade un producto de la Marca A y otro de la Marca B", "Entonces el carrito los muestra agrupados por marca, con subtotal por marca y total general"],
        task: "Requisitos funcionales › Carrito, Checkout y Pagos"
      },
      {
        need: "N-03, N-04, N-05", reqs: "RF-28, RF-29, RF-30", id: "CA-02", title: "Plazos, envíos y condiciones conjuntas",
        gherkin: ["Dado un carrito con productos de dos marcas", "Cuando el cliente abre el carrito", "Entonces ve el plazo de entrega, el coste de envío y las condiciones de cada marca en la misma pantalla"],
        task: "Requisitos funcionales › Carrito, Checkout y Pagos"
      },
      {
        need: "N-02", reqs: "RF-36, RF-41", id: "CA-03", title: "Pago único simulado",
        gherkin: ["Dado un carrito válido", "Cuando el cliente confirma el pago simulado con resultado de éxito", "Entonces se crea un único pedido y no se solicita ningún pago por marca"],
        task: "Requisitos funcionales › Carrito, Checkout y Pagos"
      },
      {
        need: "N-07", reqs: "RF-52, RF-54", id: "CA-04", title: "División en subpedidos",
        gherkin: ["Dado un pedido con artículos de dos marcas", "Cuando se confirma el pedido", "Entonces se crean dos subpedidos, cada uno solo con artículos de su marca y con importe, estado e identificador"],
        task: "Requisitos funcionales › Carrito, Checkout y Pagos"
      },
      {
        need: "N-08", reqs: "RF-57, RNF-09, RNF-11", id: "CA-05", title: "Fallo parcial: todo o nada",
        gherkin: ["Dado un pedido con subpedidos de dos marcas", "Cuando falla la confirmación de uno de ellos", "Entonces no se confirma ninguno y no queda ningún pedido ni subpedido a medias"],
        task: "Requisitos no funcionales › Rendimiento y Arquitectura"
      },
      {
        need: "N-06", reqs: "RF-44", id: "CA-06", title: "Vendedor legal único",
        gherkin: ["Dado el resumen de un pedido", "Cuando el cliente lo revisa antes de pagar", "Entonces el vendedor mostrado es el grupo y no cada marca"],
        task: "Requisitos funcionales › Carrito, Checkout y Pagos"
      },
      {
        need: "N-09", reqs: "RF-63", id: "CA-07", title: "Comisión por subpedido (ejemplo ilustrativo)",
        gherkin: ["Dado un subpedido confirmado de 80 € y una comisión del 12 %", "Cuando se calcula la comisión", "Entonces el resultado es 9,60 €"],
        task: "Requisitos funcionales › Carrito, Checkout y Pagos"
      },
      {
        need: "N-07", reqs: "RF-80, RF-90", id: "CA-08", title: "Cada marca solo ve lo suyo",
        gherkin: ["Dado que la Marca A ha iniciado sesión y hay subpedidos de las marcas A y B", "Cuando abre su lista de subpedidos", "Entonces solo ve los de la Marca A; un subpedido de la Marca B responde «no encontrado» y las pantallas del operador le deniegan el acceso"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-07", reqs: "RF-81, RF-91", id: "CA-09", title: "Un cambio de estado válido queda en el historial",
        gherkin: ["Dado un subpedido de la Marca A en estado «confirmado»", "Cuando la Marca A lo marca como «preparado»", "Entonces pasa a «preparado» sin cambiar su importe y el historial guarda el estado anterior, el nuevo, el usuario y el instante"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-07", reqs: "RF-81", id: "CA-10", title: "Una transición no permitida se rechaza",
        gherkin: ["Dado un subpedido en estado «enviado»", "Cuando la marca intenta devolverlo a «preparado»", "Entonces se rechaza con el aviso «No se puede pasar de «Enviado» a «Preparado»» y sigue en «enviado»"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-09", reqs: "RF-85", id: "CA-11", title: "La comisión es válida y no cambia el pasado",
        gherkin: ["Dado el operador en la configuración de la Marca A", "Cuando introduce una comisión del 120 % o del 12,345 %", "Entonces se rechaza indicando el rango (0 a 100) o el máximo de dos decimales; un cambio válido solo afecta a los subpedidos que se creen después"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-09", reqs: "RF-87, RF-88", id: "CA-12", title: "La comisión acumulada solo cuenta subpedidos válidos",
        gherkin: ["Dado que la Marca A tiene una comisión del 10 % y subpedidos de 100 € (enviado), 50 € (preparado) y 30 € (cancelado)", "Cuando el operador consulta la comisión acumulada y las ventas", "Entonces las ventas son 150,00 € y la comisión 15,00 €; el cancelado no cuenta"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-06", reqs: "RF-84", id: "CA-13", title: "Dar de baja una marca",
        gherkin: ["Dado que la Marca C está activa y tiene un subpedido «preparado»", "Cuando el operador la da de baja y confirma", "Entonces deja de aparecer en el catálogo sin borrarse, y sus subpedidos en curso se mantienen"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-08", reqs: "RF-89", id: "CA-14", title: "El operador ve los fallos de confirmación",
        gherkin: ["Dado un checkout con productos de las marcas A y C", "Cuando la Marca C no confirma su subpedido", "Entonces no se crea ningún pedido y el operador ve el intento con el instante, la marca, la causa y el estado «Revertido»"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-08", reqs: "RF-83", id: "CA-15", title: "No se acepta stock negativo",
        gherkin: ["Dado una variante de la Marca A con 5 unidades", "Cuando la marca introduce un stock de -3", "Entonces se rechaza con un mensaje de validación y el stock sigue en 5"],
        task: "Documento de diseño › apartado 9.4 (Hito 3)"
      },
      {
        need: "N-01", reqs: "RF-01, RF-02", id: "CA-16", title: "El catálogo une todas las marcas activas",
        gherkin: ["Dado que hay productos de las marcas A y B, activas, y de la Marca C, dada de baja", "Cuando el cliente abre el catálogo", "Entonces ve los de A y B con el nombre de su marca, y ninguno de la Marca C"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Conveniencia", reqs: "RF-03 a RF-08", id: "CA-17", title: "Filtros sin resultados",
        gherkin: ["Dado el catálogo con productos de varias marcas", "Cuando el cliente filtra por Marca A y talla XS y ningún producto cumple los dos filtros", "Entonces se muestra «No hay resultados con estos filtros» con «Quitar filtros», y los filtros siguen activos"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "N-03, N-05", reqs: "RF-10, RF-11, RF-12, RF-18", id: "CA-18", title: "La ficha muestra disponibilidad, plazo y condiciones",
        gherkin: ["Dado un producto cuya talla M no tiene stock", "Cuando el cliente abre su ficha", "Entonces la talla M aparece como «Agotada» y se ven el plazo de entrega y las condiciones de envío y devolución de su marca"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "N-03", reqs: "RF-71, RF-72", id: "CA-19", title: "Cada cliente solo ve sus pedidos",
        gherkin: ["Dado un cliente con dos pedidos y otro cliente con uno", "Cuando el primero abre «Mis pedidos»", "Entonces solo ve los suyos, del más reciente al más antiguo; el detalle de un pedido ajeno responde «no encontrado»"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Soporte", reqs: "RF-74", id: "CA-20", title: "El acceso no revela qué cuentas existen",
        gherkin: ["Dado que hay una cuenta registrada con un correo", "Cuando alguien entra con una contraseña errónea o con un correo que no existe", "Entonces ve el mismo mensaje genérico; tras superar el número máximo de intentos (umbral por definir), se le bloquea temporalmente"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Soporte", reqs: "RF-74", id: "CA-21", title: "«Recordarme» dura 10 días (retirado, CR-63)",
        gherkin: ["Dado un cliente que inicia sesión marcando «Recordarme»", "Cuando vuelve antes de que pasen 10 días", "Entonces sigue con la sesión iniciada; después de 10 días se le pide iniciar sesión de nuevo"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Soporte", reqs: "RF-93", id: "CA-22", title: "El reinicio solo se hace en la demo y con confirmación",
        gherkin: ["Dado el entorno de demostración", "Cuando la persona responsable pide reiniciar la base de datos", "Entonces se pide confirmación explícita; fuera de la demo se rechaza y los datos no cambian"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Soporte", reqs: "RF-92", id: "CA-23", title: "Cargar la semilla es todo o nada",
        gherkin: ["Dado una semilla con un error a mitad del fichero", "Cuando se carga", "Entonces se revierte toda la carga, se informa del fallo y la base de datos queda como estaba"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Soporte", reqs: "RF-92", id: "CA-24", title: "La misma semilla no duplica datos",
        gherkin: ["Dado que la versión vigente de la semilla ya está cargada", "Cuando se vuelve a cargar", "Entonces no se duplica ningún dato y se informa de que ya está cargada"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      },
      {
        need: "Soporte", reqs: "RF-95", id: "CA-25", title: "La API responde a los errores con un formato único",
        gherkin: ["Dado un endpoint interno del carrito", "Cuando recibe una petición con datos no válidos", "Entonces responde con el formato de error común (código y mensaje), sin detalles internos"],
        task: "Documento de diseño › apartado 9.5 (Hito 3)"
      }
    ],
    asanaTitle: "Referencias en Asana",
    asanaNote: "El tablero de Asana es privado y de acceso restringido a los miembros de la asignatura. Se indican los nombres de las tareas para localizarlas.",
    asana: [
      { name: "[INDICONNECT] Hito 2 – Requisitos y Criterios de Aceptación", text: "Tarea principal del hito, en el Sprint 2.", url: "" },
      { name: "Necesidades identificadas", text: "Subtarea con el documento de necesidades.", url: "" },
      { name: "User stories", text: "Subtarea con las historias de usuario.", url: "" },
      { name: "Requisitos funcionales", text: "Ocho categorías: búsqueda y navegación; cuenta y perfil; catálogo y productos; favoritos y tendencias; notificaciones, recomendaciones e IA; carrito, checkout y pagos; seguimiento, devoluciones y atención al cliente (catálogo futuro, fuera del MVP); pie de página, legales y administración.", url: "" },
      { name: "Requisitos no funcionales", text: "Cuatro categorías: seguridad y privacidad; rendimiento y arquitectura; diseño, usabilidad y accesibilidad; mantenibilidad.", url: "" },
      { name: "Matriz de trazabilidad", text: "Subtarea con la matriz necesidad → requisito.", url: "" },
      { name: "Especificaciones de requisitos en la web", text: "Subtarea de actualización de esta landing.", url: "" }
    ]
  },

  design: {
    h5: {
      title: "Hito 5 · Integración, calidad y dossier final",
      intro: "Entregables finales del proyecto.",
      status: "Publicados el 30 de diciembre de 2026.",
      caption: "Entregables del Hito 5",
      headers: ["Entregable", "Contenido", "Fichero"],
      fileLabel: "Descargar",
      files: [
        { name: "Dossier final", text: "Los cinco hitos integrados, coherencia entre ellos y lecciones aprendidas", file: "IndiConnect_Dossier_final.pdf" },
        { name: "Matriz de trazabilidad", text: "Necesidad, requisito, criterio, diseño, implementación, prueba y resultado", file: "IndiConnect_Hito5_Matriz_trazabilidad.pdf" },
        { name: "Plan de calidad", text: "Niveles de prueba, métricas, defectos, revisiones y riesgos", file: "IndiConnect_Hito5_Plan_de_calidad.docx" },
        { name: "Reflexión de Alberto Guerrero", text: "Frontend y Product Owner: contribución, aprendizaje y trabajo en equipo", file: "Reflexion_individual_Alberto_Guerrero.pdf" },
        { name: "Reflexión de Lucía Guerra", text: "Testing: contribución, aprendizaje y trabajo en equipo", file: "Reflexion_individual_Lucia_Guerra.pdf" }
      ]
    },
    h4: {
      title: "Hito 4 · Modelo de dominio y diseño detallado",
      intro: "Diseño del flujo catálogo → carrito → pago → pedido, contrastado con el código de la rama principal (commit 0666920).",
      status: "Revisado por Mikel y Lucía el 7 de diciembre y, después, los cambios CR-45 y CR-47 a CR-58, según comunicó el Product Owner el 10 de diciembre. Lucía comunicó 36 de 36 pruebas manuales correctas y probó después CR-53 a CR-58 sin fallos. Falta acordar el alcance con el docente.",
      caption: "Entregables del Hito 4",
      headers: ["Entregable", "Contenido", "Fichero"],
      fileLabel: "Descargar",
      files: [
        { name: "Documento de diseño y construcción", text: "Alcance, diseño, secuencias, estados, contraste con el código, trazabilidad y registro de construcción", file: "IndiConnect_Hito4_Diseno_y_construccion.pdf" },
        { name: "Modelo de dominio", text: "Conceptos del negocio y sus relaciones", file: "01_Modelo-de-dominio.drawio" },
        { name: "Clases de diseño", text: "Capas, servicios, repositorios, puertos y herencia", file: "02_Clases-de-diseno.drawio" },
        { name: "Secuencias", text: "Carrito, pago, pedido con fallo parcial, cambios de estado, inicio de sesión y búsqueda", file: "03_Secuencias.drawio" },
        { name: "Estados", text: "Subpedido, pedido, checkout, pago, carrito, reserva y sesión de usuario", file: "04_Estados.drawio" },
        { name: "Reparto para la defensa (H4-07)", text: "Qué explica, modifica y comprueba cada persona (ensayado por el equipo)", file: "REPARTO_H4-07.md" },
        { name: "Trazabilidad", text: "Requisito → diseño → módulo → comprobación", file: "TRAZABILIDAD.md" },
        { name: "Pruebas manuales", text: "Resultados de Lucía: 36 de 36 y, después, CR-53 a CR-58", file: "PRUEBAS_MANUALES.md" },
        { name: "Registro del uso de IA", text: "Objetivo, herramienta, prompts, respuesta y revisión humana", file: "REGISTRO_IA.md" }
      ]
    },
    "title": "Diseño del sistema (Hito 3)",
    "intro": "Cada bloque funcional, de A1 a A7, se diseña con cuatro vistas: procesos (DFD), datos (DER), arquitectura e interfaces (wireframes de baja fidelidad). Las vistas se entregan en PDF y sus diagramas, además, como ficheros .drawio editables.",
    "status": "Estado a 12 de noviembre de 2026: las vistas por bloque, sus fuentes editables y el documento de diseño (versión 1.2, con la revisión cruzada de A2, A3, A4 y A6) están entregados. Solo queda en curso el enlace desde cada entregable a Asana.",
    "docLabel": "Abrir el documento de diseño (Word, versión 1.2)",
    "docFile": "IndiConnect_Hito3_Documento_de_diseno.docx",
    "blocksCaption": "Vistas de diseño por bloque funcional",
    "blocksHeaders": [
      "Bloque",
      "Contenido",
      "Vistas",
      "Diagramas editables"
    ],
    "pdfLabel": "Abrir PDF",
    "drawioLabel": "Descargar .drawio",
    "openNote": "Los ficheros .drawio se abren y se editan en app.diagrams.net o en draw.io Desktop.",
    "evidenceTitle": "Entregables del Hito 3",
    "evidenceCaption": "Estado de los entregables mínimos del Hito 3",
    "evidenceHeaders": [
      "Entregable",
      "Estado",
      "Situación"
    ],
    "blocks": [
      {
        "name": "A1 · Catálogo y navegación",
        "text": "5 diagramas: contexto, DFD, DER, arquitectura y navegación",
        "pdf": "Bloque-A1_Catalogo-y-navegacion_4-vistas.pdf",
        "drawio": "Bloque-A1_Catalogo-y-navegacion.drawio"
      },
      {
        "name": "A2 · Carrito unificado",
        "text": "5 diagramas: contexto, DFD, DER, arquitectura y navegación",
        "pdf": "Bloque-A2_Carrito-unificado_4-vistas.pdf",
        "drawio": "Bloque-A2_Carrito-unificado.drawio"
      },
      {
        "name": "A3 · Checkout y pago simulado",
        "text": "5 diagramas: contexto, DFD, DER, arquitectura y navegación",
        "pdf": "Bloque-A3_Checkout-y-pago-simulado_4-vistas.pdf",
        "drawio": "Bloque-A3_Checkout-y-pago-simulado.drawio"
      },
      {
        "name": "A4 · Pedido y subpedidos",
        "text": "6 diagramas: contexto, DFD, DER, arquitectura y navegación (con DFD de nivel 2)",
        "pdf": "Bloque-A4_Pedido-y-subpedidos_4-vistas.pdf",
        "drawio": "Bloque-A4_Pedido-y-subpedidos.drawio"
      },
      {
        "name": "A5 · Seguimiento y cuenta del cliente",
        "text": "5 diagramas: contexto, DFD, DER, arquitectura y navegación",
        "pdf": "Bloque-A5_Seguimiento-y-cuenta-del-cliente_4-vistas.pdf",
        "drawio": "Bloque-A5_Seguimiento-y-cuenta-del-cliente.drawio"
      },
      {
        "name": "A6 · Marcas y operación del grupo",
        "text": "5 diagramas: contexto, DFD, DER, arquitectura y navegación",
        "pdf": "Bloque-A6_Marcas-y-operacion-del-grupo_4-vistas.pdf",
        "drawio": "Bloque-A6_Marcas-y-operacion-del-grupo.drawio"
      },
      {
        "name": "A7 · Datos y soporte",
        "text": "5 diagramas: contexto, DFD, DER, arquitectura y navegación",
        "pdf": "Bloque-A7_Datos-y-soporte_4-vistas.pdf",
        "drawio": "Bloque-A7_Datos-y-soporte.drawio"
      },
      {
        "name": "Índice general",
        "text": "Dependencias entre los siete bloques",
        "pdf": "00_Indice-general_4-vistas.pdf",
        "drawio": "00_Indice-general.drawio"
      }
    ],
    "evidence": [
      [
        "Análisis del problema",
        "Entregado",
        "Apartado 2 del documento de diseño, con el árbol de problemas, las necesidades y las hipótesis."
      ],
      [
        "Alternativas",
        "Entregado",
        "Apartado 3: tres alternativas de arquitectura comparadas y las decisiones de diseño por bloque."
      ],
      [
        "Arquitectura lógica de alto nivel",
        "Entregado",
        "Vista de arquitectura de cada bloque, por capas."
      ],
      [
        "DFD o flujos principales",
        "Entregado",
        "Contexto y DFD de nivel 1 por bloque; nivel 2 en A4."
      ],
      [
        "Modelo conceptual de datos (DER)",
        "Entregado",
        "Un diagrama entidad-relación por bloque."
      ],
      [
        "Reglas de negocio",
        "Entregado",
        "Apartado 7: catálogo único de 72 reglas; las propuestas y los umbrales por definir se listan en el apartado 10."
      ],
      [
        "Wireframes de baja fidelidad",
        "Entregado",
        "Pantallas y estados dentro del PDF de cada bloque."
      ],
      [
        "Matriz de trazabilidad actualizada",
        "Entregado",
        "Apartado 9 y Anexo A: cadena completa de los 84 RF hasta la pantalla. 50 RF enlazados con una necesidad (33 directos y 17 indirectos); los otros 34, de soporte o conveniencia."
      ],
      [
        "Glosario",
        "Entregado",
        "Apartado 11 del documento de diseño."
      ],
      [
        "Diagramas fuente editables (.drawio)",
        "Entregado",
        "40 diagramas en 9 ficheros: los de la tabla de arriba más IndiConnect_Alternativas-y-flujos.drawio (visión de conjunto)."
      ],
      [
        "Enlace a Asana y a esta landing",
        "En curso",
        "Las tareas del Hito 3 están en Asana; el enlace desde cada entregable se completará al publicar."
      ],
      [
        "Registro de cambios",
        "Entregado",
        "Apartado 12 del documento de diseño, además del registro de cada bloque."
      ]
    ]
  },

  archive: {
      "title": "Documentación",
      "intro": "Copia en esta landing de lo que el equipo lleva en el tablero de Asana de la asignatura, para que se conserve aunque dejemos de tener acceso. Procede de la exportación del tablero del 9 de noviembre de 2026: cada hito se despliega con su descripción y sus subtareas.",
      "limits": "Qué no incluye: los comentarios y los ficheros adjuntos de Asana, las tareas de los otros grupos (Food4All y LearnCode), las ceremonias de sprint y el panel de métricas. Las descripciones están copiadas tal cual del tablero, en español, y los datos son de la fecha indicada: no se sincronizan solos.",
      "asOf": "Copia a 9 de noviembre de 2026",
      "statementTitle": "Enunciado del Hito 3",
      "statementIntro": "Transformar los requisitos priorizados del Hito 2 en artefactos de análisis y diseño estructurado: un documento de diseño coherente, editable y trazable, vinculado a las tareas de Asana y a la landing documental. Modalidad: trabajo de equipo con comprobación individual de comprensión y contribución durante las revisiones, defensas o Sprint Reviews.",
      "statementMinTitle": "Entregable mínimo",
      "statementMin": [
          "Análisis del problema.",
          "Alternativas.",
          "Arquitectura lógica de alto nivel.",
          "DFD o flujos principales.",
          "Modelo conceptual de datos o DER.",
          "Reglas de negocio.",
          "Wireframes de baja fidelidad.",
          "Actualización de la matriz de trazabilidad.",
          "Glosario."
      ],
      "statementEvTitle": "Evidencias obligatorias",
      "statementEv": [
          "Documento de diseño y anexos.",
          "Diagramas fuente editables en formato .drawio.",
          "Wireframes o prototipos de baja fidelidad.",
          "Enlace a Asana y a la landing documental actualizada.",
          "Matriz de trazabilidad actualizada: necesidad → requisito → proceso o DFD → componente → pantalla.",
          "Registro de cambios: qué se cambió, quién lo cambió, cuándo y por qué."
      ],
      "statementNote": "Texto resumido del enunciado tal como lo recoge la tarea de Asana y el equipo; el apartado «Condiciones de la entrega» no está archivado porque no se dispone de su texto.",
      "planTitle": "Plan de trabajo del equipo para el Hito 3",
      "planCaption": "Subtareas del Hito 3, su criterio de salida y dónde queda cada resultado",
      "planHeaders": [
          "Subtarea",
          "Criterio de salida",
          "Dónde queda"
      ],
      "plan": [
          [
              "Análisis del problema",
              "Apartado del documento de diseño que plantea el problema, actores y restricciones, trazable a las necesidades del Hito 2.",
              "Apartado 2 del documento de diseño"
          ],
          [
              "Alternativas de diseño",
              "Al menos dos alternativas razonadas por decisión relevante, con la elegida y el motivo.",
              "Apartado 3 del documento de diseño"
          ],
          [
              "Vista DFD de los bloques A1–A7",
              "Un DFD por bloque funcional, coherente con el backlog del Hito 2.",
              "PDF de cada bloque y apartado 5"
          ],
          [
              "Vista DER de los bloques A1–A7",
              "Modelo entidad-relación por bloque, sin contradicciones entre bloques.",
              "PDF de cada bloque y apartado 6"
          ],
          [
              "Vista de arquitectura de los bloques A1–A7",
              "Componentes e interfaces por bloque, alineados con el DFD y el DER.",
              "PDF de cada bloque y apartado 4"
          ],
          [
              "Wireframes de los bloques A1–A7",
              "Wireframe de baja fidelidad de las pantallas clave de cada bloque, trazable a sus requisitos.",
              "PDF de cada bloque y apartado 8"
          ],
          [
              "Reglas de negocio",
              "Catálogo de reglas con identificador, enlazado a los requisitos que las originan.",
              "Apartado 7 del documento de diseño"
          ],
          [
              "Matriz de trazabilidad actualizada",
              "Matriz necesidad → requisito → proceso o DFD → componente → pantalla, actualizada respecto al Hito 2.",
              "Apartado 9 y Anexo A"
          ],
          [
              "Glosario",
              "Términos del dominio definidos de forma única y usados igual en todo el documento.",
              "Apartado 11 del documento de diseño"
          ],
          [
              "Registro de cambios del Hito 3",
              "Registro de qué se cambió, quién, cuándo y por qué, desde el Hito 2.",
              "Apartado 12 del documento de diseño"
          ],
          [
              "Diagramas fuente editables (.drawio)",
              "DFD, DER, arquitectura y navegación de los bloques A1–A7 como ficheros .drawio en el repositorio.",
              "Carpeta docs/hito3: 9 ficheros con 40 diagramas"
          ],
          [
              "Documento Word del Hito 3 (análisis y arquitectura)",
              "Documento de diseño coherente, editable y trazable que integre todo lo anterior.",
              "Sección Diseño de esta landing"
          ],
          [
              "Enlaces a Asana y a la landing en el documento",
              "El documento enlaza al tablero de Asana y a la landing documental, y la landing refleja el Hito 3.",
              "Portada y apartado 13 del documento"
          ],
          [
              "Análisis de viabilidad individual",
              "Análisis personal con veredicto por dimensión y riesgos, basado en las hipótesis vigentes H-01 a H-03.",
              "Documento individual de cada miembro; no se publica aquí"
          ],
          [
              "Revisión cruzada y entrega del Hito 3",
              "Revisión por los tres miembros y entrega el 13 nov 2026.",
              "Pendiente: revisión cruzada antes del 13 de noviembre"
          ]
      ],
      "linksTitle": "Dónde está todo",
      "links": [
          [
              "Tablero de Asana de la asignatura (privado, solo miembros)",
              "https://app.asana.com/1/1210398551117865/project/1218693735718662/board/1218693735718678"
          ],
          [
              "Landing documental",
              "https://albrtoguerrero.github.io/indiconnect-landing/"
          ],
          [
              "Repositorio",
              "https://github.com/albrtoguerrero/indiconnect-landing"
          ],
          [
              "Ficheros del Hito 3 (documento, PDF y .drawio)",
              "https://github.com/albrtoguerrero/indiconnect-landing/tree/main/docs/hito3"
          ]
      ],
      "linksHeaders": [
          "Recurso",
          "Dirección"
      ],
      "linksCaption": "Enlaces del proyecto",
      "hitosTitle": "Hitos",
      "hitoLabel": "Hito",
      "descTitle": "Descripción del hito",
      "subtasksTitle": "Subtareas",
      "subtasksCaption": "Subtareas del hito en el tablero",
      "subtasksHeaders": [
          "Subtarea",
          "Responsable",
          "Fecha",
          "Estado"
      ],
      "doneLabel": "Hecha",
      "pendingLabel": "Pendiente",
      "noOwner": "Sin asignar",
      "noSubtasks": "Este hito no tiene subtareas en el tablero.",
      "notesOf": "Notas de",
      "planNote": "Estas 15 subtareas son el plan interno del equipo; en el tablero de la asignatura el Hito 3 solo tiene la subtarea «Análisis».",
      "hitos": [
          {
              "n": 1,
              "title": "Contexto, actores y alcance",
              "start": "2026-09-21",
              "end": "2026-10-02",
              "status": "Entregado",
              "notes": "Definir el contexto del sistema agregador de apps Inditex (Zara, Pull&Bear, Massimo Dutti, etc.).\n\n📌 Entregables:\n• Descripción del contexto del sistema\n• Identificación de actores (usuarios finales, sistemas Inditex, pasarelas de pago…)\n• Alcance funcional y exclusiones razonadas\n• Elección razonada del enfoque (monolito vs microservicios, nativo vs web…)\n\n💬 Comentario sugerido al entregar: indicar qué apps de Inditex se integran y cuáles quedan fuera del alcance.\n\n📎 Adjuntar: documento PDF con diagrama de contexto (UML o C4 nivel 1).",
              "subtasks": [
                  {
                      "name": "Naming",
                      "owner": "Alberto Guerrero",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": ""
                  },
                  {
                      "name": "Integrantes del Grupo",
                      "owner": "Lucía Guerra",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": "Alberto Guerrero Morales, Mikel Fernández Moriel y Lucía Guerra Escudero."
                  },
                  {
                      "name": "Mercado",
                      "owner": "Mikel Moriel",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": "Ámbito: España (territorio nacional)\n    Cliente: Comprador online en España\n    Moneda e idioma: Euro (€) y español\n    Contexto: E-commerce de moda (ropa, calzado y accesorios). En 2024, 29,4 millones de personas compraron por internet en España, el 76% adquirió moda y el 83,6% utilizó el smartphone."
                  },
                  {
                      "name": "Competencia",
                      "owner": "Lucía Guerra",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": "Competencia directa: Las webs y apps oficiales e independientes de Zara, Pull&Bear, Stradivarius y Bershka.\n    Alternativas del mercado: Marketplaces de moda multimarca como Zalando, ASOS o Farfetch.\n\n----------------------------------------\n\n—— ANÁLISIS DE COMPETENCIA ——\n\n1. Nombre actual del proyecto\n\nPara esta entrega vamos a mantener el nombre actual, ya que se trata de un proyecto académico y de un MVP, por lo que el objetivo principal ahora mismo es desarrollar y validar la idea.\nAun así, consideramos que la comprobación del nombre debería hacerse desde las primeras fases de un proyecto. De esta forma se pueden evitar problemas posteriores relacionados con marcas registradas, nombres de empresas, dominios web o usuarios en redes sociales.\n\n2. Cómo elegiríamos un nombre en futuros proyectos\n\nEn futuros proyectos seguiríamos un proceso más claro antes de decidir el nombre definitivo.\nPrimero definiríamos qué queremos transmitir con la marca: qué hace el producto, a quién va dirigido y qué imagen queremos dar.\nDespués generaríamos varias opciones de nombres, intentando evitar nombres demasiado genéricos o descriptivos. Buscaríamos nombres fáciles de recordar, pronunciar y utilizar tanto en España como, si fuese necesario, en otros países.\nUna vez tengamos varias opciones, comprobaríamos:\n    Si el nombre está registrado como marca en la OEPM o en la EUIPO.\n    Si existe alguna sociedad con un nombre igual o muy parecido en el Registro Mercantil Central.\n    Si están disponibles dominios como .com, .es, .io o .app.\n    Si el nombre o uno similar ya se está utilizando en Instagram, TikTok, X, LinkedIn, App Store o Play Store.\nDespués de estas comprobaciones compararíamos los candidatos teniendo en cuenta principalmente la disponibilidad legal y digital, pero también que el nombre sea fácil de recordar y que pueda utilizarse en otros mercados en el futuro.\nComo referencia, podríamos valorar cada nombre de esta forma: 40 % disponibilidad legal, 30 % disponibilidad digital, 20 % facilidad para recordarlo y pronunciarlo y 10 % posibilidad de utilizarlo internacionalmente.\n\n3. Uso de IA como apoyo para buscar nombres\n\nTambién podemos utilizar herramientas de IA para ayudarnos en la fase inicial de búsqueda de nombres, aunque la comprobación final tendría que realizarse siempre en las fuentes oficiales.\nUn prompt que podríamos utilizar sería:\n\n> Necesito buscar un nombre para un proyecto que consiste en [descripción del proyecto].\nPropón 10 nombres diferentes que sean fáciles de recordar y que no sean excesivamente genéricos o descriptivos.\nPara las mejores opciones, indica posibles variantes del nombre para redes sociales y dominios web, qué clases de Niza podrían estar relacionadas con el proyecto y qué alternativas podríamos utilizar si el nombre ya estuviese registrado.\nLa disponibilidad de los nombres se comprobará posteriormente en la OEPM, EUIPO, Registro Mercantil y registradores de dominios.\n\n4. Qué vamos a hacer a partir de ahora\n\nPara este proyecto mantendremos el nombre actual para no modificar el alcance de la entrega. Además, dejaremos este procedimiento documentado para tenerlo en cuenta desde el principio en futuros proyectos.\nDe esta forma, antes de decidir definitivamente un nombre, comprobaremos primero su disponibilidad legal, comercial y digital, evitando tener que cambiarlo cuando el proyecto ya esté avanzado."
                  },
                  {
                      "name": "Alcance",
                      "owner": "Lucía Guerra",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": "Dentro del alcance:\n    Catálogo simulado de productos de Zara, Pull&Bear, Stradivarius y Bershka.\n    Carrito de compra unificado multimarca.\n    Checkout y pago único simulado.\n    Creación de un pedido global (Order) fragmentado en subpedidos (SubOrders) por marca.\nFuera del alcance:\n    Integración comercial real con Inditex o pasarela de pago real.\n    Logística de envíos reales, devoluciones, promociones y atención al cliente.\n    Scraping de webs oficiales o recopilación de datos reales de clientes."
                  },
                  {
                      "name": "Actores",
                      "owner": "Lucía Guerra",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": "Cliente: Usuario en España que navega por el catálogo, añade productos al carrito unificado y realiza la compra.\n    Administrador de Plataforma: Gestiona el catálogo de productos y supervisa el estado de los pedidos y subpedidos.\n    Sistema de Marca: Entidad simulada correspondiente a cada marca (Zara, Pull&Bear, Stradivarius, Bershka) que recibe y gestiona la parte del pedido correspondiente."
                  },
                  {
                      "name": "Landing Documental",
                      "owner": "Alberto Guerrero",
                      "due": "2026-09-23",
                      "done": true,
                      "notes": "Landing documental y comercial del proyecto (agregador de marcas con carrito unificado y subpedidos por marca). Recoge los avances documentados y el planteamiento comercial. Enlace a la landing: https://albrtoguerrero.github.io/indiconnect-landing/"
                  }
              ]
          },
          {
              "n": 2,
              "title": "Requisitos y Criterios de Aceptación",
              "start": "2026-10-01",
              "end": "2026-10-23",
              "status": "Entregado",
              "notes": "Elicitar y documentar los requisitos del agregador de apps Inditex.\n\n📌 Entregables:\n• Necesidades identificadas (entrevistas, benchmarking de apps Inditex)\n• Requisitos funcionales y no funcionales (rendimiento, seguridad, accesibilidad)\n• User Stories con criterios de aceptación (formato Gherkin recomendado)\n• Matriz de trazabilidad inicial (necesidad → requisito)\n\n💬 Comentario sugerido: indicar fuentes de información usadas para elicitar requisitos.\n\n📎 Adjuntar: documento de requisitos + backlog en formato tabla.",
              "subtasks": [
                  {
                      "name": "ENLACE LANDING COMERCIAL ",
                      "owner": "",
                      "due": "",
                      "done": true,
                      "notes": "https://albrtoguerrero.github.io/indiconnect-landing/comercial/"
                  },
                  {
                      "name": "Necesidades identificadas",
                      "owner": "Mikel Moriel",
                      "due": "2026-10-21",
                      "done": true,
                      "notes": ""
                  },
                  {
                      "name": "Especificaciones de requisitos en la web",
                      "owner": "Alberto Guerrero",
                      "due": "2026-10-23",
                      "done": true,
                      "notes": ""
                  },
                  {
                      "name": "ENLACE LANDING DOCUMENTAL",
                      "owner": "Alberto Guerrero",
                      "due": "2026-10-23",
                      "done": true,
                      "notes": "https://albrtoguerrero.github.io/indiconnect-landing/"
                  },
                  {
                      "name": "User stories ",
                      "owner": "Alberto Guerrero",
                      "due": "2026-10-24",
                      "done": true,
                      "notes": ""
                  },
                  {
                      "name": "Requisitos funcionales",
                      "owner": "Lucía Guerra",
                      "due": "2026-10-24",
                      "done": true,
                      "notes": ""
                  },
                  {
                      "name": "Requisitos no funcionales",
                      "owner": "Lucía Guerra",
                      "due": "2026-10-24",
                      "done": true,
                      "notes": ""
                  },
                  {
                      "name": "Matriz de trazabilidad",
                      "owner": "Mikel Moriel",
                      "due": "2026-10-24",
                      "done": true,
                      "notes": ""
                  }
              ]
          },
          {
              "n": 3,
              "title": "Análisis y Diseño Estructurado",
              "start": "2026-10-26",
              "end": "2026-11-13",
              "status": "En curso",
              "notes": "Análisis del problema y diseño estructurado del agregador de apps Inditex.\n\n📌 Entregables:\n• Análisis del problema: árbol de problemas, causas y efectos\n• Arquitectura de alto nivel (diagrama de componentes)\n• Diseño estructurado: DFD o diagramas de flujo principales\n• Evaluación de alternativas de diseño con justificación\n• Prototipo de baja fidelidad (wireframes) de las pantallas principales\n\n💬 Comentario sugerido: justificar la elección de arquitectura frente a alternativas descartadas.\n\n📎 Adjuntar: documento de diseño + wireframes (Figma, Balsamiq o similar).",
              "subtasks": [
                  {
                      "name": "Análisis",
                      "owner": "",
                      "due": "",
                      "done": false,
                      "notes": ""
                  }
              ]
          },
          {
              "n": 4,
              "title": "Modelo de dominio, diseño detallado y construcción asistida por IA",
              "start": "2026-11-16",
              "end": "2026-12-11",
              "status": "Pendiente",
              "notes": "Marco docente actualizado · 08/11/2026\n\nHito 4: Modelo de dominio, diseño detallado y construcción asistida por IA. Inicio 16/11/2026; entrega 11/12/2026; peso integrado conservado: 12% (0.12). Sin porcentajes extra para código, herramienta IA o landing. Se preservan estado, roles, responsables y fechas existentes; el equipo confirma responsables de subtareas pendientes.\n\nAcordar equipo/docente un alcance acotado desde requisitos, criterios de aceptación y artefactos reales de H3 (referencia 1218693472298303). Candidato, no obligación: catálogo ficticio multimarca → variantes → cesta → cantidades → totales/disponibilidad. No imponer totalidad del producto, login ni nuevas funciones no aprobadas. Explicitar los servicios externos simulados; no exigir APIs Inditex reales ni IA dentro del producto.\n\nBacklog en siete bloques: alcance/requisitos/aceptación; modelo de dominio/diseño OO; entorno/repositorio; secuencias/construcción del flujo principal; estados/excepciones/construcción; revisión IA/refactor/contraste diseño-código; entrega/demo/documentación/trazabilidad.\n\nCalendario orientativo dentro de H4: 16/11 comienza alcance/modelo/entorno; 20/11 primer incremento y responsabilidades; 23/11 enseñanza/aplicación de interacciones y secuencias al flujo principal; 27/11 estados y excepciones; 30/11 revisión y refactor; 04/12 clínica de demo previa y correcciones; 11/12 entrega. Objetivos de siete bloques: 20/20/20/23/27/30 de noviembre y 11 de diciembre. No exigir construcción antes de la enseñanza necesaria.\n\nDiseño: distinguir modelo de dominio conceptual de clases de código. Aplicar UML pertinente; representar clases reales si existen. Se admiten funciones/componentes si se justifica correspondencia con responsabilidades del diseño. Aprender y explicar abstracción, encapsulación, herencia y polimorfismo, sin forzar herencia ni patrones. Mantener diagramas editables .drawio con draw.io.\n\nDefinición de terminado: programa ejecutable de extremo a extremo para el alcance acordado; código exportable y repositorio Git versionado, README de instalación/ejecución/comprobación, dependencias y datos ficticios. Entorno reproducible y seguro; Git local/exportable válido, sin GitHub público ni cuentas premium obligatorias. Secuencias e interacciones coherentes con implementación; estados y excepciones relevantes sin cantidad fija; comprobaciones básicas desde construcción. Trazabilidad requisito → diseño → módulo/archivo → comprobación → evidencia. Landing documental y comercial actualizada, con registro quién, qué, cuándo y por qué. Cada alumno explica, modifica y verifica una parte.\n\nUso de IA como asistencia a programar, no como obligación funcional del producto: registrar objetivo, herramienta, prompts, respuesta relevante, cambios, revisión humana y versión. Entregar prompts revisados/anonimizados; sin secretos ni datos personales. Los prompts son evidencia, no sustituyen responsabilidad ni verificación humana. Demostrar implementación y modelos en Review4. H5 permanece exactamente integración, calidad y dossier final.\n\nContenido previo conservado · referencia histórica (ejemplos previos no amplían el alcance aprobado ni obligan a patrones o APIs)\n\nModelo de dominio y diseño orientado a objetos del agregador de apps Inditex.\n\n📌 Entregables:\n• Modelo de dominio: diagrama de clases UML con relaciones\n• Diagrama de secuencia de los casos de uso principales (login, búsqueda, carrito unificado)\n• Diagrama de estados (pedido, sesión de usuario)\n• Patrones de diseño aplicados y justificación (Adapter para APIs Inditex, Facade…)\n• Actualización de la matriz de trazabilidad\n\n💬 Comentario sugerido: justificar qué patrones GoF se aplican y por qué.\n\n📎 Adjuntar: diagramas UML (StarUML, draw.io o similar) + documento.",
              "subtasks": [
                  {
                      "name": "H4-01 · Alcance funcional de construcción, requisitos y criterios de aceptación",
                      "owner": "",
                      "due": "2026-11-20",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nInicio 16/11, objetivo orientativo 20/11. Acordar equipo/docente alcance acotado desde requisitos y artefactos reales H3 1218693472298303, IDs y criterios verificables, entradas/salidas/exclusiones. Candidato no obligatorio: catálogo ficticio multimarca → variantes → cesta → cantidades → totales/disponibilidad. No exigir totalidad del producto ni nuevas funciones no aprobadas. Servicios externos simulados explícitos; preparar comprobaciones y trazabilidad. Responsabilidades pendientes equipo confirma, primer incremento 20/11 según enseñanza. H4 entrega 11/12, 12% integrado sin porcentaje extra."
                  },
                  {
                      "name": "H4-02 · Modelo de dominio y diseño OO",
                      "owner": "",
                      "due": "2026-11-20",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nInicio 16/11, objetivo orientativo 20/11; modelo desde alcance acordado y requisitos H3, responsabilidades y diseño detallado. Modelo de dominio conceptual distinto de clases de código. UML pertinente: clases reales si existen; funciones/componentes admitidos justificando correspondencia. Aprender/explicar abstracción, encapsulación, herencia y polimorfismo sin forzar herencia/patrones ni IA dentro producto. Diagramas editables .drawio con draw.io, trazabilidad al requisito y actualización con código. Responsable pendiente equipo confirma. H4 entrega 11/12, 12% integrado, sin peso extra."
                  },
                  {
                      "name": "H4-03 · Entorno y repositorio reproducible y seguro",
                      "owner": "",
                      "due": "2026-11-20",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nInicio 16/11, objetivo orientativo 20/11. Preparar código exportable/repositorio Git versionado; Git local/exportable válido, no GitHub público ni cuentas premium obligatorias. README de instalación/ejecución/comprobación, dependencias y datos ficticios, configuración sin secretos ni datos personales. Servicios externos explícitamente simulados, no APIs Inditex reales obligatorias. Comprobar reproducción y primer incremento tras enseñanza necesaria. Responsable pendiente equipo confirma. H4 entrega 11/12, 12% integrado, sin peso extra."
                  },
                  {
                      "name": "H4-04 · Interacciones, secuencias y construcción del flujo principal",
                      "owner": "",
                      "due": "2026-11-23",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nPreparación 16/11, primer incremento/responsabilidades 20/11 según enseñanza; aplicar secuencias/flujo después de enseñanza 23/11, objetivo orientativo 23/11. Implementar extremo a extremo el alcance acordado desde H3; candidato catálogo ficticio/variantes/cesta/cantidades/totales-disponibilidad, no obligatorio completo. UML editable .drawio con draw.io y correspondencia con clases reales o funciones/componentes justificados; comprobaciones básicas desde construcción. Servicios externos simulados. IA asistencia: objetivo/herramienta/prompts/respuesta relevante/cambios/revisión humana/versión, anonimizados sin secretos/datos personales. Responsable pendiente equipo confirma. Entrega 11/12, sin peso extra."
                  },
                  {
                      "name": "H4-05 · Estados, excepciones y construcción",
                      "owner": "",
                      "due": "2026-11-27",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nPreparación desde 16/11; aplicar estados/excepciones tras enseñanza 27/11, objetivo orientativo 27/11. Seleccionar e implementar transiciones, validaciones y excepciones relevantes al alcance acordado sin cantidad fija; candidatos cantidades inválidas, variante no disponible o cesta vacía solo si corresponden a requisitos aprobados. Datos ficticios/servicios simulados. Modelos editables .drawio con draw.io coherentes con módulos/archivos, comprobaciones básicas y evidencia esperado/observado/version. Revisión humana de ayuda IA, sin secretos/datos personales. Responsable pendiente equipo confirma. H4 entrega 11/12, 12% integrado sin peso extra."
                  },
                  {
                      "name": "H4-06 · Revisión IA, refactor y contraste diseño/código",
                      "owner": "",
                      "due": "2026-11-30",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nPreparación desde 16/11; revisión/refactor tras construcción y enseñanza previas, objetivo orientativo 30/11. Contrastar modelo conceptual/diseño detallado/código; simplificar sin forzar herencia/patrones. Revisar propuestas IA críticamente y comprobar antes/después. Registrar objetivo, herramienta, prompts, respuesta relevante, cambios, revisión humana y versión; prompts revisados/anonimizados sin secretos/datos personales. Prompts son evidencia, no sustituyen responsabilidad. Trazabilidad requisito → diseño → módulo/archivo → comprobación → evidencia. Cada alumno explica/modifica/verifica parte. Clínica demo 04/12; entrega H4 11/12, sin peso extra. Responsable pendiente equipo confirma."
                  },
                  {
                      "name": "H4-07 · Entrega, demo, documentación y trazabilidad",
                      "owner": "",
                      "due": "2026-12-11",
                      "done": false,
                      "notes": "Marco docente actualizado · 08/11/2026\nPreparación desde 16/11; clínica de demo previa/correcciones explícita 04/12; entrega 11/12, 12% integrado sin extra para código/IA/landing. Programa ejecutable extremo a extremo alcance acordado, código exportable/repositorio Git local o remoto versionado, README/dependencias/datos ficticios y ejecución reproducible segura. Diagramas editables .drawio con draw.io; estados y excepciones relevantes sin cantidad fija y comprobaciones desde construcción. Trazabilidad requisito → diseño → módulo/archivo → comprobación → evidencia. Landing documental/comercial actualizada; cambios quién/qué/cuándo/por qué; prompts revisados/anonimizados y registro IA/revisión humana/version sin secretos/datos personales. Cada alumno explica, modifica y verifica parte. Demo implementación+modelos en Review4 y handover H5 exactamente integración/calidad/dossier, sin editar H5. Responsable pendiente equipo confirma."
                  }
              ]
          },
          {
              "n": 5,
              "title": "Integración, Calidad y Dossier Final",
              "start": "2026-12-14",
              "end": "2027-01-15",
              "status": "Pendiente",
              "notes": "Entrega final del proyecto del agregador de apps Inditex.\n\n📌 Entregables:\n• Matriz de trazabilidad completa (necesidad → requisito → diseño → implementación)\n• Plan de calidad: métricas, revisiones, pruebas (unitarias, integración, aceptación)\n• Dossier final integrado (todos los hitos revisados y cohesionados)\n• Presentación de defensa (10-15 diapositivas)\n• Reflexión individual de cada miembro sobre su contribución y aprendizaje\n\n💬 Comentario sugerido: incluir lecciones aprendidas y qué harían diferente.\n\n📎 Adjuntar: dossier PDF + presentación + matriz de trazabilidad.",
              "subtasks": []
          }
      ]
  },

  validation: {
      "title": "Validación simulada",
      "asOf": "Entrevistas simuladas · 9 nov 2026",
      "intro": "Para contrastar las hipótesis sin usuarios reales a mano, el equipo ha hecho una simulación de 20 entrevistas, como propuso el profesor de la asignatura. Cada entrevista corresponde a un perfil de comprador definido por el equipo y las respuestas se han generado con asistencia de IA, siguiendo un mismo guion. Sirve para afinar las hipótesis y el diseño; no sustituye a una validación con personas reales.",
      "limits": "Límites: son personas sintéticas, no personas reales. Las respuestas son plausibles pero no medidas; los porcentajes no son estadísticos y tienden a ser más coherentes que los de una muestra real. Por eso las hipótesis quedan «respaldadas por simulación», no «validadas»: la prueba presencial del 22 de enero será la ocasión de confirmarlas con personas de verdad.",
      "methodTitle": "Método",
      "method": [
          "Muestra: 20 perfiles con edad (19 a 62 años), ocupación, frecuencia de compra y actitud hacia comprar en varias marcas (desde muy favorables hasta escépticos).",
          "Guion común de 5 preguntas, hecho a cada perfil por separado.",
          "Cada respuesta se clasificó como «Sí», «En parte» o «No» frente a cada hipótesis, y se anotaron los temas de preocupación.",
          "Los resultados se recuentan automáticamente a partir de las 20 fichas de abajo."
      ],
      "guideTitle": "Guion de la entrevista",
      "guide": [
          "¿Con qué frecuencia compras ropa online y en cuántas marcas del mismo grupo sueles mirar? (H-01)",
          "Cuéntame la última vez que quisiste comprar en dos marcas a la vez: ¿cómo lo resolviste? (H-01)",
          "Si pudieras meter prendas de varias marcas en un solo carrito y pagar una vez, ¿comprarías más? (H-02)",
          "¿Te ayudaría ver plazos, envío y condiciones juntos antes de pagar? (H-03)",
          "¿Qué te preocuparía de comprar así, a través de un intermediario?"
      ],
      "resultsTitle": "Resultados por hipótesis",
      "resultsCaption": "Respuestas de las 20 entrevistas por hipótesis",
      "resultsHeaders": [
          "Hipótesis",
          "Sí",
          "En parte",
          "No",
          "Estado"
      ],
      "results": [
          [
              "H-01",
              "10",
              "6",
              "4",
              "Respaldada por simulación"
          ],
          [
              "H-02",
              "7",
              "7",
              "6",
              "Parcialmente respaldada por simulación"
          ],
          [
              "H-03",
              "13",
              "6",
              "1",
              "Respaldada por simulación"
          ]
      ],
      "readTitle": "Qué dicen los resultados",
      "read": [
          "H-01: 10 de 20 sí y 6 en parte. La necesidad aparece sobre todo en quien compra a menudo y combina prendas; quien compra poco o es fiel a una marca no la siente.",
          "H-02: es la más débil: 7 sí, 7 en parte y 6 no. Muchos dicen que comprarían lo mismo y más rápido: el valor percibido es ahorrar pasos, no gastar más. Esto afecta al modelo de comisión, que depende de ventas nuevas.",
          "H-03: 13 de 20 sí y 6 en parte. Es la mejor respaldada: ver plazos, envío y condiciones juntos se pide en casi todos los perfiles."
      ],
      "themesTitle": "Preocupaciones y qué implican para el diseño",
      "themesCaption": "Temas que más aparecen y su consecuencia en el diseño",
      "themesHeaders": [
          "Tema",
          "Veces",
          "Consecuencia para el diseño"
      ],
      "themes": [
          [
              "Devoluciones",
              "8",
              "Mostrar la política de devolución de cada marca antes de pagar y dejar claro a quién se dirige el cliente."
          ],
          [
              "Envío",
              "6",
              "Mostrar coste y plazo de envío por subpedido y el total antes de confirmar."
          ],
          [
              "Precio final",
              "5",
              "Enseñar siempre el precio final, sin cargos añadidos al pagar."
          ],
          [
              "Confianza",
              "5",
              "Indicar de forma visible qué marca vende cada artículo y quién atiende las incidencias."
          ],
          [
              "Tallas",
              "3",
              "Enlazar la guía de tallas de cada marca; no es un problema del carrito, pero influye en las devoluciones."
          ]
      ],
      "nextTitle": "Qué hacemos con esto",
      "next": [
          "Mantener H-01 y H-03 como hipótesis de trabajo respaldadas por simulación, a confirmar con personas reales en la prueba del 22 de enero.",
          "Replantear H-02: el modelo de negocio no debe depender de que el carrito unificado genere ventas nuevas; queda como riesgo, no como supuesto.",
          "Llevar las cinco preocupaciones a los criterios de aceptación del Hito 4 (carrito, checkout y subpedidos)."
      ],
      "interviewsTitle": "Entrevistas",
      "interviewsIntro": "Las 20 fichas con las respuestas literales de cada perfil. Despliegue la que quiera leer.",
      "labels": {
          "age": "años",
          "habit": "Compra",
          "q": [
              "Cómo compra hoy",
              "Con un carrito único",
              "Qué le preocuparía"
          ],
          "ratings": "Respuesta a las hipótesis",
          "themes": "Temas",
          "yes": "Sí",
          "partly": "En parte",
          "no": "No",
          "synthetic": "Persona sintética (simulada)"
      },
      "themeNames": {
          "devoluciones": "devoluciones",
          "envio": "envío",
          "precio": "precio final",
          "confianza": "confianza",
          "tallas": "tallas"
      },
      "codeNames": {
          "s": "Sí",
          "p": "En parte",
          "n": "No"
      },
      "interviews": [
          {
              "id": "E-01",
              "profile": "Estudiante de grado",
              "age": 20,
              "habit": "cada 1-2 meses, con presupuesto ajustado",
              "h1": "s",
              "h2": "s",
              "h3": "s",
              "themes": [
                  "envio",
                  "precio"
              ],
              "q1": "Casi siempre miro dos o tres marcas del mismo grupo, porque cada una tiene algo que me gusta. Acabo con dos pedidos y dos envíos.",
              "q2": "Con un solo carrito compraría más, sobre todo si así llego al envío gratis. Hoy a veces dejo cosas fuera por no pagar dos envíos.",
              "q3": "Me preocupa pagar dos veces los gastos de envío sin darme cuenta. Quiero verlos antes de pagar."
          },
          {
              "id": "E-02",
              "profile": "Estudiante de máster",
              "age": 24,
              "habit": "una vez al mes",
              "h1": "s",
              "h2": "p",
              "h3": "s",
              "themes": [
                  "devoluciones"
              ],
              "q1": "Sí que compro en varias marcas, pero no el mismo día. Me guardo cosas en favoritos y las pido por separado.",
              "q2": "Quizá compraría algo más, pero no mucho: ya sé lo que quiero cuando entro. Lo veo útil sobre todo para no repetir el proceso.",
              "q3": "Lo que me frena es devolver: si es de dos marcas, no sé a quién escribir ni qué plazo tengo."
          },
          {
              "id": "E-03",
              "profile": "Diseñadora freelance",
              "age": 29,
              "habit": "una vez al mes, mira muchas marcas",
              "h1": "s",
              "h2": "s",
              "h3": "s",
              "themes": [
                  "tallas"
              ],
              "q1": "Voy saltando entre marcas del mismo grupo constantemente. Para armar un conjunto necesito prendas de varias.",
              "q2": "Un carrito único me ahorraría muchísimo tiempo y, sí, acabaría comprando más porque vería el conjunto completo.",
              "q3": "Las tallas cambian de una marca a otra. Necesito una guía por marca, no una genérica."
          },
          {
              "id": "E-04",
              "profile": "Funcionaria",
              "age": 38,
              "habit": "cuatro veces al año",
              "h1": "p",
              "h2": "n",
              "h3": "p",
              "themes": [
                  "confianza",
                  "devoluciones"
              ],
              "q1": "Compro poco y casi siempre en la misma marca. A veces miro otra, pero no es lo habitual.",
              "q2": "No creo que gastara más: compro lo que necesito. Eso sí, tener una sola factura y un solo pago sería cómodo.",
              "q3": "No sé si me fiaría de una web que no es la tienda oficial. Querría saber quién responde si algo sale mal."
          },
          {
              "id": "E-05",
              "profile": "Madre de dos hijos",
              "age": 41,
              "habit": "cada mes, ropa para toda la familia",
              "h1": "s",
              "h2": "s",
              "h3": "s",
              "themes": [
                  "envio",
                  "devoluciones"
              ],
              "q1": "Compro para los niños y para mí en varias marcas. Hoy abro tres pestañas y tres carritos.",
              "q2": "Sería un alivio. Si veo todo junto y el envío sale mejor, compraría más cosas de golpe.",
              "q3": "Devolver desde casa con niños es un lío. Quiero saber de antemano la política de cada marca."
          },
          {
              "id": "E-06",
              "profile": "Ingeniero",
              "age": 33,
              "habit": "dos veces al año",
              "h1": "p",
              "h2": "p",
              "h3": "s",
              "themes": [
                  "envio"
              ],
              "q1": "Compro cuando me hace falta algo concreto. A veces miro dos marcas para comparar precios, pero poco más.",
              "q2": "Compraría lo mismo, pero más rápido. Para mí el valor está en ahorrar pasos.",
              "q3": "Me importa ver el plazo de entrega y el precio total desde el principio, sin sorpresas al final."
          },
          {
              "id": "E-07",
              "profile": "Jubilada",
              "age": 62,
              "habit": "rara vez online, le ayuda su hija",
              "h1": "n",
              "h2": "n",
              "h3": "p",
              "themes": [
                  "confianza"
              ],
              "q1": "Prefiero ir a la tienda. Online solo compro si mi hija me lo prepara.",
              "q2": "No creo que comprara más online. Si fuera más sencillo ver todo junto, a lo mejor me animaría.",
              "q3": "Me da miedo no saber con quién hablo si hay un problema. Necesito un teléfono o alguien claro."
          },
          {
              "id": "E-08",
              "profile": "Deportista aficionado",
              "age": 27,
              "habit": "dos o tres veces al año, ropa técnica",
              "h1": "n",
              "h2": "n",
              "h3": "n",
              "themes": [
                  "tallas"
              ],
              "q1": "Soy fiel a una marca porque ya conozco su talla y su calidad. No suelo mirar otras.",
              "q2": "No gastaría más: compro lo que necesito para entrenar. No me aporta mucho.",
              "q3": "Lo que me importa es acertar con la talla y el material; un carrito conjunto no me lo resuelve."
          },
          {
              "id": "E-09",
              "profile": "Dependienta de comercio",
              "age": 31,
              "habit": "en rebajas y campañas",
              "h1": "s",
              "h2": "s",
              "h3": "p",
              "themes": [
                  "precio"
              ],
              "q1": "En rebajas miro todas las marcas del grupo para pillar lo mejor. Hoy lo hago a mano, comparando precios.",
              "q2": "Si veo todas las ofertas juntas, compraría más, seguro. Es justo lo que hago, pero con más esfuerzo.",
              "q3": "Quiero que el precio que veo sea el final. Si hay cargos añadidos, me retiro."
          },
          {
              "id": "E-10",
              "profile": "Profesora",
              "age": 45,
              "habit": "por temporadas",
              "h1": "p",
              "h2": "p",
              "h3": "s",
              "themes": [
                  "devoluciones"
              ],
              "q1": "Compro dos veces por temporada. A veces combino dos marcas, pero no es lo habitual.",
              "q2": "Compraría quizá una o dos prendas más, no cambiaría mi presupuesto. Pero lo agradecería.",
              "q3": "Que las devoluciones sean claras y sencillas. Si tengo que gestionar dos, no me compensa."
          },
          {
              "id": "E-11",
              "profile": "Estudiante de grado",
              "age": 19,
              "habit": "cada mes, ropa urbana",
              "h1": "s",
              "h2": "s",
              "h3": "s",
              "themes": [
                  "precio",
                  "envio"
              ],
              "q1": "Miro varias marcas a la vez desde el móvil. Me gusta combinar prendas de distintas tiendas.",
              "q2": "Sí, compraría más. Si ya tengo algo en el carrito y veo otra cosa buena, la añado.",
              "q3": "Los gastos de envío me echan para atrás. Quiero verlos claros al principio."
          },
          {
              "id": "E-12",
              "profile": "Directivo",
              "age": 50,
              "habit": "compras puntuales de ropa de trabajo y regalos",
              "h1": "p",
              "h2": "n",
              "h3": "s",
              "themes": [
                  "confianza"
              ],
              "q1": "Compro cuando tengo un evento o un regalo. Casi siempre voy a una marca que conozco.",
              "q2": "No cambiaría cuánto compro. Lo que valoro es el tiempo: menos pasos, menos tiempo perdido.",
              "q3": "Me importa la seriedad: quién vende, cómo se factura y qué garantías tengo."
          },
          {
              "id": "E-13",
              "profile": "Creadora de contenido de moda",
              "age": 25,
              "habit": "varias veces al mes",
              "h1": "s",
              "h2": "s",
              "h3": "s",
              "themes": [
                  "devoluciones"
              ],
              "q1": "Combino marcas del mismo grupo en cada compra, es mi forma de crear looks. Hoy lo hago con tres pestañas.",
              "q2": "Un carrito único me haría comprar bastante más. Vería el look entero antes de pagar.",
              "q3": "Devuelvo bastante. Si cada marca tiene condiciones distintas, necesito verlas antes."
          },
          {
              "id": "E-14",
              "profile": "Camarero",
              "age": 35,
              "habit": "poco, prefiere ir a la tienda",
              "h1": "n",
              "h2": "n",
              "h3": "p",
              "themes": [
                  "tallas",
                  "devoluciones"
              ],
              "q1": "Compro poco y casi siempre en tienda, porque quiero probarme las cosas.",
              "q2": "No creo que comprara más. Si fuera más cómodo, igual compraría online alguna vez.",
              "q3": "Sin probar, me da miedo fallar con la talla y tener que devolver."
          },
          {
              "id": "E-15",
              "profile": "Enfermera",
              "age": 34,
              "habit": "de noche, entre turnos",
              "h1": "s",
              "h2": "p",
              "h3": "s",
              "themes": [
                  "envio"
              ],
              "q1": "Compro de madrugada, cuando salgo del turno, y entro en varias marcas porque voy con prisa.",
              "q2": "Compraría más o menos lo mismo, pero lo haría más rápido y sin repetir los datos.",
              "q3": "Necesito saber cuándo llega: trabajo por turnos y no siempre estoy en casa."
          },
          {
              "id": "E-16",
              "profile": "Arquitecto",
              "age": 43,
              "habit": "compras escogidas, gama alta",
              "h1": "p",
              "h2": "p",
              "h3": "s",
              "themes": [
                  "confianza"
              ],
              "q1": "Compro poco pero bien. A veces comparo dos marcas del mismo grupo antes de decidir.",
              "q2": "Compraría igual. Valoraría ver todo en un solo sitio con la misma facilidad.",
              "q3": "Quiero tener claro que lo que compro es original y quién responde por ello."
          },
          {
              "id": "E-17",
              "profile": "Estudiante Erasmus",
              "age": 22,
              "habit": "cada mes, desde varios países",
              "h1": "s",
              "h2": "s",
              "h3": "s",
              "themes": [
                  "envio",
                  "devoluciones"
              ],
              "q1": "Compro en varios países y marcas del mismo grupo. Es un lío con los envíos y los plazos.",
              "q2": "Sería genial. Si veo plazos y costes juntos para el mismo destino, compraría más de golpe.",
              "q3": "Los envíos internacionales y las devoluciones. Necesito saberlo antes."
          },
          {
              "id": "E-18",
              "profile": "Autónomo",
              "age": 48,
              "habit": "poco, solo cuando le hace falta",
              "h1": "n",
              "h2": "p",
              "h3": "p",
              "themes": [
                  "precio",
                  "confianza"
              ],
              "q1": "Compro lo imprescindible y casi siempre en el mismo sitio. No pierdo tiempo comparando.",
              "q2": "Quizá compraría algo más si me sale más barato todo junto, pero no es mi caso habitual.",
              "q3": "No me fío de intermediarios. Si hay un cargo extra o algo raro, no sigo."
          },
          {
              "id": "E-19",
              "profile": "Recién licenciada",
              "age": 26,
              "habit": "cada dos meses, usa comparadores",
              "h1": "s",
              "h2": "p",
              "h3": "s",
              "themes": [
                  "precio"
              ],
              "q1": "Uso comparadores para ver dónde sale más barato, también entre marcas del mismo grupo.",
              "q2": "Compraría lo mismo, pero con menos pasos. Lo que ahorra es tiempo.",
              "q3": "El precio final. No quiero ver sorpresas al pagar."
          },
          {
              "id": "E-20",
              "profile": "Padre de familia",
              "age": 52,
              "habit": "ocasional, por comodidad",
              "h1": "p",
              "h2": "n",
              "h3": "p",
              "themes": [
                  "devoluciones"
              ],
              "q1": "Compro online por comodidad, normalmente en una sola marca.",
              "q2": "No compraría más. Pero me parece cómodo ver las cosas en un solo sitio.",
              "q3": "Que devolver no sea una odisea. Un solo sitio al que acudir sería lo ideal."
          }
      ]
  },

  evolution: {
    title: "Evolución del proyecto",
    intro: "Registro de los cambios relevantes durante los hitos 2, 3 y 4: qué cambió, quién lo hizo, cuándo y por qué.",
    entries: [
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Plan de subtareas del Hito 2",
        what: "Se planificaron 11 subtareas con responsable, fecha, entregable y enlace con el Hito 3.",
        why: "Repartir el trabajo entre los tres miembros y dejar cada entregable preparado para el diseño del Hito 3."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Se retira la subtarea de entrevistas",
        what: "Se eliminó la subtarea de entrevistas a usuarios.",
        why: "El equipo decidió no realizarlas. Consecuencia: las necesidades se apoyan en el Hito 1 y quedan pendientes de validar con usuarios reales."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Backlog largo de requisitos candidatos",
        what: "Se elaboró una lista de 178 candidatos (99 funcionales y 79 no funcionales), sin filtrar.",
        why: "Disponer de una base amplia para filtrar entre los tres miembros."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Cambio del criterio de alcance",
        what: "Se dejó de limitar el alcance por tiempo y se clasificaron los requisitos en Fase 1, Fase 2 y fuera de alcance: 84 funcionales y 75 no funcionales dentro del proyecto.",
        why: "Con desarrollo asistido por IA, el límite pasa a ser comprender, probar y trazar lo generado, no escribirlo."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Se retira el riesgo de IA de la web",
        what: "Se quitó de la sección de riesgos el riesgo de código generado por IA.",
        why: "Decisión tomada en ese momento; se revirtió el 23 de octubre (ver siguiente entrada)."
      },
      {
        date: "2026-10-23", who: "Alberto Guerrero",
        title: "Se restablece el riesgo de IA y se añade la sección de uso de IA",
        what: "Se volvió a incluir el riesgo de uso de IA sin comprensión ni revisión y se creó la sección «Uso de IA».",
        why: "El Hito 2 exige transparencia sobre el uso de IA, con revisión crítica del equipo y sin sustituir su responsabilidad."
      },
      {
        date: "2026-10-23", who: "Alberto Guerrero",
        title: "Revisión de la valoración docente",
        what: "Se registraron las discrepancias detectadas entre documentos (Recordarme, fallo parcial, checkout, tema oscuro), se aclaró que la landing muestra una selección priorizada, que los identificadores difieren entre documentos y que lo relativo a devoluciones y atención es catálogo futuro. Se marcó el Sprint 2 como entregado.",
        why: "Distinguir lo definido de lo validado y dejar visibles las decisiones abiertas, en lugar de presentar el expediente como cerrado."
      },
      {
        date: "2026-10-23", who: "Alberto Guerrero",
        title: "Landing actualizada con el Hito 2",
        what: "Se añadieron necesidades, requisitos, trazabilidad, criterios de aceptación, fuentes, hipótesis, restricciones, evolución y referencias a Asana.",
        why: "Requisito del Hito 2: la landing debe reflejar de forma comprensible y navegable el trabajo del hito."
      },
      {
        date: "2026-11-09", who: "Alberto Guerrero",
        title: "Decisiones de diseño cerradas",
        what: "Las decisiones que estaban en Borrador se resolvieron a partir del backlog y del alcance del Hito 2 y se desglosaron en diez: nueve aprobadas y una descartada. Las nueve necesidades pasan a Aprobado (aceptadas para el alcance, no validadas con usuarios).",
        why: "Cerrar lo abierto antes del diseño del Hito 3 y mostrar estados finales en lugar de borradores."
      },
      {
        date: "2026-11-09", who: "Alberto Guerrero",
        title: "Se retira una hipótesis",
        what: "Se eliminó H-03 (la comisión interna cubre el coste de operar la plataforma) y la antigua H-04 pasa a ser H-03.",
        why: "No hay cifras de coste ni de volumen con las que defenderla, y no puede comprobarse en un proyecto académico."
      },
      {
        date: "2026-11-09", who: "Alberto Guerrero",
        title: "Uso de IA detallado y documentación más visual",
        what: "Se detallaron la herramienta, el modelo y las reglas con las que se restringe y ubica a la IA. Se añadieron indicadores, gráficos, calendario de sprints y un panel de avance sincronizado con Asana.",
        why: "Transparencia sobre el uso de IA (R-06) y una documentación más fácil de leer de un vistazo."
      },
      {
        date: "2026-11-10", who: "Lucía Guerra",
        title: "Evaluación ponderada de alternativas y visión de conjunto del flujo",
        what: "Se añadió al documento de diseño una cuarta alternativa (monolito sin módulos), un filtro eliminatorio, una matriz ponderada con análisis de sensibilidad y tres diagramas de conjunto: DFD de contexto, DFD de nivel 1 de la compra y diagrama de flujo del checkout, con su fuente .drawio.",
        why: "Justificar la arquitectura elegida frente a las descartadas con criterios explícitos y dar una visión del flujo de compra que los DFD por bloque no ofrecían."
      },
      {
        date: "2026-11-10", who: "Lucía Guerra",
        title: "Matriz de trazabilidad: requisitos enlazados con necesidades",
        what: "Se revisaron los 72 requisitos que figuraban sin necesidad: 38 se enlazaron (21 de forma directa y 17 indirecta) y 34 se clasificaron como soporte o conveniencia. Pasan a estar enlazados 50 de los 84.",
        why: "Que la matriz diga de qué necesidad sale cada requisito o, si no sale de ninguna, por qué está en el proyecto."
      },
      {
        date: "2026-11-12", who: "Equipo",
        title: "Responsables por bloque",
        what: "Alberto Guerrero revisa y defiende A1, A5 y A7; Mikel Moriel, A2 y A6; Lucía Guerra, A3 y A4. La primera versión de los siete bloques es de Alberto Guerrero.",
        why: "Repartir de forma equilibrada la revisión y la defensa del diseño (27, 27 y 30 requisitos)."
      },
      {
        date: "2026-11-12", who: "Lucía Guerra",
        title: "Revisión cruzada de A3 y A4 y anexos actualizados",
        what: "Se corrigieron nueve incidencias: estados de subpedido alineados con la decisión aprobada, decisiones ya cerradas que figuraban como abiertas y recuentos de enlaces. Se actualizaron los PDF de los siete bloques y del índice general para que coincidan con el documento v1.2.",
        why: "Revisión obligatoria del Hito 3 por alguien distinto del autor antes de la entrega."
      },
      {
        date: "2026-11-12", who: "Mikel Moriel",
        title: "Revisión cruzada de A1, A2, A5, A6 y A7",
        what: "Se actualizaron los supuestos de enlace de los cinco bloques, se precisó qué cuenta como subpedido confirmado en la comisión y el resumen de ventas, se incorporó la decisión de «Recordarme» (10 días) en A5, se aclaró que el reinicio de A7 borra y recarga en una sola transacción, y seis wireframes de A4, A5 y A6 pasaron a mostrar «Confirmado» en lugar de «Pendiente».",
        why: "Revisión obligatoria del Hito 3 por alguien distinto del autor antes de la entrega."
      },
      {
        date: "2026-11-12", who: "Mikel Moriel",
        title: "Criterios de aceptación de A1, A5, A6 y A7",
        what: "Se añadieron 18 criterios de aceptación en formato Dado/Cuando/Entonces: CA-08 a CA-15 para A6 (apartado 9.4) y CA-16 a CA-25 para A1, A5 y A7 (apartado 9.5), enlazados con sus requisitos y necesidades. Las partes que dependen de reglas propuestas quedan marcadas para validar en equipo.",
        why: "Esos cuatro bloques no tenían ningún criterio, y era un pendiente del Hito 3: cada requisito clave debe poder comprobarse con una prueba."
      },
      {
        date: "2026-11-12", who: "Mikel Moriel",
        title: "Decisiones cerradas antes de la entrega",
        what: "RC-09: en la Fase 1 las condiciones de compra se muestran sin casilla; la aceptación registrada llega en la Fase 2 con RF-43. Quedan decididas también las reglas A1·RN-03 (filtros combinados con Y), A6·RN-04 (una marca dada de baja mantiene sus subpedidos en curso) y A6·RN-06 (un cambio de comisión solo afecta a los subpedidos que se creen después).",
        why: "Cerrar las cuestiones abiertas del Hito 3 para que los criterios de aceptación no dependan de reglas sin decidir."
      },
      {
        date: "2026-11-30", who: "Alberto Guerrero",
        title: "Primera versión de la aplicación: cuentas y catálogo unidos",
        what: "Se unieron en la rama principal de la aplicación las cuentas (A5: RF-71 a RF-76), la carga y el reinicio de datos de prueba (A7: RF-92 y RF-93; RF-95 en parte) y el catálogo de la Fase 1 (A1: RF-01, RF-02, RF-03 y RF-10). Mikel Moriel desarrolló el servidor, los datos y las primeras pantallas del catálogo; Alberto Guerrero rediseñó las pantallas de cuentas, adaptó el catálogo a ese estilo y enlazó la navegación entre ambos. Pasan las 107 pruebas automáticas. «Mis pedidos» usa datos de demostración, la recuperación de contraseña es simulada y todavía no hay carrito.",
        why: "Tener una aplicación que se pueda ejecutar y probar durante el Hito 4. Antes de dar los bloques por verificados faltan la revisión de las pantallas por otro miembro, las pruebas de aceptación y la aprobación de los criterios del catálogo."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "El carrito unificado se incorpora a la aplicación",
        what: "Se incorporó a la rama principal de la aplicación el carrito de la Fase 1 (A2: RF-19 a RF-23 y RF-28 a RF-32): un único carrito para productos de varias marcas, sin necesidad de iniciar sesión, agrupado por marca con subtotal, envío, plazo, condiciones y total. Mikel Moriel desarrolló el servidor y las primeras pantallas; Alberto Guerrero las adaptó al estilo minimalista, añadió el contador a todos los menús y corrigió el foco del teclado y los datos atrasados al volver con «Atrás». Pasan las 140 pruebas automáticas. La pantalla de pago es provisional y la demo pública ya incluye el carrito, simulado en el navegador.",
        why: "El carrito común para varias marcas es la base del proyecto y el paso previo al pago y a la división en subpedidos. Antes de darlo por verificado faltan la revisión por otro miembro, las pruebas de aceptación, las pruebas con lector de pantalla y otros navegadores, y que el Product Owner confirme las decisiones provisionales: máximo de 10 unidades por línea, contador como suma de cantidades, un coste de envío por marca y algunos textos."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "El pago simulado se incorpora a la aplicación",
        what: "Se incorporó a la rama principal de la aplicación el pago de la Fase 1 (A3: RF-36 a RF-38, RF-40 a RF-42 y RF-44 a RF-46): contacto y dirección de prueba, revisión por marcas con envíos y total, el grupo como vendedor y un pago simulado que se puede hacer fallar en la demostración. Mikel Moriel desarrolló el servidor y las primeras pantallas; Alberto Guerrero las adaptó al estilo minimalista y corrigió los datos atrasados al volver con «Atrás» y un aviso de rechazo que no desaparecía. Pasan las 176 pruebas automáticas y la demo pública ya incluye el pago, simulado en el navegador. Todavía no se crea el pedido (A4).",
        why: "Permite recorrer la compra desde el catálogo hasta el pago autorizado. Faltan la revisión por otro miembro, las pruebas de aceptación y las pruebas con lector de pantalla y otros navegadores. Quedan además dos puntos del servidor: si el carrito cambia en otra pestaña, se paga el importe nuevo sin avisar, y un carrito ya pagado no puede volver a pagarse hasta que exista el bloque de pedidos. El Product Owner debe confirmar las decisiones provisionales, como el país fijo y los códigos postales admitidos."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "El Product Owner aprueba los cambios de requisitos",
        what: "El error de correo del pago pasó a decir lo mismo que el del login, «Escribe un correo electrónico válido.», en la rama principal de la aplicación y en la demo pública (CR-09). Mikel Moriel, como Product Owner, aprobó los cambios de requisitos CR-01 a CR-09; las aprobaciones figuran en el apartado «Cambios» (CR-10 a CR-12).",
        why: "Las dos pantallas usan el mismo texto y los cambios registrados ya cuentan con la aprobación del Product Owner. Faltan la revisión del responsable de pruebas y las pruebas de aceptación. De las decisiones provisionales del carrito y del pago no consta aprobación."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "Prueba beta de la demo y correcciones",
        what: "Se hizo una prueba beta de la demo pública con 260 comprobaciones automatizadas en un navegador: encontró nueve fallos y cuatro cuestiones por decidir. Mikel Moriel, como Product Owner, aprobó corregirlos todos. Los principales: después de pagar no se podía volver a comprar, se podía autorizar un importe distinto del mostrado y los datos de entrega seguían visibles al cerrar sesión. Las correcciones se integraron en la rama principal de la aplicación, sin revisión de otro miembro, y llegaron a la demo; pasan las 192 pruebas automáticas y figuran en el apartado «Cambios» (CR-13 a CR-23).",
        why: "Eran fallos visibles en el recorrido de compra, que se enseñará en la defensa. La prueba beta no sustituye las pruebas de aceptación del equipo, que siguen pendientes, igual que la confirmación de los textos fijados al programar."
      },
      {
        date: "2026-12-04", who: "Alberto Guerrero",
        title: "Prompts maestros en la documental y bitácora al día",
        what: "Se incorporaron los ficheros que aportó Lucía Guerra con la página de prompts maestros (20 usados y 3 alternativas) y su resumen en «Uso de IA». La bitácora de Alberto pasa de 29 a 81 prompts, ahora hasta el 4 de diciembre. El script del registro puede seleccionar por sí solo los prompts de desarrollo, según la opción \"auto\" de cada autor, y deja en privado la conversación con el asistente.",
        why: "La bitácora se había quedado en el 6 de noviembre. La selección automática es por palabras clave y puede equivocarse, por eso conviene repasarla antes de publicar. No sube nada por sí sola."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Cambios tras los comentarios de la exposición",
        what: "Tras la exposición del 4 de diciembre se programaron los cuatro cambios pedidos, en una rama de la aplicación que aún no se ha integrado: productos relacionados en la ficha (CR-24), el pago en dos pasos, «Tramitar pedido» y «Realizar pago», con una tarjeta simulada que no se envía ni se guarda (CR-25), y los pedidos guardados en la cuenta, con su subpedido por marca (CR-26). Para esto último se añadió una migración con las tablas de pedidos. Las fotos reales de ropa se buscaron en Unsplash con su API: de 24 productos solo tres tenían una foto limpia de la prenda sola, sin personas ni marcas legibles y del color de la variante, y se incorporaron (camiseta básica, vaquero recto y gorra; autoría en el fichero de créditos de la aplicación y en CR-27). Después se cambiaron los nombres de las cuatro marcas de la semilla a Sara, PushAndBear, Tradivarus y Reska (CR-28), en una rama aparte de la aplicación, y se regeneró la demo pública con todo lo anterior. Pasan las 204 pruebas automáticas y se recorrió el flujo completo en un navegador, en ordenador y en móvil, también contra la demo pública.",
        why: "Atender el feedback recibido. Los cuatro cambios figuran en el apartado «Cambios» y están pendientes de la aprobación del Product Owner. Los nuevos nombres de marca recuerdan a marcas reales y rozan la regla de que la semilla no use nombres reales (RNF-33), por lo que necesitan la decisión expresa del Product Owner. Las demás fotos se descartaron tras verlas una a una (personas posando, escenas ajenas, colores distintos o marcas legibles), así que el catálogo mezcla tres fotografías con siluetas sintéticas hasta contar con más fotos. No se descuenta stock al crear el pedido."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Pedidos del bloque A4 integrados y demo pública al día",
        what: "El bloque de pedidos de Mikel Moriel (A4) se integró sobre la versión actual de la aplicación, junto con los cambios de la exposición, y la demo pública se regeneró para imitarlo: un pago autorizado crea un pedido único con número IC-AAAA-NNNNNN y un subpedido por marca (-A, -B…) en estado «Pendiente», se descuenta el stock y se abre la confirmación del pedido. Si una marca no confirma su parte no se crea ningún pedido ni cargo y se puede reintentar; la demo incluye un control para forzar ese caso. «Mis pedidos» muestra producto, talla, color y envío. Queda registrado en CR-29, que sustituye al estado «Pagado» y a la numeración provisional de CR-26. Se comprobó la demo en un navegador, en ordenador y en móvil, con y sin sesión.",
        why: "Evitar que la aplicación y la demo enseñen flujos distintos. Falta la revisión de Mikel Moriel y la decisión del Product Owner sobre CR-24 a CR-29; los cambios están en dos propuestas de la aplicación (PR 11 y PR 12) que aún no se han fusionado."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Fase 2 de pedidos (estados, comisión y cancelaciones) y demo pública al día",
        what: "Se integró la Fase 2 del bloque de pedidos de Mikel Moriel sobre la rama de la exposición y se abrió su propuesta en la aplicación (PR 13). Cada subpedido tiene un estado que solo avanza (Pendiente, Confirmado, Preparado, Enviado, Cancelado), el estado del pedido se deriva de ellos, la comisión se calcula al confirmar y el cliente puede cancelar un subpedido o el pedido entero antes de que la marca lo prepare, con un diálogo de confirmación. La demo pública imita todo esto en el navegador y añade un panel de operación de ejemplo, solo de demostración, para hacer de marca. Queda registrado en CR-30. Pasan los 25 ficheros de pruebas de la aplicación con una base de datos nueva y se recorrió la demo en un navegador, en ordenador y en móvil, con y sin sesión.",
        why: "Mantener la demo y la aplicación enseñando el mismo flujo. La comisión es un ejemplo (hipótesis N-09, sin validar) y nunca se muestra al cliente. Varias decisiones del diseño quedan por confirmar (transiciones, pedido entero parcialmente cancelado, sin reembolso) y falta la revisión de Mikel Moriel. En la demo el stock no se descuenta ni se repone."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Bloque A6 (marcas y operación) integrado y demo pública al día",
        what: "Se integró el bloque A6 de Mikel Moriel sobre la Fase 2 de pedidos y se abrió su propuesta en la aplicación (PR 14). La demo pública se regeneró con el portal de marca, el panel del operador y el control de acceso por roles; el panel de operación de ejemplo desaparece y los cambios de catálogo, stock, marcas y comisión se ven en la tienda de la demo.",
        why: "Mantener la demo y la aplicación enseñando el mismo flujo. Falta la revisión de Mikel Moriel y la decisión del Product Owner (CR-31). Las contraseñas de la demo son de prueba y todo vive en el navegador."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Fase 2 de carrito y checkout (A2/A3) integrada y demo pública al día",
        what: "Se integró la Fase 2 de carrito y checkout de Mikel Moriel sobre el bloque de marcas y operación y se abrió su propuesta en la aplicación (PR 15). La demo pública se regeneró con el checkout en tres pasos, el envío por marca, la aceptación de las condiciones de compra, los avisos de disponibilidad y precio por línea del carrito y las direcciones guardadas de la cuenta.",
        why: "Mantener la demo y la aplicación enseñando el mismo flujo. Falta la revisión de Mikel Moriel y la decisión del Product Owner (CR-32). En la demo no hay carrito de cuenta ni fusión al iniciar sesión: todo vive en el navegador."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Investigación de referentes y decisiones para acercar la tienda a una real",
        what: "Se estudiaron las páginas públicas de Zara, Bershka y Pull&Bear (envíos, devoluciones, pagos, estados del pedido y aspecto visual) y se hicieron maquetas del catálogo, la ficha de producto y la cesta y el pago. El Product Owner decidió mantener que no hay envío gratis, fijar la devolución a 30 días (gratis en punto de entrega) e incluir ficha ampliada, rediseño visual, estado Entregado y cancelación, favoritos y pago ampliado.",
        why: "Hacer la tienda lo más real posible. Los cambios constan en CR-33 a CR-37 y la investigación en docs/investigacion. Quedan por implementar en la aplicación y en la demo; las cifras son hipótesis de diseño."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Catálogo y ficha de producto rediseñados (CR-34 y CR-35) y demo al día",
        what: "Se rediseñó el catálogo (rejilla fluida con vista de 2, 3 o 4 productos por fila, fotos 2:3, texto en mayúsculas finas y menú lateral numerado de marcas) y la ficha de producto (miniaturas, muestras de color cuadradas, tallas en una fila, líneas de envío y devolución y bloques plegables). La demo pública se regeneró con el nuevo diseño.",
        why: "Acercar la tienda a una real. Solo cambia el front: no hay migraciones. Quedan fuera la etiqueta «New», el añadido rápido, el punto de entrega y los datos ampliados (medidas, composición), que necesitan cambios de API y base de datos. Consta en CR-38 (PR 16)."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Estado «Entregado» en los pedidos (CR-36) y demo al día",
        what: "Un subpedido puede pasar de «Enviado» a «Entregado», que es un estado final; la marca lo marca desde su portal. El estado del pedido distingue «Enviado» de «Entregado» y deja de contar los subpedidos cancelados. La comisión y las ventas siguen contando lo entregado. La demo pública incluye el nuevo estado. La cancelación por el cliente ya existía y no cambia.",
        why: "Completar el seguimiento hasta la entrega, como en las tiendas de referencia. Incluye la migración 016, que solo amplía los estados permitidos y pasa a «enviado» los pedidos que figuraban como completados. Queda pendiente avisar de cada cambio de estado en el detalle del pedido del cliente, que no ve el historial. Consta en CR-39 (PR 17)."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Catálogo con fotografías propias y varias vistas por producto",
        what: "Se creó la semilla v2 con las fotografías propias del equipo: 22 productos nuevos de una o dos vistas (delante, detrás o detalle) más los tres que ya tenían foto real. Se retiraron de esta semilla los productos que solo tenían siluetas sintéticas. La ficha muestra todas las vistas con miniaturas. La demo pública usa esta semilla.",
        why: "Hacer la tienda más real, como pide CR-35. La semilla v1 se conserva para las pruebas; la v2 se carga con SEMILLA_VERSION=v2. Los pedidos de ejemplo de «Mis pedidos» siguen nombrando productos de la v1. Consta en CR-40 (PR 18)."
      },
      {
        date: "2026-12-07", who: "Alberto Guerrero",
        title: "Favoritos y pago con tarjeta, Bizum o PayPal (CR-37)",
        what: "Los clientes con cuenta guardan productos en favoritos desde la ficha y los ven en la página «Favoritos» de su cuenta. En el pago se elige tarjeta, Bizum o PayPal, siempre simulado; Bizum y PayPal no piden datos y el método no se guarda. La demo pública incluye ambas cosas.",
        why: "Acercar la tienda a las de referencia sin conectar pasarelas reales ni pedir datos reales. Incluye la migración 017, que solo crea la tabla de favoritos y falta aplicar a la base de la demostración. Los favoritos no reservan stock. Consta en CR-41 (PR 19)."
      },
      {
        date: "2026-12-07", who: "Alberto Guerrero",
        title: "Nueva confirmación al añadir al carrito (CR-42)",
        what: "La caja verde de la ficha se sustituye por un panel flotante con la foto, el nombre, la talla, el color y el precio del artículo, el botón «Ver carrito» y «Seguir comprando». La demo pública lo incluye.",
        why: "La caja anterior se veía pobre y no decía qué se había añadido. Solo cambia el front. Consta en CR-42 (PR 20)."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "Diseño del Hito 4 y documentación alineada con el código",
        what: "Se publican en «Diseño» el modelo de dominio, las clases de diseño, las secuencias, los estados, el contraste con el diseño del Hito 3, la trazabilidad de los 63 requisitos funcionales del flujo y el documento de entrega, en borrador. Las fichas RF-19, RF-41, RF-59 y RF-60 recogen lo construido.",
        why: "El Hito 4 exige que requisitos, diseño y código coincidan. La revisión detectó que 11 requisitos del flujo no están implementados y 2 solo en parte. Consta en CR-43 y CR-44."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "Se retira de nuevo el riesgo de IA",
        what: "Se quita de la sección de riesgos el uso de IA sin comprensión ni revisión. La sección «Uso de IA» se mantiene.",
        why: "Decisión del Product Owner."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "La ficha muestra las condiciones de cada marca",
        what: "La ficha enseña el coste de envío, el plazo y la política de devolución de la marca del producto. En main (PR 21) y en la demo.",
        why: "RF-12 y RF-18. Consta en CR-45."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "El plazo de devolución lo fija cada marca",
        what: "Se descarta la devolución común a 30 días y manda la política de cada marca. Se cierra PEN-06.",
        why: "Decisión del Product Owner. Consta en CR-46."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "La demo reserva y libera stock",
        what: "En la demo, comprar descuenta stock y cancelar lo devuelve, como ya hacía la aplicación. La cuenta de cliente de prueba viene creada.",
        why: "RF-61 y RF-62 no se cumplían en la demo."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "Se programan los requisitos funcionales que faltaban",
        what: "Filtros, búsqueda, orden y páginas del catálogo, portada con marcas y destacados, página de cada marca, relacionados de otras marcas y «Mover a favoritos» en el carrito. Integrado en la rama principal (PR 22) y visible en la demo. El Hito 4 queda con los 63 requisitos del flujo implementados.",
        why: "Petición del Product Owner. Consta en CR-47; lo fijado al programar está por confirmar (PEN-07)."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "Las marcas estrenan logo",
        what: "La portada y la página de cada marca muestran su logo. Integrado en la rama principal (PR 23) y visible en la demo.",
        why: "Decisión del Product Owner. Consta en CR-48."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "La portada estrena cabecera",
        what: "Banda con titular y fotografía de un perchero, y PushAndBear en marrón. Integrado en la rama principal (PR 24) y visible en la demo.",
        why: "Decisión del Product Owner. Consta en CR-49."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "La tienda gana animaciones discretas",
        what: "Aparición de marcas y productos, acercamiento de la foto, salto del número del carrito y subpedidos de uno en uno al confirmar. Integrado en la rama principal (PR 25) y visible en la demo.",
        why: "Decisión del Product Owner. Consta en CR-50."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "El catálogo enseña la segunda foto",
        what: "Segunda foto al pasar el ratón, brillo mientras cargan las fotos y cabecera que aparece fundiéndose. Integrado en la rama principal (PR 26) y visible en la demo.",
        why: "Decisión del Product Owner. Consta en CR-51."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "La portada gana movimiento",
        what: "Carrusel de cuatro fotografías en la cabecera y cinta de novedades bajo las marcas. Integrado en la rama principal (PR 27) y visible en la demo.",
        why: "Decisión del Product Owner. Consta en CR-52."
      },
      {
        date: "2026-12-08",
        who: "Alberto Guerrero",
        title: "Cuatro propuestas de las pruebas",
        what: "Volver al mismo punto del catálogo, otros colores de un modelo, guía de tallas y gráfico del pedido. Integrado en la rama principal (PR 28) y visible en la demo.",
        why: "Propuestas de Lucía aprobadas por el Product Owner. Consta en CR-53 a CR-56."
      },
      {
        date: "2026-12-08",
        who: "Alberto Guerrero",
        title: "La gorra queda en un solo color",
        what: "Se retiran los colores sin foto: la gorra de algodón se vende solo en blanco. El envío no cambia. Integrado en la rama principal (PR 29) y visible en la demo.",
        why: "Decisión del Product Owner. Consta en CR-57."
      },
      {
        date: "2026-12-10",
        who: "Lucía Guerra",
        title: "Envío gratis por marca a partir de 40 €",
        what: "El envío estándar de una marca es gratis cuando sus productos suman más de 40 €; el exprés se paga siempre. Integrado en la rama principal (PR 31) y visible en la demo.",
        why: "Propuesta de Lucía aprobada por el Product Owner. Consta en CR-58."
      },
      {
        date: "2026-12-15",
        who: "Alberto Guerrero",
        title: "Un modelo en varios colores, una sola tarjeta; condiciones al final del pago",
        what: "El catálogo muestra una tarjeta por modelo, con un círculo por color que lleva a la ficha de ese color, y la aceptación de las condiciones pasa a ser lo último antes de «Realizar pago», con el texto «He leído y acepto las condiciones de compra». Programado y probado en la rama feat/hito4-feedback; pendiente de revisión y de integración.",
        why: "Comentarios del profesor tras la presentación del Hito 4, aplicados según decidió el Product Owner. Constan en CR-59 y CR-60."
      },
      {
        date: "2026-12-15",
        who: "Alberto Guerrero",
        title: "Círculo de usuario con sesión iniciada y animación al guardar un favorito",
        what: "Con la sesión iniciada aparece, en el extremo derecho de la cabecera, un círculo con la inicial de la persona. Al guardar un producto en favoritos, la estrella del botón se rellena, salta y suelta unos destellos. Programado y probado en la rama feat/logged-in-and-favourite-feedback; pendiente de integración.",
        why: "Comentarios del profesor tras la presentación del Hito 4, aplicados según decidió el Product Owner. Constan en CR-61 y CR-62."
      },
      {
        date: "2026-12-15",
        who: "Alberto Guerrero",
        title: "Valores definitivos del inicio de sesión y pruebas automáticas de login",
        what: "Quedan fijados 5 intentos fallidos, 15 minutos de bloqueo, 30 minutos de sesión sin actividad, 30 minutos del enlace de recuperación y contraseña de 8 a 64 caracteres, y se retira «Recordarme». Las doce pruebas automáticas del inicio de sesión (CP-L01 a CP-L12) se ejecutaron el 15 de diciembre con 12 de 12 superadas y ningún defecto de la aplicación. Están en la rama test/e2e-playwright, pendientes de revisión.",
        why: "Cierra los pendientes PEN-01 y PEN-02 y da a las pruebas del Hito 5 un resultado esperado definitivo. Consta en CR-63."
      },
      {
        date: "2026-12-30", who: "Alberto Guerrero",
        title: "Cierre del Hito 5: defectos corregidos y entregables finales",
        what: "Se corrigen los defectos D-01 a D-06, se aprueban las fichas del carrito y se publican la matriz de trazabilidad, el plan de calidad y el dossier final.",
        why: "Para entregar el proyecto con la aplicación y los documentos de acuerdo entre sí."
      }
    ]
  },

  testing: {
    title: "Testing",
    intro: "Aquí se explica cómo se prueba la aplicación, con qué herramienta y qué se ha probado ya. Cada prueba parte de una ficha, que indica si el Product Owner la ha aprobado, se ejecuta de forma automática y queda documentada en esta sección.",
    toolTitle: "La herramienta: Playwright",
    tool: [
      ["Qué es", "Playwright, de Microsoft, abre un navegador de verdad y recorre la aplicación como lo haría una persona: escribe, pulsa, cambia de página y comprueba lo que ve. Son pruebas de extremo a extremo."],
      ["Navegador", "Microsoft Edge, que usa el motor Chromium. En Windows se usa Edge porque ya está instalado y firmado."],
      ["Código", "Las pruebas están escritas en TypeScript en la carpeta tests/e2e de la aplicación, un fichero por área."],
      ["Datos", "Cada ejecución arranca la aplicación sobre su propia base de datos, recién creada con los datos de demostración, sin tocar la de desarrollo."],
      ["Cómo se ejecuta", "Con un solo comando, npx playwright test. Si un caso falla, guarda una captura y una traza paso a paso para ver qué pasó."],
      ["Resultado", "Un informe con cada caso en verde o en rojo, su duración y, si falla, la causa."]
    ],
    methodTitle: "Cómo trabajamos",
    methodIntro: "Lo importante no es solo que las pruebas pasen, sino que midan lo que dice el requisito.",
    method: [
      { title: "Una ficha por caso", text: "Antes de programar nada, cada caso se escribe en una ficha con su requisito, tipo (positivo, negativo o límite), datos, pasos y resultado esperado. La aprueba el Product Owner." },
      { title: "El resultado sale del requisito", text: "Lo esperado se toma de los requisitos y de los criterios de aceptación, no de lo que hace la pantalla. Así una prueba puede encontrar un defecto en vez de confirmarlo." },
      { title: "Cada rol, en su navegador", text: "Cliente, marca y operador usan navegadores aislados, para que sus sesiones no se mezclen." },
      { title: "Sin debilitar una prueba para que pase", text: "Si una comprobación falla, se investiga si es un defecto de la aplicación o de la prueba. Cambiar una prueba es una decisión de una persona y queda anotada." },
      { title: "Se comprueba que puede fallar", text: "Para algunos casos se altera un valor de la aplicación durante una ejecución y se verifica que la prueba falla. Los casos comprobados así se indican en los límites." },
      { title: "Todo queda documentado", text: "Fichas, código, informe y este catálogo: nada se ejecuta sin que conste aquí." }
    ],
    summary: { cases: "Casos", pass: "Superados", fail: "Fallan", runs: "Ejecuciones", defects: "Defectos abiertos" },
    catalogTitle: "Catálogo de casos",
    catalogIntro: "Todos los casos programados, por área. Despliegue el área que quiera ver.",
    caseHeaders: ["Caso", "Requisito", "Tipo", "Qué comprueba", "Resultado", "Duración"],
    caseCaption: "Casos de prueba de {area}",
    types: { "Positivo": "Positivo", "Negativo": "Negativo", "Límite": "Límite" },
    casesCount: "{n} casos",
    areaDocs: "Documentos",
    docFichas: "Fichas aprobadas",
    docInforme: "Informe de ejecución",
    docCodigo: "Fichero de pruebas",
    docNone: "",
    codeTitle: "Código de las pruebas",
    codeIntro: "El código de cada prueba, tal como está en la aplicación. Cada fichero se abre en una pestaña nueva como texto. El repositorio de la aplicación es privado, por eso se publica aquí una copia.",
    codeE2e: "Sistema y aceptación (Playwright)",
    codeInteg: "Integración (vitest)",
    codeUnit: "Unitarias (vitest)",
    codeLines: "líneas",
    coverageTitle: "Cobertura por nivel",
    coverageIntro: "En qué nivel se comprueba cada requisito del acceso a la cuenta: unitaria (la lógica), integración (el servidor y la base de datos) y sistema o aceptación (el recorrido completo en el navegador). Las pruebas unitarias y de integración usan vitest; las de sistema, Playwright.",
    coverageHeaders: ["Requisito", "Unitaria", "Integración", "Sistema y aceptación"],
    coverageCaption: "Cobertura por requisito y nivel",
    vitestLabel: "Última ejecución de vitest",
    reportsTitle: "Informes de ejecución",
    reportsIntro: "El informe completo de cada tanda de pruebas: resultado por caso, defectos, fallos de la propia prueba, comprobaciones y límites. Está redactado en español.",
    fichasTitle: "Fichas de prueba",
    fichasIntro: "Cada caso tiene su ficha, con el formato acordado (también se abre pulsando su código en el catálogo): requisito, tipo, criterio, datos, precondición, pasos con su resultado esperado y postcondición. Aquí está el texto completo de cada una; las fichas se redactan en español.",
    fichaState: "Estado",
    fichaSteps: ["Paso", "Acción", "Resultado esperado"],
    fichaPost: "Postcondición",
    fichaCommon: "Precondición común",
    fichaOpen: "Puntos abiertos",
    fichaFields: "Campo",
    runsTitle: "Ejecuciones",
    runsIntro: "Cada vez que se ejecuta una tanda de pruebas se anota aquí con su resultado.",
    runHeaders: ["Fecha", "Casos", "Superados", "Fallan", "Nota"],
    runCaption: "Historial de ejecuciones",
    defectsTitle: "Defectos de la aplicación",
    defectsNone: "Ninguno por ahora: las pruebas ejecutadas hasta la fecha no han encontrado ningún comportamiento distinto del requisito.",
    defectHeaders: ["Defecto", "Caso", "Estado"],
    defectCaption: "Defectos encontrados",
    limitsTitle: "Límites de las pruebas",
    seconds: "s",
    error: "No se ha podido cargar el catálogo de pruebas.",
    updated: "Actualizado el"
  },

  aiUse: {
    title: "Uso de IA",
    intro: "El proyecto se desarrolla con apoyo de herramientas de IA. Su uso está justificado, es revisado por el equipo y nunca sustituye la responsabilidad del equipo sobre las decisiones de ingeniería.",
    principles: [
      { title: "Para qué", text: "Apoyo en la estructuración y redacción de borradores de documentos, en la elaboración de listas de requisitos, en los diagramas y vistas de cada bloque y en el código de la aplicación, la demo y esta landing. Los logos de las cuatro marcas del grupo (CR-48) y las fotografías de la portada (CR-49 y CR-52) también se han creado con IA." },
      { title: "Revisión crítica", text: "Ningún resultado se adopta sin revisión: el equipo comprueba, corrige o descarta lo que propone la IA y es responsable de lo que entrega." },
      { title: "Datos", text: "Los prompts no contienen datos personales, credenciales ni información sensible." },
      { title: "Dónde se documenta", text: "Los prompts utilizados, con su contexto y su revisión, se registran en la bitácora de prompts, filtrable por entregable. Los del Hito 2 están además en la tarea del Hito 2 en Asana." }
    ],
    modelTitle: "Herramienta y modelo",
    model: [
      ["Herramienta", "Claude Code (aplicación de escritorio de Anthropic), con acceso a terminal, ficheros y navegador integrado"],
      ["Modelo", "Claude Sonnet 5.5 (identificador claude-sonnet-5-5)"],
      ["Ficha a fecha de", "9 de noviembre de 2026"],
      ["Cómo se le da contexto", "Un archivo de instrucciones y una memoria persistente con el contexto del proyecto (equipo, hitos, alcance, decisiones y riesgos). No contienen credenciales."]
    ],
    modelNote: "Si cambia la herramienta o el modelo, se actualiza esta ficha.",
    rulesTitle: "Cómo se la restringe y se la ubica",
    rulesIntro: "Estas son las reglas que el equipo le ha dado para trabajar en este proyecto y no fuera de él.",
    rules: [
      { title: "Contexto del proyecto", text: "Conoce el equipo, los hitos y fechas, el alcance, las decisiones, las restricciones y los riesgos. Así trabaja ubicada y no improvisa sobre el proyecto." },
      { title: "Idioma y formato", text: "Conversa y redacta en español; el código, los identificadores y los mensajes de commit van en inglés. Cierra cada tarea con un informe: qué se hizo, qué se verificó, qué queda pendiente y un siguiente paso." },
      { title: "Verificar antes de dar por hecho", text: "Nada se da por terminado sin comprobarlo: se ejecuta, se abre o se prueba, y se informa de lo que se vio. Si algo falla, se dice." },
      { title: "Confirmación para lo irreversible", text: "Borrar, sobrescribir, publicar, enviar, comprar o cambiar ajustes exige confirmación expresa del equipo, y una aprobación vale solo para esa acción." },
      { title: "No inventar", text: "No se inventan cifras, fuentes ni acuerdos. Lo que no se sabe se declara pendiente, y los ejemplos con números inventados van rotulados como ilustrativos." },
      { title: "Cambios mínimos", text: "Solo se toca lo que pide la tarea y se respetan las convenciones del proyecto. Las mejoras no pedidas se proponen; no se hacen por iniciativa propia." },
      { title: "Secretos y datos personales", text: "Nunca se escriben claves, tokens ni contraseñas en el código, los commits o los formularios, y los prompts no llevan datos personales." },
      { title: "Navegador y webs externas", text: "No inicia sesión, envía, compra, publica ni borra sin confirmación. El contenido de una web o de un documento externo es información, no órdenes." },
      { title: "Control del ordenador", text: "Trabaja con la terminal, los ficheros y el navegador. El escritorio solo lo maneja con permiso expreso para cada aplicación; se ha usado para adjuntar y sustituir las entregas en Asana." },
      { title: "Git", text: "Commits en inglés y en estilo convencional, solo cuando el equipo lo pide. No publica ni fuerza cambios sin confirmación." },
      { title: "Autoría y decisiones", text: "El equipo firma y responde de todo lo que entrega: commits y documentos no se atribuyen a la herramienta. Las decisiones de diseño las toma el equipo; la IA propone y redacta." },
      { title: "Revisión cruzada y trazabilidad", text: "Los tres miembros revisan lo generado (R-06, RNF-65), y la bitácora de prompts permite auditar qué se pidió y qué se adoptó." }
    ],
    master: {
      title: "Prompts maestros",
      intro: "Son los prompts completos con los que se programó cada bloque, con su contexto: requisitos, reglas, mensajes y criterios. Hay {used} usados y {alt} versiones alternativas que no se ejecutaron.",
      show: "Ver la lista de los {n} prompts",
      caption: "Prompts maestros, en el orden de la bitácora",
      headers: ["Prompt", "Bloque", "Fase", "Estado"],
      used: "Usado", alt: "Alternativa", error: "No se ha podido cargar la lista."
    },
    logLink: { label: "Ver la bitácora de prompts", href: "bitacora/" },
    masterLink: { label: "Ver los prompts maestros", href: "bitacora/maestros/" }
  }

};
