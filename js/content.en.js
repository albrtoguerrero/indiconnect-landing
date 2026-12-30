/*
 * English version of js/content.js. Same structure, same keys.
 * Status values (Borrador, En revisión, Aprobado, Descartado, Pendiente, En curso,
 * Entregado, Sin validar, Fase 1, Fase 2) stay as the Spanish identifiers because the
 * badge colours and the calculated summary depend on them; ui.statusLabels translates
 * them for display only.
 */

window.CONTENT_EN = {
  brand: {
    name: window.CONTENT.brand.name,
    tagline: "University project · Software Engineering"
  },

  lastUpdated: window.CONTENT.lastUpdated,

  legal: "Fictional academic project, not affiliated with Inditex or any other real company or brand.",

  ui: {
    skipLink: "Skip to content",
    demoButton: "View demo",
    navLabel: "Page sections",
    themeToDark: "Dark mode",
    themeToLight: "Light mode",
    themeLabel: "Change colour theme",
    updatedLabel: "Last updated:",
    legalLabel: "Legal notice",
    noscript: "This page needs JavaScript to display its content.",
    locale: "en-GB",
    and: "and",
    ofWord: "of",
    inDraft: "in Draft",
    approved: "approved",
    metaDescription: "Landing page of a fictional academic Software Engineering project: a unified cart with per-brand sub-orders.",
    langToggle: { label: "Español", aria: "Switch the language to Spanish" },
    statusLabels: {
      "Borrador": "Draft",
      "En revisión": "In review",
      "Aprobado": "Approved",
      "Pasa": "Passes",
      "Falla": "Fails",
      "Sin ejecutar": "Not run",
      "Abierto": "Open",
      "Corregido": "Fixed",
      "Descartado": "Discarded",
      "Pendiente": "Pending",
      "En curso": "In progress",
      "Entregado": "Delivered",
      "Sin validar": "Unvalidated",
      "Respaldada por simulación": "Supported by simulation",
      "Parcialmente respaldada por simulación": "Partly supported by simulation",
      "Fase 1": "Phase 1",
      "Fase 2": "Phase 2"
    },
    snapshot: {
      title: "Project status",
      current: "Current milestone",
      delivered: "Milestones delivered",
      decisions: "Design decisions",
      needs: "Documented needs",
      criteria: "Acceptance criteria",
      updated: "Updated"
    },
    heroTimelineTitle: "Project schedule",
    heroTimelineLink: "See the documentation",
    heroDefence: "Group defence: 15 January 2027",
    viewLabels: { contexto: "Context", definicion: "Definition", requisitos: "Requirements", seguimiento: "Tracking" },
    viewsLabel: "Page views",
    searchBtn: "Search",
    promptsLink: "View the prompts for this section",
    searchTitle: "Search the documentation",
    searchPlaceholder: "A word or an ID (RF-36, payment, S-01…)",
    searchClose: "Close",
    searchHint: "Tip: press / at any time to open the search.",
    searchCount: "{n} results",
    searchOne: "1 result",
    searchMore: "Showing the first {n}. Refine your search to see the rest.",
    searchNone: "No results for “{q}”.",
    backToTop: "Back to top",
    reqNavLabel: "Contents of this section",
    filterLabel: "Filter table rows",
    filterPlaceholder: "Type an ID or a word (RF-36, payment, N-02…)",
    filterClear: "Clear filter",
    filterCount: "{n} of {total} rows visible",
    filterNone: "No row matches the filter.",
    tableRegion: "Scrollable table",
    byLabel: "Changed by:",
    whatLabel: "What changed",
    whyLabel: "Why",
    taskLabel: "Asana task"
  },

  nav: [
    { id: "problema", label: "Problem" },
    { id: "como-funciona", label: "Solution" },
    { id: "negocio", label: "Business" },
    { id: "alcance", label: "Scope" },
    { id: "decisiones", label: "Decisions" },
    { id: "riesgos", label: "Risks" },
    { id: "diseno", label: "Design" },
    { id: "requisitos", label: "Requirements" },
    { id: "cambios", label: "Changes" },
    { id: "validacion", label: "Validation" },
    { id: "trazabilidad", label: "Traceability" },
    { id: "avances", label: "Progress" },
    { id: "documentacion", label: "Documentation" },
    { id: "evolucion", label: "Evolution" },
    { id: "testing", label: "Testing" },
    { id: "uso-ia", label: "Use of AI" },
    { id: "equipo", label: "Team" }
  ],

  hero: {
    title: "One cart for all the group's brands",
    value: "A fictional platform that brings together the catalogue of several brands from the same textile group and, at checkout, splits the order into sub-orders: one per brand.",
    cta: { label: "How it works", href: "#como-funciona" },
    cta2: { label: "See the commercial landing", href: "comercial/" }
  },

  problem: {
    title: "The problem",
    intro: "Anyone who shops at several brands of the same group has to enter and pay separately in each online store.",
    points: [
      { title: "One payment per store", text: "Each brand requires its own cart, its own payment and its own confirmation." },
      { title: "No joint view of delivery times", text: "You cannot see the delivery times of everything you want to buy at the same time." },
      { title: "Scattered shipping and conditions", text: "Shipping costs and each brand's conditions have to be checked separately." }
    ]
  },

  how: {
    title: "How it works",
    intro: "The customer fills a single cart with products from several brands. At checkout, the system creates one order and splits it into per-brand sub-orders.",
    diagramTitle: "Purchase flow",
    diagramDesc: "A unified cart leads to one order, which is split into three sub-orders: one for Sara, one for Tradivarus and one for PushAndBear.",
    diagram: {
      cart: { title: "Unified cart", sub: "Products from several brands" },
      order: { title: "Order", sub: "One simulated payment" },
      subTitle: "Sub-order",
      brands: ["Sara", "Tradivarus", "PushAndBear"],
      caption: "One sub-order per brand"
    },
    steps: [
      { title: "Unified cart", text: "Products from Sara, Tradivarus and PushAndBear are added to the same cart." },
      { title: "Order", text: "A single simulated payment confirms the order." },
      { title: "Per-brand sub-orders", text: "The order is split into one sub-order for each brand involved." }
    ],
    note: "Simulated payment and synthetic catalogue: there is no real shop or backend on this page."
  },

  business: {
    title: "How it makes money",
    status: "Sin validar",
    hypothesisNote: "Everything below is a working hypothesis: tested with simulated interviews (see Simulated validation), pending validation with real people.",
    model: "The platform works as an internal business unit of the group and charges each brand a commission on every confirmed sub-order, in exchange for access to cross-brand demand.",
    example: {
      tag: "Illustrative example · invented numbers",
      intro: "A €160 cart with a 12 % commission:",
      caption: "Commission split in the illustrative example",
      headers: ["Brand", "Sub-order amount", "Commission (12 %)"],
      rows: [
        ["Sara", "€80", "€9.60"],
        ["Tradivarus", "€50", "€6.00"],
        ["PushAndBear", "€30", "€3.60"]
      ],
      totalLabel: "Total commission",
      totalValue: "€19.20"
    },
    market: {
      tag: "External reference · not validated for our case",
      text: "Platforms such as Lyst charge their brands between 12 % and 15 % per sale."
    },
    caveat: {
      title: "Important caveat",
      text: "Since all the brands belong to the same group, the commission is an internal transfer. New money only appears if the unified cart generates additional sales, which remains to be shown. The gain belongs to the platform as a division, not to the group as a whole."
    },
    discardedTitle: "Discarded alternatives",
    discarded: [
      { title: "Pure Lyst model", status: "Descartado", text: "Redirecting to each brand's website would remove our own checkout and the sub-orders, which are the core of the project." },
      { title: "Paid placement", status: "Descartado", text: "Brands in the same group do not compete with each other for visibility, so there is nothing to sell." }
    ]
  },

  scope: {
    title: "Scope and exclusions",
    inTitle: "In scope",
    outTitle: "Out of scope",
    in: [
      "Synthetic catalogue",
      "Simulated payment",
      "Minimal demo: a cart with two brands and the creation of an order with its sub-orders",
      "Modular monolith with HTML, CSS and JavaScript, Node.js and PostgreSQL"
    ],
    out: [
      "Real shipping",
      "Returns",
      "Complex promotions",
      "Customer service",
      "Integration with real shops",
      "Real personal data",
      "Real card data",
      "Scraping"
    ]
  },

  decisions: {
    title: "Design decisions",
    intro: "Each decision shows its status as of 12 November 2026. Approved: adopted. Discarded: alternative rejected. They come from the Milestone 2 backlog and scope; Phase 2 only opens once the core is verified.",
    legendLabel: "Possible statuses",
    legend: ["Borrador", "En revisión", "Aprobado", "Descartado"],
    items: [
      {
        title: "Partial failure at checkout",
        status: "Aprobado",
        text: "Simulated atomic confirmation: if one sub-order fails none is confirmed (all or nothing), and if payment fails no order is created. Since payment is simulated there is no real charge to refund. It belongs to Phase 1 (RF-57, RF-58, RNF-09 to RNF-12)."
      },
      {
        title: "Pending order or partial refund",
        status: "Descartado",
        text: "These are the other two formulations in Asana for partial failure. They are discarded because they add statuses and rules that do not fit the demo and clash with atomicity."
      },
      {
        title: "Duration of “Remember me”",
        status: "Descartado",
        text: "10 days is adopted, the user stories’ value and the more cautious one; the 30 days of the account requirements are discarded. The account belongs to Phase 2: when it opens, requirement, story and criteria are updated."
      },
      {
        title: "A single checkout sequence",
        status: "Aprobado",
        text: "Three steps: contact and delivery address, shipping, and review with payment. In Phase 1 the shipping step is skipped and each brand’s default method is used (RNF-45). The four-step diagram is discarded."
      },
      {
        title: "Dark theme and contrast",
        status: "Aprobado",
        text: "The 4.5:1 minimum contrast is mandatory in Phase 1 (RNF-40) and is met with the light theme. Light and dark mode moves to Phase 2 (RNF-44), when the colours are adjusted."
      },
      {
        title: "Single legal seller towards the customer",
        status: "Aprobado",
        text: "The seller towards the customer is the group. Sub-orders only distribute fulfilment (shipping, warehouse)."
      },
      {
        title: "Stock reservation",
        status: "Aprobado",
        text: "Stock is deducted in the same transaction that confirms the order and released if it fails (RF-61 and RF-62, Phase 2)."
      },
      {
        title: "Guest checkout",
        status: "Aprobado",
        text: "Customers can buy without an account: the first checkout step does not require registration (RF-47, Phase 2)."
      },
      {
        title: "Order statuses",
        status: "Aprobado",
        text: "Sub-order: Pending, Confirmed, Prepared, Shipped and Cancelled. The order status is derived from those of its sub-orders (RF-59, Phase 2)."
      },
      {
        title: "Name of the sub-order grouping",
        status: "Aprobado",
        text: "“Order” for the parent and “Sub-order” for each child, one per brand. These are the terms used on this page and the ones the Milestone 4 glossary will use."
      },
      {
        title: "Accepting terms in Phase 1 (RC-09)",
        status: "Aprobado",
        text: "In Phase 1 the purchase terms are shown without an acceptance checkbox; in Phase 2 the checkbox is added and the accepted version is recorded (RF-43, A3·AD-05). Decided on 12 November during the Milestone 3 cross-review."
      },
      {
        title: "Return period",
        status: "Aprobado",
        text: "Each brand's policy applies: there is no common period. It replaces the 30 days of CR-33. Decided on 7 December (CR-46)."
      }
    ]
  },

  risks: {
    title: "Risks and assumptions",
    items: [
      {
        kind: "Unvalidated assumption",
        title: "Real need for multi-brand shopping",
        text: "We assume there is a real need to buy from several brands at once and that a shared cart adds value. We have not checked it."
      },
      {
        kind: "Risk",
        title: "Scope creep",
        text: "The project could grow from a design exercise into a full e-commerce platform."
      },
      {
        kind: "Risk",
        title: "Fragility of the aggregator model",
        text: "According to the trade press, Lyst was acquired in 2025 for far less than its 2021 valuation. Aggregators can be fragile businesses."
      }
    ]
  },

  progress: {
    title: "Progress",
    intro: "Five sprints, five milestones. The status of each one is updated at the end of the sprint.",
    sprints: [
      {
        name: "Sprint 1",
        dates: "21 Sep – 2 Oct 2026",
        milestone: "Milestone 1",
        text: "Context, actors, scope, exclusions and a reasoned choice of approach.",
        status: "Entregado",
        note: "Draft delivered to the team."
      },
      {
        name: "Sprint 2",
        dates: "5 – 23 Oct 2026",
        milestone: "Milestone 2",
        text: "Needs, requirements and acceptance criteria.",
        status: "Entregado",
        note: "Needs, requirements, user stories, acceptance criteria and traceability matrix in Asana, delivered on 23 Oct. Open decisions were closed on 9 November (see Decisions); needs were checked against simulated interviews and remain unvalidated with real users."
      },
      {
        name: "Sprint 3",
        dates: "26 Oct – 13 Nov 2026",
        milestone: "Milestone 3",
        text: "Problem analysis, structured design and alternatives.",
        status: "Entregado",
        note: "Design document v1.2 and annexes delivered in Asana on 12 November, with the cross-review of all seven blocks and acceptance criteria in every one. Sprint Review on 13 November."
      },
      {
        name: "Sprint 4",
        dates: "16 Nov – 11 Dec 2026",
        milestone: "Milestone 4",
        text: "Domain model, detailed design and AI-assisted construction.",
        status: "En curso",
        note: "As of 10 December, the main branch holds blocks A1 to A7: catalogue, cart, simulated payment, per-brand orders, accounts, brand portal and operator panel, plus favourites, with 371 automated tests passing. The Milestone 4 design is in the Design section. Mikel and Lucía reviewed the document and the code on 7 December, before the product page change (CR-45), the Phase 2 catalogue (CR-47), the brand logos (CR-48), the home header (CR-49) and the animations (CR-50 and CR-51) and the carousel (CR-52), and before free shipping per brand (CR-58). Lucía reported 36 of 36 manual tests passing. As reported by the Product Owner on 10 December, they later reviewed those and the following changes, and each person rehearsed their part of the defence. Lucía tested changes CR-53 to CR-58 by hand and everything worked. Still pending: agreeing the scope with the lecturer."
      },
      {
        name: "Sprint 5",
        dates: "14 Dec 2026 – 15 Jan 2027",
        milestone: "Milestone 5",
        text: "Integration, quality, traceability, final dossier and defence.",
        status: "Pendiente"
      }
    ]
  },

  team: {
    title: "Team",
    intro: "A team of three people.",
    members: window.CONTENT.team.members
  },

  requirements: {
    title: "Needs and requirements",
    status: "Aprobado",
    intro: "Result of Milestone 2. This page shows a prioritised selection of the core of the project; the full documentation (needs, extended requirements catalogue, user stories and matrix) is in Asana. Approved means accepted for the project scope, not validated with real users: no need has been yet. The hypotheses were tested with simulated interviews (see Simulated validation). Each requirement states the need it comes from and where that need originates.",
    sources: {
      title: "Sources",
      caption: "Sources consulted and discarded",
      headers: ["ID", "Source", "Type", "Use in Milestone 2"],
      rows: [
        ["F-01", "Milestone 1 documentation: context, actors, scope and exclusions", "Internal", "Origin of the needs and of the exclusions"],
        ["F-02", "Statement of the multi-brand shopping problem (Milestone 1)", "Internal", "Needs N-01 to N-05"],
        ["F-03", "Market reference: platforms such as Lyst charge their brands between 12 % and 15 % per sale", "External, not validated", "Need N-09 and business model hypothesis"],
        ["F-04", "Trade press on the 2025 acquisition of Lyst", "External", "Risk of the aggregator model's fragility"],
        ["F-05", "Statement and criteria of the subject's Milestone 2", "Academic", "Structure of the deliverables"],
        ["F-06", "Benchmarking of multi-brand apps and stores", "Pending", "No documented results yet; not used as a source"],
        ["F-07", "User interviews", "Simulated", "Not done with real people; 20 interviews were simulated (see Simulated validation) and the needs remain to be validated with real users"]
      ]
    },
    hypothesesTitle: "Hypotheses",
    hypothesesWhy: {"whyLabel": "Why it is supported", "whyLabelPartial": "Why only partly", "quotesLabel": "What they said (in the simulated interviews, in Spanish)", "seeAll": "See all the interviews"},
    hypotheses: [
      { id: "H-01", text: "There is a real need to buy from several brands of the group at the same time.", state: "Respaldada por simulación", why: {"summary": "Supported: 10 of 20 interviewees compare or mix brands of the group when buying and another 6 sometimes do, so 16 of 20 recognise the need.", "points": ["Yes (10): E-01, E-02, E-03, E-05, E-09, E-11, E-13, E-15, E-17, E-19.", "Partly (6): E-04, E-06, E-10, E-12, E-16, E-20. They do it now and then or only to compare prices.", "No (4): E-07, E-08, E-14, E-18. They buy little, stay loyal to one brand or prefer the physical shop.", "Pattern: the need is stronger in people who buy often and put outfits together from several brands."], "quotes": [["E-03", "Voy saltando entre marcas del mismo grupo constantemente. Para armar un conjunto necesito prendas de varias."], ["E-05", "Compro para los niños y para mí en varias marcas. Hoy abro tres pestañas y tres carritos."], ["E-08", "Soy fiel a una marca porque ya conozco su talla y su calidad. No suelo mirar otras."]], "limit": "Caveat: the answers are simulated; the real need will be confirmed with people in the 22 January test."} },
      { id: "H-02", text: "A unified cart can generate additional sales; only then is the commission new money.", state: "Parcialmente respaldada por simulación", why: {"summary": "Only partly supported: 7 yes, 7 partly and 6 no. Many would buy the same, only faster; the value they see is saving steps, not spending more.", "points": ["Yes (7): E-01, E-03, E-05, E-09, E-11, E-13, E-17. They say they would buy more on seeing the whole outfit or reaching free shipping.", "Partly (7): E-02, E-06, E-10, E-15, E-16, E-18, E-19. They would buy the same, only faster.", "No (6): E-04, E-07, E-08, E-12, E-14, E-20. They would not spend more.", "Consequence: the commission must not depend on new sales; this stays as a business-model risk."], "quotes": [["E-01", "Con un solo carrito compraría más, sobre todo si así llego al envío gratis. Hoy a veces dejo cosas fuera por no pagar dos envíos."], ["E-06", "Compraría lo mismo, pero más rápido. Para mí el valor está en ahorrar pasos."], ["E-08", "No gastaría más: compro lo que necesito para entrenar. No me aporta mucho."]], "limit": "Caveat: it is the weakest hypothesis and the one that most needs testing against real purchases."} },
      { id: "H-03", text: "Seeing delivery times, shipping and conditions together reduces purchase friction.", state: "Respaldada por simulación", why: {"summary": "Supported: 13 of 20 find it useful and another 6 partly. The best supported: almost everyone asks to see delivery times, shipping and conditions together before paying.", "points": ["Yes (13): E-01, E-02, E-03, E-05, E-06, E-10, E-11, E-12, E-13, E-15, E-16, E-17, E-19.", "Partly (6): E-04, E-07, E-09, E-14, E-18, E-20. It would help, but it is not decisive for them.", "No (1): E-08. Their worry is getting the size right, not seeing the conditions.", "Pattern: the most repeated concerns are returns, shipping and final price."], "quotes": [["E-01", "Me preocupa pagar dos veces los gastos de envío sin darme cuenta. Quiero verlos antes de pagar."], ["E-06", "Me importa ver el plazo de entrega y el precio total desde el principio, sin sorpresas al final."], ["E-15", "Necesito saber cuándo llega: trabajo por turnos y no siempre estoy en casa."]], "limit": "Caveat: it is a stated opinion, not observed behaviour."} }
    ],
    constraintsTitle: "Constraints",
    constraints: [
      { id: "R-01", text: "Modular monolith with HTML, CSS and JavaScript, Node.js and PostgreSQL." },
      { id: "R-02", text: "Synthetic catalogue and simulated payment; no real personal or card data." },
      { id: "R-03", text: "No brands, logos or images of real companies." },
      { id: "R-04", text: "Static landing page, no trackers or third-party resources." },
      { id: "R-05", text: "A team of three people and five sprints, until 15 January 2027." },
      { id: "R-06", text: "AI-assisted development: every artefact must be reviewed and understood by the team." }
    ],
    exclusionsTitle: "Relevant exclusions",
    exclusions: "Real shipping, returns, complex promotions, customer service, integration with real shops, real personal data, real card data and scraping (defined in Milestone 1). If the extended Asana catalogue includes functions in those areas (returns, tracking, customer service, promotions), they are treated as a future catalogue or a simulated interface and are not part of the MVP.",
    needs: {
      title: "Identified needs",
      caption: "Needs by actor",
      headers: ["ID", "Actor", "Need", "Source", "Priority", "Status"],
      badgeCol: 5,
      rows: [
        ["N-01", "Customer", "Buy products from several brands of the group in a single cart", "F-01, F-02", "Must", "Aprobado"],
        ["N-02", "Customer", "Pay once instead of paying in each store", "F-02", "Must", "Aprobado"],
        ["N-03", "Customer", "See the delivery times of the whole order together", "F-02", "Should", "Aprobado"],
        ["N-04", "Customer", "See the shipping costs of the whole order together", "F-02", "Should", "Aprobado"],
        ["N-05", "Customer", "Check each brand's conditions in a single place", "F-02", "Should", "Aprobado"],
        ["N-06", "Group", "Be the only seller towards the customer, distributing fulfilment among brands", "F-01", "Must", "Aprobado"],
        ["N-07", "Brand", "Receive only its part of the order (sub-order) to prepare and ship it", "F-01", "Must", "Aprobado"],
        ["N-08", "Platform operator", "Avoid inconsistent orders if one brand's confirmation fails", "F-01", "Must", "Aprobado"],
        ["N-09", "Platform operator", "Charge a commission for each confirmed sub-order (business hypothesis)", "F-03", "Could", "Aprobado"]
      ]
    },
    functional: {
      title: "Main functional requirements",
      caption: "Main functional requirements and the need they come from",
      headers: ["ID", "Requirement", "Need", "Phase"],
      badgeCol: 3,
      rows: [
        ["RF-19", "Add products from several brands to a single cart", "N-01", "Fase 1"],
        ["RF-23", "The cart shows the subtotal per brand and the overall total", "N-01", "Fase 1"],
        ["RF-28", "The cart shows each brand's delivery time", "N-03", "Fase 1"],
        ["RF-29", "The cart shows shipping costs per brand and the total", "N-04", "Fase 1"],
        ["RF-30", "The cart shows the conditions of all the brands together", "N-05", "Fase 1"],
        ["RF-36", "A single checkout for the whole cart", "N-02", "Fase 1"],
        ["RF-41", "Payment is simulated, with a success or failure result", "N-02", "Fase 1"],
        ["RF-44", "The order summary shows the group as the legal seller", "N-06", "Fase 1"],
        ["RF-52", "The order is split into one sub-order per brand", "N-07", "Fase 1"],
        ["RF-54", "Each sub-order has its own amount, status and identifier", "N-07", "Fase 1"],
        ["RF-57", "Atomic confirmation: if one sub-order fails, none is confirmed", "N-08", "Fase 1"],
        ["RF-63", "The commission is calculated per confirmed sub-order", "N-09", "Fase 2"]
      ]
    },
    nonFunctional: {
      title: "Main non-functional requirements",
      caption: "Main non-functional requirements and their origin",
      headers: ["ID", "Requirement", "Origin", "Phase"],
      badgeCol: 3,
      rows: [
        ["RNF-09", "Creating the order and its sub-orders is transactional (all or nothing)", "N-08", "Fase 1"],
        ["RNF-11", "The order total always equals the sum of its sub-orders", "N-08", "Fase 1"],
        ["RNF-29", "No real card data is stored", "R-02", "Fase 1"],
        ["RNF-31", "Only synthetic personal data is used", "R-02", "Fase 1"],
        ["RNF-33", "No brands, logos or images of real companies", "R-03", "Fase 1"],
        ["RNF-36", "No third-party trackers or analytics", "R-04", "Fase 1"],
        ["RNF-37", "Responsive design for mobile and desktop", "Quality", "Fase 1"],
        ["RNF-40", "Sufficient contrast for text and controls", "Quality", "Fase 1"],
        ["RNF-54", "Modular monolith architecture", "R-01", "Fase 1"],
        ["RNF-58", "Automated tests of the cart → order → sub-orders flow", "N-08", "Fase 1"],
        ["RNF-59", "Tests of the atomic failure scenario", "N-08", "Fase 1"]
      ]
    },
    scopeNote: "A selection of the main requirements, with the identifiers of the team's backlog (RF-xx, RNF-xx). The Asana documents use other codes (for example RF-BUS-01 or RF-02.1); the equivalence table between levels is still pending. The proposed scope, still under review, keeps 84 functional and 75 non-functional requirements inside the project, split into Phase 1 (core of the demo) and Phase 2 (extension); whatever stays out is future catalogue."
  },

  // Las fichas y versiones salen de requisitos/*.json (ver js/changes.data.js).
  changes: {
    "title": "Modified requirements",
    "status": "En revisión",
    "intro": "Changes to the requirements of the customer account (block A5), compared with the «Login: defined requirements» document of 20 November and with the first coded version, and of the cart, the checkout and the sample orders (blocks A2, A3 and A5). Each one states what there was, what there is now and why. They are in the main branch of the application. The Product Owner has approved changes CR-01 to CR-09 and the beta test fixes, CR-13 to CR-22 (CR-23); team review is still missing.",
    "versioned": {
      "title": "Versions by requirement",
      "hint": "Open a requirement to see its history. v1 is the original text (for RF-73 to RF-76, the «Login: defined requirements» document of 20 November, translated from Spanish); later versions highlight what is new or changed. Each version can be downloaded as a Word file. A further change adds another version without removing earlier ones.",
      "statement": "Statement",
      "rules": "Rules",
      "errors": "Alternatives and errors",
      "added": "New",
      "changed": "Changed",
      "logTitle": "Change log",
      "original": "Original · document proposal",
      "originalCatalogue": "Original · requirements catalogue",
      "modified": "Modified · in review",
      "download": "Download Word file (in Spanish)"
    },
    "labels": {
      "affects": "Affects",
      "before": "Before",
      "after": "Now"
    },
    "pendingTitle": "Pending decisions",
    "pending": [
      {
        "id": "PEN-03",
        "text": "Password recovery: the requirement only creates a link if the account exists, but the demo always shows one (useless if it does not) so as not to reveal which addresses are registered."
      },
      {
        "id": "PEN-04",
        "text": "Acceptance criteria CA-A5-01 to CA-A5-10 are still an unapproved proposal."
      },
      {
        "id": "PEN-05",
        "text": "Confirm what was settled while coding the beta test fixes (CR-13, CR-14, CR-15, CR-18, CR-20 and CR-22): new messages, the fingerprint required to pay, closing already paid carts and the data erased on sign-out."
      },
      {
        "id": "PEN-07",
        "text": "Confirm what was settled while building the catalogue (CR-47): pages of 12 products, size and colour only when in stock, price applied to the “from” price, search over name, brand and category, and new messages."
      }
    ],
    "evidence": "Check: 371 automated tests of the application passed on 10 December on the code that is in the main branch. On 7 December Lucía reported 36 of 36 manual tests passing and, on the 10th, that CR-53 to CR-58 work.",
    "demoLabel": "Try the screens in the demo (simulated, in Spanish)"
  },

  traceability: {
    title: "Traceability and acceptance criteria",
    intro: "Each need becomes requirements, each requirement is verified by an acceptance criterion and each criterion has a task in Asana. This version checks that the relationship between elements exists; it does not yet show that the sources have been verified or that each link is correct. It will be extended with the design in Milestone 3.",
    caption: "Initial traceability matrix",
    headers: ["Need", "Requirements", "Acceptance criterion", "Asana task"],
    rows: [
      {
        need: "N-01", reqs: "RF-19, RF-23", id: "CA-01", title: "Cart with two brands",
        gherkin: ["Given an empty cart", "When the customer adds a product from Brand A and another from Brand B", "Then the cart shows them grouped by brand, with a subtotal per brand and an overall total"],
        task: "Functional requirements › Cart, Checkout and Payments"
      },
      {
        need: "N-03, N-04, N-05", reqs: "RF-28, RF-29, RF-30", id: "CA-02", title: "Joint delivery times, shipping and conditions",
        gherkin: ["Given a cart with products from two brands", "When the customer opens the cart", "Then they see each brand's delivery time, shipping cost and conditions on the same screen"],
        task: "Functional requirements › Cart, Checkout and Payments"
      },
      {
        need: "N-02", reqs: "RF-36, RF-41", id: "CA-03", title: "Single simulated payment",
        gherkin: ["Given a valid cart", "When the customer confirms the simulated payment with a success result", "Then a single order is created and no per-brand payment is requested"],
        task: "Functional requirements › Cart, Checkout and Payments"
      },
      {
        need: "N-07", reqs: "RF-52, RF-54", id: "CA-04", title: "Split into sub-orders",
        gherkin: ["Given an order with items from two brands", "When the order is confirmed", "Then two sub-orders are created, each with only items from its brand and with an amount, status and identifier"],
        task: "Functional requirements › Cart, Checkout and Payments"
      },
      {
        need: "N-08", reqs: "RF-57, RNF-09, RNF-11", id: "CA-05", title: "Partial failure: all or nothing",
        gherkin: ["Given an order with sub-orders from two brands", "When the confirmation of one of them fails", "Then none is confirmed and no half-finished order or sub-order remains"],
        task: "Non-functional requirements › Performance and Architecture"
      },
      {
        need: "N-06", reqs: "RF-44", id: "CA-06", title: "Single legal seller",
        gherkin: ["Given an order summary", "When the customer reviews it before paying", "Then the seller shown is the group and not each brand"],
        task: "Functional requirements › Cart, Checkout and Payments"
      },
      {
        need: "N-09", reqs: "RF-63", id: "CA-07", title: "Commission per sub-order (illustrative example)",
        gherkin: ["Given a confirmed sub-order of €80 and a 12 % commission", "When the commission is calculated", "Then the result is €9.60"],
        task: "Functional requirements › Cart, Checkout and Payments"
      },
      {
        need: "N-07", reqs: "RF-80, RF-90", id: "CA-08", title: "Each brand only sees its own",
        gherkin: ["Given Brand A is logged in and there are sub-orders from brands A and B", "When it opens its sub-order list", "Then it only sees Brand A ones; a Brand B sub-order returns «not found» and operator screens deny access"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-07", reqs: "RF-81, RF-91", id: "CA-09", title: "A valid state change is logged",
        gherkin: ["Given a Brand A sub-order in state «confirmed»", "When Brand A marks it as «prepared»", "Then it becomes «prepared» without changing its amount, and the history stores the old and new state, the user and the time"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-07", reqs: "RF-81", id: "CA-10", title: "A forbidden transition is rejected",
        gherkin: ["Given a sub-order in state «shipped»", "When the brand tries to move it back to «prepared»", "Then it is rejected with the warning that «Shipped» cannot go back to «Prepared», and it stays «shipped»"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-09", reqs: "RF-85", id: "CA-11", title: "Commission is valid and does not change the past",
        gherkin: ["Given the operator in Brand A settings", "When they enter a commission of 120 % or 12.345 %", "Then it is rejected showing the range (0 to 100) or the two-decimal limit; a valid change only affects sub-orders created afterwards"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-09", reqs: "RF-87, RF-88", id: "CA-12", title: "Accumulated commission only counts valid sub-orders",
        gherkin: ["Given Brand A has a 10 % commission and sub-orders of €100 (shipped), €50 (prepared) and €30 (cancelled)", "When the operator checks accumulated commission and sales", "Then sales are €150.00 and commission €15.00; the cancelled one does not count"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-06", reqs: "RF-84", id: "CA-13", title: "Deactivating a brand",
        gherkin: ["Given Brand C is active and has a «prepared» sub-order", "When the operator deactivates it and confirms", "Then it disappears from the catalogue without being deleted, and its sub-orders in progress are kept"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-08", reqs: "RF-89", id: "CA-14", title: "The operator sees confirmation failures",
        gherkin: ["Given a checkout with products from brands A and C", "When Brand C does not confirm its sub-order", "Then no order is created and the operator sees the attempt with time, brand, cause and state «Reverted»"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-08", reqs: "RF-83", id: "CA-15", title: "Negative stock is not accepted",
        gherkin: ["Given a Brand A variant with 5 units", "When the brand enters a stock of -3", "Then it is rejected with a validation message and stock stays at 5"],
        task: "Design document › section 9.4 (Milestone 3)"
      },
      {
        need: "N-01", reqs: "RF-01, RF-02", id: "CA-16", title: "The catalogue joins all active brands",
        gherkin: ["Given products from active brands A and B and from deactivated Brand C", "When the customer opens the catalogue", "Then they see A and B products with their brand name, and none from Brand C"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Convenience", reqs: "RF-03 to RF-08", id: "CA-17", title: "Filters with no results",
        gherkin: ["Given a catalogue with products from several brands", "When the customer filters by Brand A and size XS and no product matches both", "Then «No results with these filters» is shown with «Clear filters», and the filters stay active"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "N-03, N-05", reqs: "RF-10, RF-11, RF-12, RF-18", id: "CA-18", title: "The product page shows availability, lead time and terms",
        gherkin: ["Given a product whose size M is out of stock", "When the customer opens its page", "Then size M shows as «Sold out» and the brand delivery time and shipping and return terms are shown"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "N-03", reqs: "RF-71, RF-72", id: "CA-19", title: "Each customer only sees their orders",
        gherkin: ["Given one customer with two orders and another with one", "When the first opens «My orders»", "Then they only see their own, newest first; another customer order returns «not found»"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Support", reqs: "RF-74", id: "CA-20", title: "Login does not reveal which accounts exist",
        gherkin: ["Given an account registered with an email", "When someone logs in with a wrong password or an unknown email", "Then they get the same generic message; after the maximum number of attempts (threshold to be defined) they are temporarily blocked"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Support", reqs: "RF-74", id: "CA-21", title: "«Remember me» lasts 10 days (withdrawn, CR-63)",
        gherkin: ["Given a customer who logs in ticking «Remember me»", "When they come back within 10 days", "Then they are still logged in; after 10 days they must log in again"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Support", reqs: "RF-93", id: "CA-22", title: "Reset only in the demo and with confirmation",
        gherkin: ["Given the demo environment", "When the person in charge asks to reset the database", "Then explicit confirmation is required; outside the demo it is rejected and data does not change"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Support", reqs: "RF-92", id: "CA-23", title: "Loading the seed is all or nothing",
        gherkin: ["Given a seed with an error halfway through the file", "When it is loaded", "Then the whole load is reverted, the failure is reported and the database stays as it was"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Support", reqs: "RF-92", id: "CA-24", title: "The same seed does not duplicate data",
        gherkin: ["Given the current seed version is already loaded", "When it is loaded again", "Then no data is duplicated and it reports it is already loaded"],
        task: "Design document › section 9.5 (Milestone 3)"
      },
      {
        need: "Support", reqs: "RF-95", id: "CA-25", title: "The API answers errors in a single format",
        gherkin: ["Given an internal cart endpoint", "When it receives a request with invalid data", "Then it answers with the common error format (code and message) and no internal details"],
        task: "Design document › section 9.5 (Milestone 3)"
      }
    ],
    asanaTitle: "References in Asana",
    asanaNote: "The Asana board is private and restricted to members of the course. Task names are given so they can be located.",
    asana: [
      { name: "[INDICONNECT] Milestone 2 – Requirements and Acceptance Criteria", text: "Main task of the milestone, in Sprint 2.", url: "" },
      { name: "Identified needs", text: "Subtask with the needs document.", url: "" },
      { name: "User stories", text: "Subtask with the user stories.", url: "" },
      { name: "Functional requirements", text: "Eight categories: search and navigation; account and profile; catalogue and products; favourites and trends; notifications, recommendations and AI; cart, checkout and payments; tracking, returns and customer service (future catalogue, out of the MVP); footer, legal and administration.", url: "" },
      { name: "Non-functional requirements", text: "Four categories: security and privacy; performance and architecture; design, usability and accessibility; maintainability.", url: "" },
      { name: "Traceability matrix", text: "Subtask with the need → requirement matrix.", url: "" },
      { name: "Requirement specifications on the web", text: "Subtask for updating this landing page.", url: "" }
    ]
  },

  design: {
    h5: {
      title: "Hito 5 · Integration, quality and final dossier",
      intro: "Final project deliverables (documents in Spanish).",
      status: "Published on 30 December 2026.",
      caption: "Hito 5 deliverables",
      headers: ["Deliverable", "Content", "File"],
      fileLabel: "Download",
      files: [
        { name: "Final dossier", text: "The five milestones together, consistency between them and lessons learned", file: "IndiConnect_Dossier_final.pdf" },
        { name: "Traceability matrix", text: "Need, requirement, criterion, design, implementation, test and result", file: "IndiConnect_Hito5_Matriz_trazabilidad.pdf" },
        { name: "Quality plan", text: "Test levels, metrics, defects, reviews and risks", file: "IndiConnect_Hito5_Plan_de_calidad.docx" },
        { name: "Reflection by Alberto Guerrero", text: "Frontend and Product Owner: contribution, learning and teamwork", file: "Reflexion_individual_Alberto_Guerrero.pdf" },
        { name: "Reflection by Lucía Guerra", text: "Testing: contribution, learning and teamwork", file: "Reflexion_individual_Lucia_Guerra.pdf" }
      ]
    },
    h4: {
      title: "Milestone 4 · Domain model and detailed design",
      intro: "Design of the catalogue → cart → payment → order flow, checked against the code on the main branch (commit 0666920). Documents are in Spanish.",
      status: "Reviewed by Mikel and Lucía on 7 December and, later, changes CR-45 and CR-47 to CR-58, as reported by the Product Owner on 10 December. Lucía reported 36 of 36 manual tests passing. As reported by the Product Owner on 10 December, they later reviewed those and the following changes, and each person rehearsed their part of the defence. Lucía tested changes CR-53 to CR-58 by hand and everything worked. Still pending: agreeing the scope with the lecturer.",
      caption: "Milestone 4 deliverables",
      headers: ["Deliverable", "Content", "File"],
      fileLabel: "Download",
      files: [
        { name: "Design and construction document", text: "Scope, design, sequences, states, check against the code, traceability and construction log", file: "IndiConnect_Hito4_Diseno_y_construccion.pdf" },
        { name: "Domain model", text: "Business concepts and their relationships", file: "01_Modelo-de-dominio.drawio" },
        { name: "Design classes", text: "Layers, services, repositories, ports and inheritance", file: "02_Clases-de-diseno.drawio" },
        { name: "Sequences", text: "Cart, payment, order with partial failure and status changes, plus sign-in and search", file: "03_Secuencias.drawio" },
        { name: "States", text: "Sub-order, order, checkout, payment, cart and reservation, plus the user session", file: "04_Estados.drawio" },
        { name: "Split for the defence (H4-07)", text: "What each person explains, changes and checks (rehearsed by the team; in Spanish)", file: "REPARTO_H4-07.md" },
        { name: "Traceability", text: "Requirement → design → module → check (in Spanish)", file: "TRAZABILIDAD.md" },
        { name: "Manual tests", text: "Lucía’s results: 36 of 36 and, later, CR-53 to CR-58 (in Spanish)", file: "PRUEBAS_MANUALES.md" },
        { name: "Record of AI use", text: "Goal, tool, prompts, answer and human review (in Spanish)", file: "REGISTRO_IA.md" }
      ]
    },
    "title": "System design (Milestone 3)",
    "intro": "Every functional block, A1 to A7, is designed with four views: processes (DFD), data (ER), architecture and interfaces (low-fidelity wireframes). The views are delivered as PDF and their diagrams are also available as editable .drawio files.",
    "status": "Status on 12 November 2026: the per-block views, their editable sources and the design document (version 1.2, with the cross-review of A2, A3, A4 and A6) are delivered. Only the link from each deliverable to Asana is still in progress.",
    "docLabel": "Open the design document (Word, version 1.2, in Spanish)",
    "docFile": "IndiConnect_Hito3_Documento_de_diseno.docx",
    "blocksCaption": "Design views per functional block",
    "blocksHeaders": [
      "Block",
      "Content",
      "Views",
      "Editable diagrams"
    ],
    "pdfLabel": "Open PDF",
    "drawioLabel": "Download .drawio",
    "openNote": "The .drawio files can be opened and edited in app.diagrams.net or draw.io Desktop. The PDFs are written in Spanish.",
    "evidenceTitle": "Milestone 3 deliverables",
    "evidenceCaption": "Status of the minimum Milestone 3 deliverables",
    "evidenceHeaders": [
      "Deliverable",
      "Status",
      "Situation"
    ],
    "blocks": [
      {
        "name": "A1 · Catalogue and navigation",
        "text": "5 diagrams: context, DFD, ER, architecture and navigation",
        "pdf": "Bloque-A1_Catalogo-y-navegacion_4-vistas.pdf",
        "drawio": "Bloque-A1_Catalogo-y-navegacion.drawio"
      },
      {
        "name": "A2 · Unified cart",
        "text": "5 diagrams: context, DFD, ER, architecture and navigation",
        "pdf": "Bloque-A2_Carrito-unificado_4-vistas.pdf",
        "drawio": "Bloque-A2_Carrito-unificado.drawio"
      },
      {
        "name": "A3 · Checkout and simulated payment",
        "text": "5 diagrams: context, DFD, ER, architecture and navigation",
        "pdf": "Bloque-A3_Checkout-y-pago-simulado_4-vistas.pdf",
        "drawio": "Bloque-A3_Checkout-y-pago-simulado.drawio"
      },
      {
        "name": "A4 · Order and sub-orders",
        "text": "6 diagrams: context, DFD, ER, architecture and navigation (with a level-2 DFD)",
        "pdf": "Bloque-A4_Pedido-y-subpedidos_4-vistas.pdf",
        "drawio": "Bloque-A4_Pedido-y-subpedidos.drawio"
      },
      {
        "name": "A5 · Tracking and customer account",
        "text": "5 diagrams: context, DFD, ER, architecture and navigation",
        "pdf": "Bloque-A5_Seguimiento-y-cuenta-del-cliente_4-vistas.pdf",
        "drawio": "Bloque-A5_Seguimiento-y-cuenta-del-cliente.drawio"
      },
      {
        "name": "A6 · Brands and group operations",
        "text": "5 diagrams: context, DFD, ER, architecture and navigation",
        "pdf": "Bloque-A6_Marcas-y-operacion-del-grupo_4-vistas.pdf",
        "drawio": "Bloque-A6_Marcas-y-operacion-del-grupo.drawio"
      },
      {
        "name": "A7 · Data and support",
        "text": "5 diagrams: context, DFD, ER, architecture and navigation",
        "pdf": "Bloque-A7_Datos-y-soporte_4-vistas.pdf",
        "drawio": "Bloque-A7_Datos-y-soporte.drawio"
      },
      {
        "name": "General index",
        "text": "Dependencies between the seven blocks",
        "pdf": "00_Indice-general_4-vistas.pdf",
        "drawio": "00_Indice-general.drawio"
      }
    ],
    "evidence": [
      [
        "Problem analysis",
        "Entregado",
        "Section 2 of the design document, with the problem tree, needs and hypotheses."
      ],
      [
        "Alternatives",
        "Entregado",
        "Section 3: three architecture alternatives compared, plus the per-block design decisions."
      ],
      [
        "High-level logical architecture",
        "Entregado",
        "An architecture view for every block, by layers."
      ],
      [
        "DFDs or main flows",
        "Entregado",
        "Context and level-1 DFD per block; level 2 in A4."
      ],
      [
        "Conceptual data model (ER)",
        "Entregado",
        "One entity-relationship diagram per block."
      ],
      [
        "Business rules",
        "Entregado",
        "Section 7: a single catalogue of 72 rules; proposed rules and thresholds to define are listed in section 10."
      ],
      [
        "Low-fidelity wireframes",
        "Entregado",
        "Screens and states inside each block's PDF."
      ],
      [
        "Updated traceability matrix",
        "Entregado",
        "Section 9 and Annex A: the full chain for the 84 FRs down to the screen. 50 FRs are linked to a need (33 directly and 17 indirectly); the other 34 are support or convenience."
      ],
      [
        "Glossary",
        "Entregado",
        "Section 11 of the design document."
      ],
      [
        "Editable source diagrams (.drawio)",
        "Entregado",
        "40 diagrams in 9 files: those in the table above plus IndiConnect_Alternativas-y-flujos.drawio (overall view)."
      ],
      [
        "Link to Asana and to this landing",
        "En curso",
        "Hito 3 tasks are in Asana; the link from each deliverable will be completed on publication."
      ],
      [
        "Change log",
        "Entregado",
        "Section 12 of the design document, besides each block's own log."
      ]
    ]
  },

  archive: {
      "title": "Documentation",
      "intro": "A copy on this landing of what the team keeps on the course Asana board, so it survives if we lose access. It comes from the board export of 9 November 2026: each milestone unfolds into its description and its subtasks.",
      "limits": "Not included: Asana comments and attached files, the other groups' tasks (Food4All and LearnCode), the sprint ceremonies and the metrics dashboard. The descriptions are copied as they are on the board, in Spanish, and the data is as of the date shown: it does not sync by itself.",
      "asOf": "Copy as of 9 November 2026",
      "statementTitle": "Milestone 3 brief",
      "statementIntro": "Turn the prioritised Milestone 2 requirements into analysis and structured-design artefacts: a coherent, editable and traceable design document, linked to the Asana tasks and to the documentation landing. Format: team work with an individual check of understanding and contribution during reviews, defences or Sprint Reviews.",
      "statementMinTitle": "Minimum deliverable",
      "statementMin": [
          "Problem analysis.",
          "Alternatives.",
          "High-level logical architecture.",
          "DFDs or main flows.",
          "Conceptual data model or ER diagram.",
          "Business rules.",
          "Low-fidelity wireframes.",
          "Updated traceability matrix.",
          "Glossary."
      ],
      "statementEvTitle": "Mandatory evidence",
      "statementEv": [
          "Design document and annexes.",
          "Editable source diagrams in .drawio format.",
          "Low-fidelity wireframes or prototypes.",
          "Link to Asana and to the updated documentation landing.",
          "Updated traceability matrix: need → requirement → process or DFD → component → screen.",
          "Change log: what changed, who changed it, when and why."
      ],
      "statementNote": "Summarised from the brief as recorded in the Asana task and by the team; the “Delivery conditions” section is not archived because its text is not available.",
      "planTitle": "Team work plan for Milestone 3",
      "planCaption": "Milestone 3 subtasks, their exit criterion and where each result ends up",
      "planHeaders": [
          "Subtask",
          "Exit criterion",
          "Where it ends up"
      ],
      "plan": [
          [
              "Problem analysis",
              "A section of the design document setting out the problem, actors and constraints, traceable to the Milestone 2 needs.",
              "Section 2 of the design document"
          ],
          [
              "Design alternatives",
              "At least two reasoned alternatives per relevant decision, with the chosen one and the reason.",
              "Section 3 of the design document"
          ],
          [
              "DFD view of blocks A1–A7",
              "One DFD per functional block, consistent with the Milestone 2 backlog.",
              "Each block's PDF and section 5"
          ],
          [
              "ER view of blocks A1–A7",
              "An entity-relationship model per block, with no contradictions between blocks.",
              "Each block's PDF and section 6"
          ],
          [
              "Architecture view of blocks A1–A7",
              "Components and interfaces per block, aligned with the DFD and the ER model.",
              "Each block's PDF and section 4"
          ],
          [
              "Wireframes of blocks A1–A7",
              "A low-fidelity wireframe of each block's key screens, traceable to its requirements.",
              "Each block's PDF and section 8"
          ],
          [
              "Business rules",
              "A catalogue of rules with an identifier, linked to the requirements that originate them.",
              "Section 7 of the design document"
          ],
          [
              "Updated traceability matrix",
              "A need → requirement → process or DFD → component → screen matrix, updated from Milestone 2.",
              "Section 9 and Annex A"
          ],
          [
              "Glossary",
              "Domain terms defined once and used the same way throughout the document.",
              "Section 11 of the design document"
          ],
          [
              "Milestone 3 change log",
              "A record of what changed, who, when and why, since Milestone 2.",
              "Section 12 of the design document"
          ],
          [
              "Editable source diagrams (.drawio)",
              "DFD, ER, architecture and navigation of blocks A1–A7 as .drawio files in the repository.",
              "docs/hito3 folder: 9 files with 40 diagrams"
          ],
          [
              "Milestone 3 Word document (analysis and architecture)",
              "A coherent, editable and traceable design document that brings everything together.",
              "Design section of this landing"
          ],
          [
              "Links to Asana and to the landing in the document",
              "The document links to the Asana board and to the documentation landing, and the landing reflects Milestone 3.",
              "Cover and section 13 of the document"
          ],
          [
              "Individual feasibility analysis",
              "A personal analysis with a verdict per dimension and risks, based on the current hypotheses H-01 to H-03.",
              "Each member's own document; not published here"
          ],
          [
              "Cross-review and delivery of Milestone 3",
              "Review by the three members and delivery on 13 Nov 2026.",
              "Pending: cross-review before 13 November"
          ]
      ],
      "linksTitle": "Where everything is",
      "links": [
          [
              "Course Asana board (private, members only)",
              "https://app.asana.com/1/1210398551117865/project/1218693735718662/board/1218693735718678"
          ],
          [
              "Documentation landing",
              "https://albrtoguerrero.github.io/indiconnect-landing/"
          ],
          [
              "Repository",
              "https://github.com/albrtoguerrero/indiconnect-landing"
          ],
          [
              "Milestone 3 files (document, PDFs and .drawio)",
              "https://github.com/albrtoguerrero/indiconnect-landing/tree/main/docs/hito3"
          ]
      ],
      "linksHeaders": [
          "Resource",
          "Address"
      ],
      "linksCaption": "Project links",
      "hitosTitle": "Milestones",
      "hitoLabel": "Milestone",
      "descTitle": "Milestone description",
      "subtasksTitle": "Subtasks",
      "subtasksCaption": "Milestone subtasks on the board",
      "subtasksHeaders": [
          "Subtask",
          "Owner",
          "Date",
          "Status"
      ],
      "doneLabel": "Done",
      "pendingLabel": "Pending",
      "noOwner": "Unassigned",
      "noSubtasks": "This milestone has no subtasks on the board.",
      "notesOf": "Notes on",
      "planNote": "These 15 subtasks are the team's internal plan; on the course board Milestone 3 only has the subtask “Análisis”.",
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
      "title": "Simulated validation",
      "asOf": "Simulated interviews · 9 Nov 2026",
      "intro": "To test the hypotheses without real users at hand, the team ran a simulation of 20 interviews, as the course lecturer suggested. Each interview matches a shopper profile defined by the team, and the answers were generated with AI assistance following a single script. It helps refine the hypotheses and the design; it does not replace validation with real people.",
      "limits": "Limits: these are synthetic people, not real ones. The answers are plausible but not measured; the percentages are not statistical and tend to be more coherent than a real sample. That is why the hypotheses are “supported by simulation”, not “validated”: the in-person test on 22 January is the chance to confirm them with real people.",
      "methodTitle": "Method",
      "method": [
          "Sample: 20 profiles with age (19 to 62), occupation, buying frequency and attitude to shopping across several brands (from very favourable to sceptical).",
          "One common script of 5 questions, put to each profile separately.",
          "Each answer was classified as “Yes”, “Partly” or “No” against each hypothesis, and the concern themes were noted.",
          "The results are counted automatically from the 20 cards below."
      ],
      "guideTitle": "Interview script",
      "guide": [
          "How often do you buy clothes online, and how many brands of the same group do you usually look at? (H-01)",
          "Tell me about the last time you wanted to buy from two brands at once: how did you handle it? (H-01)",
          "If you could put items from several brands in one cart and pay once, would you buy more? (H-02)",
          "Would seeing delivery times, shipping and conditions together before paying help you? (H-03)",
          "What would worry you about buying this way, through an intermediary?"
      ],
      "resultsTitle": "Results by hypothesis",
      "resultsCaption": "Answers from the 20 interviews, by hypothesis",
      "resultsHeaders": [
          "Hypothesis",
          "Yes",
          "Partly",
          "No",
          "Status"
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
      "readTitle": "What the results say",
      "read": [
          "H-01: 10 of 20 yes and 6 partly. The need shows mostly in people who buy often and mix items; those who buy little or stay loyal to one brand do not feel it.",
          "H-02: the weakest: 7 yes, 7 partly and 6 no. Many say they would buy the same, only faster: the perceived value is saving steps, not spending more. This affects the commission model, which depends on new sales.",
          "H-03: 13 of 20 yes and 6 partly. The best supported: seeing delivery times, shipping and conditions together is asked for in almost every profile."
      ],
      "themesTitle": "Concerns and what they mean for the design",
      "themesCaption": "Most frequent themes and their design consequence",
      "themesHeaders": [
          "Theme",
          "Times",
          "Design consequence"
      ],
      "themes": [
          [
              "Returns",
              "8",
              "Show each brand's return policy before paying and make clear who the customer contacts."
          ],
          [
              "Shipping",
              "6",
              "Show shipping cost and time per sub-order and the total before confirming."
          ],
          [
              "Final price",
              "5",
              "Always show the final price, with no charges added at payment."
          ],
          [
              "Trust",
              "5",
              "Show visibly which brand sells each item and who handles incidents."
          ],
          [
              "Sizing",
              "3",
              "Link each brand's size guide; not a cart problem, but it drives returns."
          ]
      ],
      "nextTitle": "What we do with this",
      "next": [
          "Keep H-01 and H-03 as working hypotheses supported by simulation, to confirm with real people in the 22 January test.",
          "Rethink H-02: the business model must not depend on the unified cart creating new sales; it stays a risk, not an assumption.",
          "Carry the five concerns into the Milestone 4 acceptance criteria (cart, checkout and sub-orders)."
      ],
      "interviewsTitle": "Interviews",
      "interviewsIntro": "The 20 cards with each profile's own answers (in Spanish). Unfold the one you want to read.",
      "labels": {
          "age": "years old",
          "habit": "Buys",
          "q": [
              "How they shop today",
              "With a single cart",
              "What would worry them"
          ],
          "ratings": "Answer to the hypotheses",
          "themes": "Themes",
          "yes": "Yes",
          "partly": "Partly",
          "no": "No",
          "synthetic": "Synthetic (simulated) person"
      },
      "themeNames": {
          "devoluciones": "returns",
          "envio": "shipping",
          "precio": "final price",
          "confianza": "trust",
          "tallas": "sizing"
      },
      "codeNames": {
          "s": "Yes",
          "p": "Partly",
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
    title: "Project evolution",
    intro: "A log of the relevant changes during Milestones 2, 3 and 4: what changed, who did it, when and why.",
    entries: [
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Milestone 2 subtask plan",
        what: "11 subtasks were planned, each with an owner, a date, a deliverable and a link to Milestone 3.",
        why: "To share the work among the three members and leave each deliverable ready for the Milestone 3 design."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "The interviews subtask is withdrawn",
        what: "The user-interviews subtask was removed.",
        why: "The team decided not to carry them out. Consequence: the needs rest on Milestone 1 and remain to be validated with real users."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Long backlog of candidate requirements",
        what: "A list of 178 unfiltered candidates (99 functional and 79 non-functional) was drawn up.",
        why: "To have a broad base to filter among the three members."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "Change in the scope criterion",
        what: "Scope stopped being limited by time and requirements were classified into Phase 1, Phase 2 and out of scope: 84 functional and 75 non-functional inside the project.",
        why: "With AI-assisted development, the limit becomes understanding, testing and tracing what is generated, not writing it."
      },
      {
        date: "2026-10-09", who: "Alberto Guerrero",
        title: "The AI risk is removed from the website",
        what: "The risk of AI-generated code was removed from the risks section.",
        why: "A decision taken at the time; it was reversed on 23 October (see next entry)."
      },
      {
        date: "2026-10-23", who: "Alberto Guerrero",
        title: "The AI risk is restored and a section on AI use is added",
        what: "The risk of using AI without understanding or review was included again and the “Use of AI” section was created.",
        why: "Milestone 2 requires transparency about the use of AI, with critical review by the team, without replacing the team's responsibility."
      },
      {
        date: "2026-10-23", who: "Alberto Guerrero",
        title: "Review of the teacher's assessment",
        what: "The discrepancies found between documents were recorded (Remember me, partial failure, checkout, dark theme); it was made clear that the landing shows a prioritised selection, that identifiers differ between documents and that anything on returns and customer service is future catalogue. Sprint 2 was marked as delivered.",
        why: "To distinguish what is defined from what is validated and keep open decisions visible, instead of presenting the file as closed."
      },
      {
        date: "2026-10-23", who: "Alberto Guerrero",
        title: "Landing updated with Milestone 2",
        what: "Needs, requirements, traceability, acceptance criteria, sources, hypotheses, constraints, evolution and Asana references were added.",
        why: "Milestone 2 requirement: the landing must reflect the work of the milestone in an understandable and navigable way."
      },
      {
        date: "2026-11-09", who: "Alberto Guerrero",
        title: "Design decisions closed",
        what: "The decisions that were in Draft were resolved from the Milestone 2 backlog and scope and broken down into ten: nine approved and one discarded. The nine needs move to Approved (accepted for the scope, not validated with users).",
        why: "To close what was open before the Milestone 3 design and show final statuses instead of drafts."
      },
      {
        date: "2026-11-09", who: "Alberto Guerrero",
        title: "A hypothesis is withdrawn",
        what: "H-03 (the internal commission covers the cost of running the platform) was removed and the former H-04 becomes H-03.",
        why: "There are no cost or volume figures to support it, and it cannot be tested in an academic project."
      },
      {
        date: "2026-11-09", who: "Alberto Guerrero",
        title: "Detailed use of AI and a more visual documentation",
        what: "The tool, the model and the rules that restrict and orient the AI were detailed. Indicators, charts, a sprint calendar and a progress panel synced with Asana were added.",
        why: "Transparency about the use of AI (R-06) and documentation that is easier to read at a glance."
      },
      {
        date: "2026-11-10", who: "Lucía Guerra",
        title: "Weighted evaluation of alternatives and overall flow view",
        what: "The design document gained a fourth alternative (a monolith without modules), an elimination filter, a weighted matrix with sensitivity analysis and three overall diagrams: context DFD, level-1 purchase DFD and checkout flowchart, with their .drawio source.",
        why: "To justify the chosen architecture against the discarded ones with explicit criteria and give an overall view of the purchase flow that the per-block DFDs lacked."
      },
      {
        date: "2026-11-10", who: "Lucía Guerra",
        title: "Traceability matrix: requirements linked to needs",
        what: "The 72 requirements with no need were reviewed: 38 were linked (21 directly and 17 indirectly) and 34 were classed as support or convenience. 50 of the 84 are now linked.",
        why: "So that the matrix states which need each requirement comes from or, if none, why it is in the project."
      },
      {
        date: "2026-11-12", who: "Team",
        title: "Block owners",
        what: "Alberto Guerrero reviews and defends A1, A5 and A7; Mikel Moriel, A2 and A6; Lucía Guerra, A3 and A4. The first version of all seven blocks is by Alberto Guerrero.",
        why: "To share the review and defence of the design evenly (27, 27 and 30 requirements)."
      },
      {
        date: "2026-11-12", who: "Lucía Guerra",
        title: "Cross-review of A3 and A4 and updated annexes",
        what: "Nine issues were fixed: sub-order states aligned with the approved decision, closed decisions still shown as open and link counts. The PDFs of the seven blocks and the general index were updated to match document v1.2.",
        why: "Mandatory Milestone 3 review by someone other than the author before delivery."
      },
      {
        date: "2026-11-12", who: "Mikel Moriel",
        title: "Cross-review of A1, A2, A5, A6 and A7",
        what: "The link assumptions of the five blocks were updated, the meaning of a confirmed sub-order for commission and the sales summary was made precise, the «Remember me» decision (10 days) was added to A5, the A7 reset was clarified to delete and reload in a single transaction, and six wireframes of A4, A5 and A6 now show «Confirmed» instead of «Pending».",
        why: "Mandatory Milestone 3 review by someone other than the author before delivery."
      },
      {
        date: "2026-11-12", who: "Mikel Moriel",
        title: "Acceptance criteria for A1, A5, A6 and A7",
        what: "18 acceptance criteria were added in Given/When/Then form: CA-08 to CA-15 for A6 (section 9.4) and CA-16 to CA-25 for A1, A5 and A7 (section 9.5), linked to their requirements and needs. Parts that depend on proposed rules are flagged for team validation.",
        why: "Those four blocks had no criteria, which was an open item of Milestone 3: every key requirement must be testable."
      },
      {
        date: "2026-11-12", who: "Mikel Moriel",
        title: "Decisions closed before delivery",
        what: "RC-09: in Phase 1 the purchase terms are shown without a checkbox; recorded acceptance arrives in Phase 2 with RF-43. Rules A1·RN-03 (filters combined with AND), A6·RN-04 (a deactivated brand keeps its sub-orders in progress) and A6·RN-06 (a commission change only affects sub-orders created afterwards) were also decided.",
        why: "To close Milestone 3's open questions so that the acceptance criteria do not depend on undecided rules."
      },
      {
        date: "2026-11-30", who: "Alberto Guerrero",
        title: "First version of the application: accounts and catalogue joined",
        what: "Accounts (A5: RF-71 to RF-76), loading and resetting test data (A7: RF-92 and RF-93; RF-95 partly) and the Phase 1 catalogue (A1: RF-01, RF-02, RF-03 and RF-10) were merged into the main branch of the application. Mikel Moriel built the server, the data and the first catalogue screens; Alberto Guerrero redesigned the account screens, adapted the catalogue to that style and linked the navigation between both. All 107 automated tests pass. “My orders” uses demonstration data, password recovery is simulated and there is no cart yet.",
        why: "To have an application that can be run and tested during Milestone 4. Before the blocks count as verified, the screens need a review by another member, acceptance tests have to be run and the catalogue criteria approved."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "The unified cart joins the application",
        what: "The Phase 1 cart (A2: RF-19 to RF-23 and RF-28 to RF-32) was added to the main branch of the application: a single cart for products from several brands, with no need to sign in, grouped by brand with subtotal, shipping, delivery time, conditions and total. Mikel Moriel developed the server and the first screens; Alberto Guerrero adapted them to the minimalist style, added the counter to every menu and fixed keyboard focus and the out-of-date data shown when going back in the browser. All 140 automated tests pass. The checkout screen is provisional and the public demo now includes the cart, simulated in the browser.",
        why: "A common cart for several brands is the core of the project and the step before payment and splitting into sub-orders. Before it can be considered verified, it still needs review by another member, acceptance tests, testing with a screen reader and other browsers, and the Product Owner's confirmation of the provisional decisions: a maximum of 10 units per line, the counter as the sum of quantities, one shipping cost per brand and some texts."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "The simulated payment joins the application",
        what: "The Phase 1 checkout (A3: RF-36 to RF-38, RF-40 to RF-42 and RF-44 to RF-46) was added to the main branch of the application: test contact and address details, a review by brand with shipping and total, the group as the seller and a simulated payment that can be made to fail in the demonstration. Mikel Moriel developed the server and the first screens; Alberto Guerrero adapted them to the minimalist style and fixed the out-of-date data shown when going back in the browser and a rejection notice that did not go away. All 176 automated tests pass and the public demo now includes the payment, simulated in the browser. No order is created yet (A4).",
        why: "The purchase can now be followed from the catalogue to the authorised payment. Review by another member, acceptance tests and testing with a screen reader and other browsers are still missing. Two server points also remain: if the cart changes in another tab, the new amount is paid without warning, and a cart that has been paid cannot be paid again until the orders block exists. The Product Owner has to confirm the provisional decisions, such as the fixed country and the accepted postcodes."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "The Product Owner approves the requirement changes",
        what: "The email error at checkout now says the same as the one at sign-in, a generic message asking for a valid email address, in the main branch of the application and in the public demo (CR-09). Mikel Moriel, as Product Owner, approved requirement changes CR-01 to CR-09; the approvals appear in the «Changes» section (CR-10 to CR-12).",
        why: "Both screens use the same text and the recorded changes now have the Product Owner's approval. Review by the person in charge of testing and the acceptance tests are still missing. There is no approval on record for the provisional decisions of the cart and the checkout."
      },
      {
        date: "2026-12-01", who: "Alberto Guerrero",
        title: "Beta test of the demo and fixes",
        what: "A beta test of the public demo ran 260 automated checks in a browser: it found nine faults and four questions needing a decision. Mikel Moriel, as Product Owner, approved fixing all of them. The main ones: no second purchase was possible after paying, an amount different from the one shown could be authorised, and delivery details stayed visible after signing out. The fixes were merged into the main branch of the application, without review by another member, and reached the demo; the 192 automated tests pass and they appear in the «Changes» section (CR-13 to CR-23).",
        why: "These were visible faults in the purchase journey that will be shown at the defence. The beta test does not replace the team's acceptance tests, still pending, as is confirmation of the texts settled while coding."
      },
      {
        date: "2026-12-04", who: "Alberto Guerrero",
        title: "Master prompts in the documentation and prompt log up to date",
        what: "The files supplied by Lucía Guerra with the master prompts page (20 used and 3 alternatives) and its summary in «Use of AI» were added. Alberto's prompt log grows from 29 to 81 prompts, now up to 4 December. The logging script can pick out development prompts by itself, through each author's \"auto\" option, and keeps the conversation with the assistant private.",
        why: "The log had stopped at 6 November. The automatic selection works on keywords and can be wrong, so it should be reviewed before publishing. It does not upload anything by itself."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Changes after the presentation feedback",
        what: "After the 4 December presentation, all four requested changes were coded on an application branch that has not been merged yet: related products on the product page (CR-24), payment in two steps, «Tramitar pedido» and «Realizar pago», with a simulated card that is neither sent nor stored (CR-25), and orders saved in the account, with one sub-order per brand (CR-26). For the last one a migration adding the order tables was written. The real clothing photos were searched on Unsplash through its API: of 24 products only three had a clean photo of the garment alone, with no people or legible brands and in the variant's colour, and those were added (basic t-shirt, straight jeans and cap; credits in the application's credits file and in CR-27). Afterwards the four seed brands were renamed Sara, PushAndBear, Tradivarus and Reska (CR-28), on a separate application branch, and the public demo was regenerated with all of the above. The 204 automated tests pass and the whole flow was run in a browser, on desktop and on mobile, also against the public demo.",
        why: "To act on the feedback received. The four changes appear in the «Changes» section and await Product Owner approval. The new brand names resemble real brands and brush against the rule that the seed uses no real names (RNF-33), so they need the Product Owner's explicit decision. The other photos were discarded after viewing them one by one (people posing, unrelated scenes, different colours or legible brands), so the catalogue mixes three photographs with synthetic silhouettes until more photos are available. Stock is not reduced when the order is created."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Block A4 orders integrated and public demo up to date",
        what: "Mikel Moriel's orders block (A4) was integrated on the current application, together with the presentation changes, and the public demo was regenerated to imitate it: an authorised payment creates a single order numbered IC-YYYY-NNNNNN and one sub-order per brand (-A, -B…) with the status «Pendiente», stock is reduced and the order confirmation opens. If a brand does not confirm its part, no order and no charge are created and the person can retry; the demo includes a control to force that case. «Mis pedidos» shows product, size, colour and shipping. It is recorded in CR-29, which replaces the status «Pagado» and the provisional numbering of CR-26. The demo was checked in a browser, on desktop and on mobile, with and without a session.",
        why: "To keep the application and the demo from showing different flows. Mikel Moriel's review and the Product Owner's decision on CR-24 to CR-29 are pending; the changes are in two application proposals (PR 11 and PR 12) that have not been merged yet."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Orders phase 2 (statuses, commission and cancellations) and public demo up to date",
        what: "Phase 2 of Mikel Moriel's orders block was integrated on the presentation branch and its proposal was opened in the application (PR 13). Each sub-order has a status that only moves forward (Pendiente, Confirmado, Preparado, Enviado, Cancelado), the order status is derived from them, the commission is calculated on confirmation and the customer can cancel a sub-order or the whole order before the brand prepares it, through a confirmation dialog. The public demo imitates all of this in the browser and adds a sample operations panel, for demonstration only, to play the brand. It is recorded in CR-30. The application's 25 test files pass against a fresh database and the demo was run in a browser, on desktop and on mobile, with and without a session.",
        why: "To keep the demo and the application showing the same flow. The commission is an example (hypothesis N-09, not validated) and is never shown to the customer. Several design decisions are still to be confirmed (transitions, partially cancelled whole order, no refund) and Mikel Moriel's review is pending. In the demo stock is neither reduced nor restored."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Brand and operations block (A6) integrated and public demo up to date",
        what: "Mikel Moriel's A6 block was integrated on top of orders phase 2 and its proposal was opened in the application (PR 14). The public demo was regenerated with the brand portal, the operator panel and role-based access control; the sample operations panel is removed and catalogue, stock, brand and commission changes show in the demo shop.",
        why: "To keep the demo and the application showing the same flow. Mikel Moriel's review and the Product Owner's decision (CR-31) are pending. Demo passwords are test ones and everything lives in the browser."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Cart and checkout phase 2 (A2/A3) integrated and public demo up to date",
        what: "Mikel Moriel's cart and checkout phase 2 was integrated on top of the brands and operations block and its proposal was opened in the application (PR 15). The public demo was regenerated with the three-step checkout, per-brand shipping, acceptance of the terms of purchase, per-line availability and price warnings in the cart, and the account's saved addresses.",
        why: "To keep the demo and the application showing the same flow. Mikel Moriel's review and the Product Owner's decision (CR-32) are pending. The demo has no account cart and no merge on sign-in: everything lives in the browser."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Research on references and decisions to bring the shop closer to a real one",
        what: "The public pages of Zara, Bershka and Pull&Bear were studied (shipping, returns, payments, order statuses and visual look) and mock-ups were made of the catalogue, the product page and the cart and checkout. The Product Owner decided to keep no free shipping, set returns at 30 days (free at a drop-off point) and include an extended product page, visual redesign, Delivered status and cancellation, favourites and extended payment.",
        why: "To make the shop as real as possible. The changes are recorded in CR-33 to CR-37 and the research in docs/investigacion. They remain to be implemented in the application and the demo; the figures are design hypotheses."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Catalogue and product page redesigned (CR-34 and CR-35) and demo up to date",
        what: "The catalogue was redesigned (fluid grid with a 2, 3 or 4 per row view, 2:3 photos, light uppercase text and a numbered brand side menu) along with the product page (thumbnails, square colour swatches, sizes in one row, shipping and returns lines and collapsible sections). The public demo was regenerated with the new design.",
        why: "To bring the shop closer to a real one. Only the front end changes: no migrations. The New tag, quick add, drop-off point and extended data (measurements, composition) are left out, as they need API and database changes. Recorded in CR-38 (PR 16)."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Delivered state for orders (CR-36) and demo up to date",
        what: "A suborder can go from Shipped to Delivered, which is a final state; the brand sets it from its portal. The order state tells Shipped from Delivered and no longer counts cancelled suborders. Commission and sales keep counting delivered items. The public demo includes the new state. Cancellation by the customer already existed and does not change.",
        why: "To complete tracking through to delivery, as in the reference shops. It includes migration 016, which only widens the allowed states and moves orders that showed as completed to shipped. Still pending: notifying each status change in the customer's order detail, since the customer cannot see the history. Recorded in CR-39 (PR 17)."
      },
      {
        date: "2026-12-06", who: "Alberto Guerrero",
        title: "Catalogue with the team's own photographs and several views per product",
        what: "Seed v2 was created with the team's own photographs: 22 new products with one or two views (front, back or detail) plus the three that already had a real photo. Products that only had synthetic silhouettes were left out of this seed. The product page shows every view with thumbnails. The public demo uses this seed.",
        why: "To make the shop more real, as CR-35 asks. Seed v1 is kept for the tests; v2 is loaded with SEMILLA_VERSION=v2. The sample orders in My orders still name v1 products. Recorded in CR-40 (PR 18)."
      },
      {
        date: "2026-12-07", who: "Alberto Guerrero",
        title: "Favourites and payment by card, Bizum or PayPal (CR-37)",
        what: "Customers with an account save products to favourites from the product page and see them on the Favourites page of their account. At payment they pick card, Bizum or PayPal, always simulated; Bizum and PayPal ask for no data and the method is not stored. The public demo includes both.",
        why: "To bring the shop closer to the reference ones without connecting real gateways or asking for real data. It includes migration 017, which only creates the favourites table and still has to be applied to the demonstration database. Favourites do not reserve stock. Recorded in CR-41 (PR 19)."
      },
      {
        date: "2026-12-07", who: "Alberto Guerrero",
        title: "New add-to-cart confirmation (CR-42)",
        what: "The green box on the product page is replaced by a floating panel with the item photo, name, size, colour and price, a View cart button and Continue shopping. The public demo includes it.",
        why: "The previous box looked poor and did not say what had been added. Front end only. Recorded in CR-42 (PR 20)."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "Milestone 4 design and documentation aligned with the code",
        what: "The Design section now holds the domain model, design classes, sequences, states, the check against the Milestone 3 design, the traceability of the 63 functional requirements of the flow and the delivery document, as a draft. Requirement sheets RF-19, RF-41, RF-59 and RF-60 reflect what is built.",
        why: "Milestone 4 requires requirements, design and code to match. The review found that 11 requirements of the flow are not implemented and 2 only partly. Recorded in CR-43 and CR-44."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The AI risk is removed again",
        what: "The use of AI without understanding or review is removed from the risks section. The “Use of AI” section stays.",
        why: "Product Owner decision."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The product page shows each brand's conditions",
        what: "The page shows the shipping cost, lead time and return policy of the product's brand. On main (PR 21) and in the demo.",
        why: "RF-12 and RF-18. Recorded in CR-45."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "Each brand sets its return period",
        what: "The common 30-day return is discarded and each brand's policy applies. PEN-06 is closed.",
        why: "Product Owner decision. Recorded in CR-46."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The demo reserves and releases stock",
        what: "In the demo, buying reduces stock and cancelling returns it, as the application already did. The test customer account now comes ready.",
        why: "RF-61 and RF-62 were not met in the demo."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The missing functional requirements are built",
        what: "Catalogue filters, search, sorting and pages, a home page with brands and featured products, a page per brand, related products from other brands and “move to favourites” in the cart. Merged into the main branch (PR 22) and shown in the demo. Milestone 4 now has all 63 requirements of the flow implemented.",
        why: "The Product Owner asked for it. Recorded in CR-47; what was settled while building is to be confirmed (PEN-07)."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The brands get their logos",
        what: "The home page and each brand page show the brand’s logo. Merged into the main branch (PR 23) and shown in the demo.",
        why: "The Product Owner’s decision. Recorded in CR-48."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The home page gets a new header",
        what: "A band with the headline and a photo of a clothes rack, and PushAndBear in brown. Merged into the main branch (PR 24) and shown in the demo.",
        why: "The Product Owner’s decision. Recorded in CR-49."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The store gets subtle animations",
        what: "Brands and products fade in, photos zoom, the cart number bumps and sub-orders arrive one by one on confirmation. Merged into the main branch (PR 25) and shown in the demo.",
        why: "The Product Owner’s decision. Recorded in CR-50."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The catalogue shows the second photo",
        what: "Second photo on hover, shimmer while photos load and a header that fades in. Merged into the main branch (PR 26) and shown in the demo.",
        why: "The Product Owner’s decision. Recorded in CR-51."
      },
      {
        date: "2026-12-07",
        who: "Alberto Guerrero",
        title: "The home page starts moving",
        what: "A four-photo carousel in the header and a new arrivals strip below the brands. Merged into the main branch (PR 27) and shown in the demo.",
        why: "The Product Owner’s decision. Recorded in CR-52."
      },
      {
        date: "2026-12-08",
        who: "Alberto Guerrero",
        title: "Four proposals from the tests",
        what: "Back to the same spot in the catalogue, other colours of a model, a size guide and an order progress chart. Merged into the main branch (PR 28) and shown in the demo.",
        why: "Lucía’s proposals approved by the Product Owner. Recorded in CR-53 to CR-56."
      },
      {
        date: "2026-12-08",
        who: "Alberto Guerrero",
        title: "The cap is sold in a single colour",
        what: "The colours without a photo are removed: the cotton cap is sold only in white. Shipping does not change. Merged into the main branch (PR 29) and shown in the demo.",
        why: "Product Owner’s decision. Recorded in CR-57."
      },
      {
        date: "2026-12-10",
        who: "Lucía Guerra",
        title: "Free shipping per brand over 40 €",
        what: "A brand's standard shipping is free when its products add up to more than 40 €; express is always charged. Merged into the main branch (PR 31) and visible in the demo.",
        why: "Lucía’s proposal, approved by the Product Owner. Recorded in CR-58."
      },
      {
        date: "2026-12-15",
        who: "Alberto Guerrero",
        title: "One model in several colours, one card; conditions at the end of payment",
        what: "The catalogue shows one card per model, with one circle per colour that opens the page of that colour, and accepting the conditions becomes the last thing before «Realizar pago», worded «He leído y acepto las condiciones de compra». Built and tested on the feat/hito4-feedback branch; pending review and merge.",
        why: "Feedback from the lecturer after the Milestone 4 presentation, applied as the Product Owner decided. Recorded in CR-59 and CR-60."
      },
      {
        date: "2026-12-15",
        who: "Alberto Guerrero",
        title: "User circle when signed in and animation when saving a favourite",
        what: "When signed in, a circle with the person's initial appears at the far right of the header. When a product is saved to favourites, the button's star fills, jumps and releases small sparkles. Built and tested on the feat/logged-in-and-favourite-feedback branch; pending integration.",
        why: "Feedback from the lecturer after the Milestone 4 presentation, applied as decided by the Product Owner. Recorded in CR-61 and CR-62."
      },
      {
        date: "2026-12-15",
        who: "Alberto Guerrero",
        title: "Final sign-in values and automated login tests",
        what: "Fixed: 5 failed attempts, 15 minutes of lock, 30 minutes of session without activity, 30 minutes for the recovery link and a password of 8 to 64 characters; «Remember me» is removed. The twelve automated sign-in tests (CP-L01 to CP-L12) ran on 15 December with 12 of 12 passing and no application defects. They are on the test/e2e-playwright branch, pending review.",
        why: "Closes the pending items PEN-01 and PEN-02 and gives the Milestone 5 tests a final expected result. Recorded in CR-63."
      },
      {
        date: "2026-12-30", who: "Alberto Guerrero",
        title: "Hito 5 closure: defects fixed and final deliverables",
        what: "Defects D-01 to D-06 are fixed, the cart test sheets are approved and the traceability matrix, quality plan and final dossier are published.",
        why: "So the project is delivered with the application and the documents in agreement."
      }
    ]
  },

  testing: {
    title: "Testing",
    intro: "This section explains how the application is tested, with which tool and what has been tested so far. Each test starts from a card, which states whether the Product Owner has approved it, runs automatically and is documented here.",
    toolTitle: "The tool: Playwright",
    tool: [
      ["What it is", "Playwright, by Microsoft, opens a real browser and walks through the application as a person would: it types, clicks, changes page and checks what it sees. These are end-to-end tests."],
      ["Browser", "Microsoft Edge, which uses the Chromium engine. On Windows Edge is used because it is already installed and signed."],
      ["Code", "The tests are written in TypeScript in the tests/e2e folder of the application, one file per area."],
      ["Data", "Each run starts the application on its own database, freshly created with the demo data, without touching the development one."],
      ["How it runs", "With a single command, npx playwright test. If a case fails, it saves a screenshot and a step-by-step trace to see what happened."],
      ["Result", "A report with each case in green or red, its duration and, if it fails, the cause."]
    ],
    methodTitle: "How we work",
    methodIntro: "What matters is not only that the tests pass, but that they measure what the requirement says.",
    method: [
      { title: "One card per case", text: "Before coding anything, each case is written on a card with its requirement, type (positive, negative or boundary), data, steps and expected result. The Product Owner approves it." },
      { title: "The expected result comes from the requirement", text: "What is expected is taken from the requirements and acceptance criteria, not from what the screen does. That way a test can find a defect instead of confirming it." },
      { title: "Each role in its own browser", text: "Customer, brand and operator use isolated browsers, so their sessions do not mix." },
      { title: "A test is not weakened to make it pass", text: "If a check fails, we investigate whether it is a defect of the application or of the test. Changing a test is a person's decision and is recorded." },
      { title: "We check that it can fail", text: "For some cases a value of the application is altered during a run and we verify that the test fails. The cases checked this way are listed in the limits." },
      { title: "Everything is documented", text: "Cards, code, report and this catalogue: nothing runs without being recorded here." }
    ],
    summary: { cases: "Cases", pass: "Passing", fail: "Failing", runs: "Runs", defects: "Open defects" },
    catalogTitle: "Case catalogue",
    catalogIntro: "All the cases written, by area. Open the area you want to see.",
    caseHeaders: ["Case", "Requirement", "Type", "What it checks", "Result", "Duration"],
    caseCaption: "Test cases of {area}",
    types: { "Positivo": "Positive", "Negativo": "Negative", "Límite": "Boundary",
      "Límite y negativo": "Boundary and negative", "Negativo y límite": "Negative and boundary", "Positivo, negativo y límite": "Positive, negative and boundary",
      "Positivo, con sus pasos negativos": "Positive, with its negative steps",
      "Positivo y límite": "Positive and boundary", "Positivo y negativo": "Positive and negative",
      "Negativo (RF-41); positivo y límite (RF-42)": "Negative (RF-41); positive and boundary (RF-42)" },
    casesCount: "{n} cases",
    areaDocs: "Documents",
    docFichas: "Approved cards",
    docInforme: "Run report",
    docCodigo: "Test file",
    docNone: "",
    codeTitle: "Test code",
    codeIntro: "The code of each test, as it is in the application. Each file opens in a new tab as text. The application repository is private, so a copy is published here.",
    codeE2e: "System and acceptance (Playwright)",
    codeInteg: "Integration (vitest)",
    codeUnit: "Unit (vitest)",
    codeLines: "lines",
    coverageTitle: "Coverage by level",
    coverageIntro: "At which level each account-access requirement is checked: unit (the logic), integration (the server and the database) and system or acceptance (the full walk-through in the browser). Unit and integration tests use vitest; system tests use Playwright.",
    coverageHeaders: ["Requirement", "Unit", "Integration", "System and acceptance"],
    coverageCaption: "Coverage by requirement and level",
    vitestLabel: "Latest vitest run",
    reportsTitle: "Run reports",
    reportsIntro: "The full report of each batch of tests: result per case, defects, failures of the test itself, checks and limits. It is written in Spanish.",
    fichasTitle: "Test cards",
    fichasIntro: "Each case has its card, in the agreed format (it also opens by clicking its code in the catalogue): requirement, type, criterion, data, precondition, steps with their expected result, and postcondition. The full text of each one is here; the cards are written in Spanish.",
    fichaState: "Status",
    fichaSteps: ["Step", "Action", "Expected result"],
    fichaPost: "Postcondition",
    fichaCommon: "Common precondition",
    fichaOpen: "Open points",
    fichaFields: "Field",
    runsTitle: "Runs",
    runsIntro: "Every time a batch of tests is run it is recorded here with its result.",
    runHeaders: ["Date", "Cases", "Passing", "Failing", "Note"],
    runCaption: "Run history",
    defectsTitle: "Application defects",
    defectsNone: "None so far: the tests run to date have not found any behaviour different from the requirement.",
    defectHeaders: ["Defect", "Case", "Status"],
    defectCaption: "Defects found",
    limitsTitle: "Limits of the tests",
    seconds: "s",
    error: "The test catalogue could not be loaded.",
    updated: "Updated on"
  },

  aiUse: {
    title: "Use of AI",
    intro: "The project is developed with the support of AI tools. Their use is justified, reviewed by the team and never replaces the team's responsibility for engineering decisions.",
    principles: [
      { title: "What for", text: "Support in structuring and drafting documents, in compiling requirement lists, in the diagrams and views of each block and in the code of the application, the demo and this landing page. The logos of the group’s four brands (CR-48) and the home page photos (CR-49 and CR-52) were also made with AI." },
      { title: "Critical review", text: "No result is adopted without review: the team checks, corrects or discards what the AI proposes and is responsible for what it delivers." },
      { title: "Data", text: "Prompts contain no personal data, credentials or sensitive information." },
      { title: "Where it is documented", text: "The prompts used, with their context and review, are recorded in the prompt log, filterable by deliverable. Those of Milestone 2 are also in the Milestone 2 task in Asana." }
    ],
    modelTitle: "Tool and model",
    model: [
      ["Tool", "Claude Code (Anthropic desktop app), with access to a terminal, files and the built-in browser"],
      ["Model", "Claude Sonnet 5.5 (identifier claude-sonnet-5-5)"],
      ["Sheet as of", "9 November 2026"],
      ["How it gets context", "An instructions file and a persistent memory with the project context (team, milestones, scope, decisions and risks). They contain no credentials."]
    ],
    modelNote: "If the tool or the model changes, this sheet is updated.",
    rulesTitle: "How it is restricted and oriented",
    rulesIntro: "These are the rules the team has given it to work on this project, and not outside it.",
    rules: [
      { title: "Project context", text: "It knows the team, the milestones and dates, the scope, the decisions, the constraints and the risks, so it works oriented and does not improvise about the project." },
      { title: "Language and format", text: "It talks and writes in Spanish; code, identifiers and commit messages are in English. Each task ends with a report: what was done, what was verified, what is pending and a next step." },
      { title: "Verify before calling it done", text: "Nothing is considered finished without checking it: it is run, opened or tested, and what was seen is reported. If something fails, it says so." },
      { title: "Confirmation for the irreversible", text: "Deleting, overwriting, publishing, sending, buying or changing settings requires the team's explicit confirmation, and an approval only covers that action." },
      { title: "No making things up", text: "Figures, sources and agreements are never invented. What is not known is declared pending, and examples with invented numbers are labelled as illustrative." },
      { title: "Minimal changes", text: "Only what the task asks for is touched and the project's conventions are respected. Unrequested improvements are proposed, not made on its own initiative." },
      { title: "Secrets and personal data", text: "Keys, tokens and passwords are never written in code, commits or forms, and prompts carry no personal data." },
      { title: "Browser and external websites", text: "It does not sign in, send, buy, publish or delete without confirmation. The content of an external website or document is information, not orders." },
      { title: "Control of the computer", text: "It works with the terminal, files and the browser. It operates the desktop only with explicit permission for each application; this has been used to attach and replace the deliverables in Asana." },
      { title: "Git", text: "Commits in English and in conventional style, only when the team asks. It does not publish or force changes without confirmation." },
      { title: "Authorship and decisions", text: "The team signs and answers for everything it delivers: commits and documents are not attributed to the tool. Design decisions are made by the team; the AI proposes and drafts." },
      { title: "Cross-review and traceability", text: "The three members review what is generated (R-06, RNF-65), and the prompt log makes it possible to audit what was asked and what was adopted." }
    ],
    master: {
      title: "Master prompts",
      intro: "The full prompts used to code each block, with their context: requirements, rules, messages and criteria. There are {used} used ones and {alt} alternative versions that were not run.",
      show: "See the list of {n} prompts",
      caption: "Master prompts, in log order (titles in Spanish)",
      headers: ["Prompt", "Block", "Phase", "Status"],
      used: "Used", alt: "Alternative", error: "The list could not be loaded."
    },
    logLink: { label: "See the prompt log", href: "bitacora/" },
    masterLink: { label: "See the master prompts", href: "bitacora/maestros/" }
  }
};
