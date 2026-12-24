import type { BusinessPageContent } from "@/lib/i18n/business";

export const es: BusinessPageContent = {
  metaTitle: "Viñeta belga para empresas y flotas | Pedidos masivos",
  metaDescription:
    "Viñetas belgas para toda su flota. Registre su interés en pedidos masivos, gestión centralizada, facturación empresarial y recordatorios de renovación.",
  navLabel: "Empresas",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Viñetas belgas para empresas y flotas",
    supporting: "Toda su flota. Una solución central.",
    description:
      "Simplifique los pedidos masivos de viñetas, reduzca la carga administrativa y gestione toda su flota desde una plataforma central.",
    audience:
      "Pensado para empresas de alquiler, leasing y negocios que gestionan varios vehículos en Europa.",
    benefits: [
      "Pedidos masivos de viñetas",
      "Importación de vehículos en Excel y CSV",
      "Gestión centralizada de la flota",
      "Confirmaciones de compra y recordatorios",
    ],
    primaryCta: "Registrar interés empresarial",
    secondaryCta: "Ver funciones",
    reassurance: "Registro gratuito · Sin obligación de compra",
    availability:
      "Nuestro servicio para empresas está en desarrollo para la introducción prevista de la viñeta en 2027. Los registros sirven actualmente solo para expresar interés.",
  },
  official: {
    title: "Viñeta belga — introducción prevista en 2027",
    body: "La viñeta belga está prevista actualmente a partir del 1 de mayo de 2027. Se trata de planes regionales publicados, no de una legislación nacional belga ya confirmada, y siguen sujetos a aprobación definitiva.",
    linkLabel: "Información oficial del gobierno →",
  },
  benefits: {
    title: "Simplifique la gestión de viñetas de toda su flota",
    supporting: "Menos trabajo manual. Mejor control. Administración más sencilla.",
    description:
      "Nuestra plataforma empresarial prevista reúne el pedido de viñetas, la gestión de vehículos y la documentación de compra en un entorno central.",
    plannedNote: "Estas funciones forman parte de nuestro servicio empresarial previsto.",
    items: [
      {
        id: "bulk",
        title: "Pedidos masivos de viñetas",
        description:
          "Solicite viñetas para varios vehículos mediante un pedido consolidado y reduzca las compras individuales.",
      },
      {
        id: "import",
        title: "Importación de listas de vehículos",
        description:
          "Importe su lista de vehículos con Excel, CSV o Word en lugar de introducir cada matrícula a mano.",
      },
      {
        id: "fleet",
        title: "Gestión centralizada de la flota",
        description:
          "Mantenga una visión clara de sus vehículos, periodos de validez e historial de pedidos.",
      },
      {
        id: "invoicing",
        title: "Facturación empresarial",
        description: "Simplifique su contabilidad con una facturación empresarial consolidada.",
      },
      {
        id: "confirmations",
        title: "Confirmaciones de compra digitales",
        description:
          "Mantenga las confirmaciones de compra organizadas y accesibles, vinculadas a los vehículos correspondientes.",
      },
      {
        id: "reminders",
        title: "Recordatorios de renovación",
        description:
          "Reciba avisos antes de que caduquen las viñetas y reduzca el riesgo de renovaciones olvidadas.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Vista previa del producto — funcionalidad prevista",
    overviewLabel: "Resumen de la flota",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Vehículos", value: "240" },
      { label: "Activas", value: "228" },
      { label: "Caducan pronto", value: "8" },
      { label: "Pendientes", value: "4" },
    ],
    vehiclesLabel: "Sus vehículos",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Activa" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Caduca" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Activa" },
      { flag: "🇩🇪", registration: "GH 3456", status: "Pendiente" },
    ],
    importLabel: "Importación de vehículos",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Recordatorios de renovación",
    remindersValue: "8 caducidades próximas",
  },
  audiences: {
    title: "Pensado para empresas con varios vehículos",
    description:
      "Desde pequeñas flotas de empresa hasta el alquiler internacional, BelgiumVignette Business responde a las necesidades de los gestores profesionales de flotas.",
    supporting:
      "Tanto si gestiona 10 vehículos como más de 1.000, nos gustaría conocer sus necesidades.",
    cta: "Registrar interés empresarial",
    items: [
      {
        title: "Empresas de alquiler de coches",
        description:
          "Gestione los requisitos de viñeta para coches de alquiler, vehículos de sustitución y flotas matriculadas en el extranjero.",
      },
      {
        title: "Empresas de leasing",
        description:
          "Supervise la validez de las viñetas y la documentación de compra de sus vehículos en leasing.",
      },
      {
        title: "Flotas corporativas",
        description:
          "Simplifique la administración de viñetas para coches de empresa y vehículos comerciales ligeros elegibles.",
      },
      {
        title: "Concesionarios y talleres",
        description:
          "Organice viñetas para vehículos de sustitución, de demostración y otros vehículos elegibles.",
      },
      {
        title: "Logística y reparto",
        description:
          "Gestione los requisitos de viñeta de vehículos comerciales ligeros elegibles que circulan por Bélgica.",
      },
      {
        title: "Gestores de flotas internacionales",
        description:
          "Coordine los requisitos belgas de viñeta para vehículos matriculados en varios países.",
      },
    ],
  },
  process: {
    title: "De la lista de vehículos a la confirmación de la viñeta",
    description:
      "Un proceso ágil para pedir, organizar y gestionar las viñetas belgas de su flota.",
    steps: [
      {
        title: "Crear una cuenta empresarial",
        description: "Registre los datos de su empresa y el administrador de flota designado.",
      },
      {
        title: "Importar sus vehículos",
        description:
          "Suba su lista mediante Excel, CSV o Word, con matrículas, países de matriculación y la información requerida.",
      },
      {
        title: "Seleccionar las viñetas",
        description:
          "Elija el periodo de validez y la fecha de inicio para vehículos individuales o grupos de vehículos.",
      },
      {
        title: "Enviar un pedido masivo",
        description:
          "Revise la información de los vehículos y envíe una única solicitud de pedido consolidada.",
      },
      {
        title: "Recibir confirmaciones de compra",
        description:
          "Tras el procesamiento a través de un canal de compra autorizado, las confirmaciones individuales se vincularían a los vehículos correspondientes.",
      },
      {
        title: "Gestionar y renovar",
        description:
          "Controle los periodos de validez, descargue confirmaciones, añada vehículos y reciba recordatorios.",
      },
    ],
    note: "El flujo propuesto depende de la normativa definitiva, los canales de compra autorizados y la disponibilidad técnica.",
  },
  pricing: {
    title: "Precios de la viñeta belga para vehículos de empresa",
    description:
      "Las tarifas previstas de la viñeta belga dependen de la norma Euro del vehículo y del periodo de validez elegido.",
    note: "Estas son las tarifas oficiales previstas publicadas actualmente, sujetas a aprobación definitiva. Cualquier tarifa adicional del servicio empresarial se comunicará por separado antes de realizar un pedido.",
    linkLabel: "Ver todos los precios de la viñeta belga →",
  },
  form: {
    title: "Prepare su flota para 2027",
    description:
      "¿Le interesan los pedidos masivos y la gestión centralizada de la flota? Cuéntenos sobre su empresa y el número estimado de vehículos. Nos pondremos en contacto cuando haya más información disponible.",
    companyName: "Nombre de la empresa",
    companyNamePlaceholder: "Introduzca el nombre de su empresa",
    contactName: "Persona de contacto",
    contactNamePlaceholder: "Nombre completo",
    email: "Correo electrónico empresarial",
    emailPlaceholder: "nombre@empresa.com",
    companyCountry: "País de registro de la empresa",
    companyCountryPlaceholder: "Seleccione un país",
    businessType: "Tipo de empresa",
    businessTypePlaceholder: "Seleccione un tipo de empresa",
    businessTypeOptions: {
      car_rental: "Empresa de alquiler de coches",
      leasing: "Empresa de leasing",
      corporate_fleet: "Flota corporativa",
      dealership_garage: "Concesionario o taller",
      logistics_delivery: "Logística y reparto",
      fleet_management: "Gestión de flotas",
      other: "Otro",
    },
    vehicleCount: "Número estimado de vehículos que necesitan una viñeta belga",
    vehicleCountPlaceholder: "p. ej. 240",
    vehicleCountHint: "Una estimación es suficiente.",
    additional: "Requisitos o preguntas adicionales (opcional)",
    additionalPlaceholder: "Cuéntenos sobre su flota o requisitos específicos.",
    consent:
      "Acepto que BelgiumVignette.be me contacte sobre el desarrollo y la disponibilidad de su servicio propuesto de pedido de viñetas y gestión de flotas. Entiendo que este registro no constituye un pedido ni un compromiso de compra y que puedo retirar mi consentimiento en cualquier momento.",
    privacyLink: "Política de privacidad",
    submit: "Registrar interés empresarial",
    submitting: "Enviando…",
    footerNote: "Registro gratuito. Sin pago ni obligación de compra.",
    successTitle: "Gracias por registrar su interés empresarial.",
    successBody: [
      "Hemos recibido los datos de su empresa y el número estimado de vehículos. Nos pondremos en contacto cuando haya más información disponible.",
      "No se ha realizado ningún pedido y no se requiere ningún pago.",
    ],
    error: "No hemos podido guardar su registro. Revise el formulario e inténtelo de nuevo.",
    duplicate:
      "Este correo empresarial ya está registrado. Nos pondremos en contacto cuando haya más información disponible.",
  },
  faqTitle: "Preguntas frecuentes sobre viñetas para empresas",
  faqs: [
    {
      question: "¿Pueden las empresas comprar viñetas belgas al por mayor?",
      answer:
        "Las ventas oficiales aún no han comenzado. Nuestro servicio empresarial previsto está pensado para que las empresas soliciten varias viñetas belgas mediante un proceso de pedido consolidado.",
    },
    {
      question: "¿Puedo subir un archivo Excel con las matrículas?",
      answer:
        "Sí, la importación de listas de vehículos mediante Excel, CSV y Word forma parte de nuestra funcionalidad prevista. Esta función aún no está disponible.",
    },
    {
      question: "¿Puedo comprar viñetas belgas para vehículos matriculados fuera de Bélgica?",
      answer:
        "Según los planes regionales publicados actualmente, que aún no constituyen una legislación nacional confirmada, los vehículos extranjeros elegibles también estarían sujetos a la obligación de la viñeta belga.",
    },
    {
      question: "¿Puede mi empresa recibir una sola factura para toda la flota?",
      answer:
        "La facturación empresarial consolidada forma parte de nuestro servicio propuesto, sujeta a los acuerdos finales de compra y facturación.",
    },
    {
      question: "¿Recibiré un recordatorio cuando caduque una viñeta?",
      answer:
        "Los avisos de caducidad y los recordatorios de renovación forman parte de nuestra funcionalidad prevista de gestión de flotas.",
    },
    {
      question: "¿Puedo gestionar vehículos con distintos periodos de validez?",
      answer:
        "La plataforma está pensada para admitir distintos periodos de validez y fechas de inicio para vehículos individuales y grupos de vehículos.",
    },
    {
      question: "¿La viñeta belga se aplica a los camiones?",
      answer:
        "La viñeta prevista se refiere en general a vehículos de motor elegibles con al menos cuatro ruedas y una masa máxima autorizada de hasta 3,5 toneladas inclusive. Los vehículos sujetos al peaje kilométrico Viapass siguen en ese sistema.",
    },
    {
      question: "¿Cuándo estará disponible el servicio empresarial?",
      answer:
        "Las ventas oficiales de viñetas están previstas a partir del 2 de abril de 2027. La disponibilidad de nuestro servicio depende de la normativa definitiva, los canales de compra autorizados y los requisitos técnicos.",
    },
    {
      question: "¿Cuánto cuesta registrar el interés empresarial?",
      answer:
        "El registro es completamente gratuito y no crea ninguna obligación de compra.",
    },
    {
      question: "¿BelgiumVignette Business es un servicio oficial del gobierno?",
      answer:
        "No. BelgiumVignette.be es un sitio de información independiente y no está afiliado al gobierno belga ni a las autoridades regionales.",
    },
  ],
  finalCta: {
    title: "Toda su flota. Una visión central.",
    description:
      "Prepare su empresa para la introducción prevista de la viñeta belga en 2027.",
    supporting:
      "Registre su interés y forme parte de las primeras empresas a las que contactemos a medida que se desarrolle el servicio.",
    cta: "Registrar interés empresarial",
    contactPrompt: "¿Tiene requisitos específicos para su flota?",
    contactLabel: "Contacte con nosotros en",
  },
  notice:
    "BelgiumVignette.be es un sitio de información independiente y no está afiliado a las autoridades belgas. Actualmente no vendemos ni reservamos viñetas belgas ni aceptamos pagos. Nuestro servicio empresarial está en desarrollo.",
  home: {
    eyebrow: "Para empresas y gestores de flotas",
    title: "Viñetas belgas para toda su flota",
    description:
      "¿Gestiona coches de empresa, vehículos de alquiler o una flota internacional? Estamos desarrollando una solución empresarial para simplificar los pedidos masivos de viñetas, reducir la carga administrativa y centralizar la gestión de flotas.",
    features: [
      "Pedidos masivos de viñetas",
      "Importación de vehículos en Excel y CSV",
      "Gestión centralizada de la flota",
      "Facturación empresarial consolidada",
      "Confirmaciones de compra digitales",
      "Recordatorios de renovación",
    ],
    cta: "Descubrir BelgiumVignette Business →",
    supporting:
      "Servicio en preparación. Registre su interés sin pago ni obligación de compra.",
  },
  callout: {
    text: "¿Gestiona varios vehículos? Conozca nuestro servicio propuesto de viñetas para empresas y gestores de flotas.",
    linkLabel: "BelgiumVignette Business",
  },
};
