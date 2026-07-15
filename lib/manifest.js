(function () {
  "use strict";

  // ==========================================================================
  // ESTÉTICA XALER — datos de marca
  // Fuente: AgendaPro (xaler.site.agendapro.com/ar/sucursal/61872),
  //         Google Business Profile ("Estética Xaler, tu espacio"),
  //         Instagram (@espacio.xaler). Verificado el 2026-07-14.
  // Todo dato marcado [PLACEHOLDER] no pudo verificarse en las fuentes
  // públicas y debe confirmarse con la clienta antes de publicar.
  // ==========================================================================

  window.__BRAND__ = {
    name: "Xaler",
    legalName: "Estética Xaler, tu espacio",
    owner: "Romina Etcheverry",
    ownerNick: "Romy",
    tagline: "Depilación definitiva, estética facial y corporal",
    since: "20 años cuidando la piel de Concordia",

    contact: {
      phoneDisplay: "0345 433-0995",
      whatsapp: "5493454330995",
      whatsappDisplay: "+54 9 345 433-0995",
      address: "Paraná 188, E3200 Concordia, Entre Ríos",
      addressShort: "Paraná 188, Concordia",
      mapsQuery: "Est%C3%A9tica%20Xaler%2C%20tu%20espacio%2C%20Paran%C3%A1%20188%2C%20Concordia%2C%20Entre%20R%C3%ADos",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paran%C3%A1%20188%2C%20Concordia%2C%20Concordia%2C%20Argentina",
      bookingUrl: "https://xaler.site.agendapro.com/ar/sucursal/61872",
      instagram: "https://www.instagram.com/espacio.xaler/",
      instagramHandle: "@espacio.xaler"
    },

    hours: [
      { day: "Lunes", time: "08:15 – 20:00" },
      { day: "Martes", time: "08:15 – 20:00" },
      { day: "Miércoles", time: "08:15 – 20:00" },
      { day: "Jueves", time: "08:15 – 20:00" },
      { day: "Viernes", time: "08:15 – 20:00" },
      { day: "Sábado", time: "08:15 – 20:00" },
      { day: "Domingo", time: "Cerrado" }
    ],

    ratings: {
      google: { value: 4.8, count: 51, source: "Google Business Profile" },
      agendapro: { value: 5.0, count: 365, source: "AgendaPro (turnos)" },
      instagramFollowers: 21000
    },

    whatsappMessages: {
      general: "Hola! Vengo de la web de Xaler y quiero consultar por un turno 🌷",
      facial: "Hola! Quiero consultar por los tratamientos faciales de Xaler 🌷",
      corporal: "Hola! Quiero consultar por los tratamientos corporales de Xaler 🌷",
      depilacion: "Hola! Quiero consultar por depilación definitiva Soprano en Xaler 🌷",
      medicina: "Hola! Quiero consultar por medicina estética con el Dr. Patat 🌷",
      packs: "Hola! Quiero consultar por los packs y promos de Xaler 🌷",
      booking: "Hola! Quiero reservar un turno en Xaler 🌷"
    },

    // ------------------------------------------------------------------
    // Servicios — categorías reales extraídas de AgendaPro, con ítems
    // representativos y precios de referencia reales (julio 2026).
    // Se muestra "desde" porque el listado completo supera 90 ítems;
    // el detalle completo y las promos vigentes se consultan por WhatsApp.
    // ------------------------------------------------------------------
    serviceCategories: [
      {
        id: "depilacion",
        icon: "soprano",
        name: "Depilación Definitiva Soprano",
        seo: "depilación láser Concordia",
        desc: "Tecnología Soprano ICE Platinum para piel lisa todo el año, por zona o en packs combinados.",
        fromPrice: 4000,
        items: [
          { name: "Zonas chicas (bozo, mentón, dedos, cuello)", price: 4000, duration: "10 min" },
          { name: "Axilas", price: 8000, duration: "15 min" },
          { name: "Media pierna", price: 6000, duration: "15 min" },
          { name: "Pierna entera", price: 10000, duration: "15 min" },
          { name: "Promo bozo + axilas + cavado + pierna entera", price: 24000, duration: "30 min" }
        ],
        waKey: "depilacion"
      },
      {
        id: "facial",
        icon: "facial",
        name: "Tratamientos Faciales",
        seo: "tratamientos faciales Concordia",
        desc: "Limpiezas profundas, HIFU, dermaplaning y radiofrecuencia facial con tecnología de última generación.",
        fromPrice: 7000,
        items: [
          { name: "Consulta y asesoramiento facial", price: 0, duration: "15 min", note: "Gratis" },
          { name: "Limpieza facial profunda con extracciones", price: 18000, duration: "40 min" },
          { name: "Dermaplaning premium (+ limpieza + hidratación)", price: 35000, duration: "1 h" },
          { name: "HIFU 12D MAX facial (efecto lifting)", price: 45000, duration: "40 min" },
          { name: "Full Face (Hollywood Peel + HIFU + Cabina LED)", price: 68000, duration: "1 h 20 min" }
        ],
        waKey: "facial"
      },
      {
        id: "corporal",
        icon: "corporal",
        name: "Tratamientos Corporales",
        seo: "tratamientos corporales Concordia",
        desc: "Reductores, reafirmantes y anticelulíticos: presoterapia, lipoláser, VelaShape y criolipólisis.",
        fromPrice: 6000,
        items: [
          { name: "Consulta y asesoramiento corporal", price: 0, duration: "15 min", note: "Gratis" },
          { name: "Presoterapia completa (drenaje linfático)", price: 15000, duration: "45 min" },
          { name: "Lipoláser modelador-reductor", price: 6000, duration: "40 min" },
          { name: "HiFU 12D MAX corporal", price: 38000, duration: "40 min" },
          { name: "Liposonix HIFU corporal por zona", price: 40000, duration: "40 min" }
        ],
        waKey: "corporal"
      },
      {
        id: "medicina-estetica",
        icon: "medica",
        name: "Medicina Estética",
        seo: "medicina estética Concordia",
        desc: "A cargo del Dr. Lucas Patat (Mat. 119.103): botox, ácido hialurónico, hilos tensores y armonización facial.",
        fromPrice: 80000,
        featuredProfessional: "Dr. Lucas Patat — Mat. 119.103",
        items: [
          { name: "Bioestimulación facial", price: 80000, duration: "30 min" },
          { name: "Botox (1 zona)", price: 200000, duration: "40 min" },
          { name: "Ácido hialurónico (por ampolla)", price: 350000, duration: "50 min" },
          { name: "Rinomodelación", price: 250000, duration: "40 min" },
          { name: "Hilos tensores (el par)", price: 250000, duration: "50 min" }
        ],
        waKey: "medicina"
      },
      {
        id: "packs",
        icon: "packs",
        name: "Packs y Promos",
        seo: "packs estética Concordia",
        desc: "Combos semanales y packs corporales pensados para sostener resultados en el tiempo.",
        fromPrice: 9000,
        items: [
          { name: "Pack Alpha Synergy Facial (4 sesiones)", price: 60000, duration: "40 min" },
          { name: "Promo relax — mantas térmicas + presoterapia", price: 14000, duration: "40 min" },
          { name: "Promo lipoláser + Alpha Synergy", price: 15200, duration: "1 h" }
        ],
        waKey: "packs"
      }
    ],

    team: [
      {
        id: "romy",
        name: "Romina Etcheverry",
        nick: "Romy",
        role: "Fundadora y Directora",
        bio: "Al frente de Xaler desde hace 20 años, lidera cada tratamiento con un criterio simple: que cada clienta se sienta cuidada, escuchada y vista.",
        photo: "team-1"
      },
      {
        id: "patat",
        name: "Dr. Lucas Patat",
        role: "Médico especialista en medicina estética — Mat. 119.103",
        bio: "A cargo del área médica de Xaler: botox, ácido hialurónico, armonización facial y bioestimulación, con matrícula profesional habilitante.",
        photo: "team-2"
      },
      {
        id: "equipo",
        name: "Equipo de especialistas",
        role: "Depilación definitiva y estética corporal",
        bio: "Un equipo formado en las tecnologías Soprano, HIFU y radiofrecuencia, la misma que sostiene la calificación de 5★ en más de 365 turnos.",
        photo: "about"
      }
    ],

    testimonials: [
      {
        name: "Stella Godoy",
        meta: "Reseña de Google · hace 4 meses",
        quote: "Excelente tratamientos, atención amorosa de las operadoras. Explican el tratamiento. Excelentes precios. Comodidad para tener turnos, cancelarlos o moverlos. Estoy muy contenta de haber conocido Xaler!"
      },
      {
        name: "Tomas Gelsi Silveira",
        meta: "Local Guide · Reseña de Google · hace 3 meses",
        quote: "Excelente servicio. Seriedad, responsabilidad y gran compromiso profesional."
      },
      {
        name: "Maria Belén Banegas",
        meta: "Local Guide · Reseña de Google · hace 3 meses",
        quote: "Excelente atención y servicios de estética."
      }
    ],

    process: [
      {
        step: "01",
        title: "Reservá tu turno",
        desc: "Por WhatsApp o con el botón de Reservar Turno, elegís día y horario sin llamadas ni esperas."
      },
      {
        step: "02",
        title: "Consulta y diagnóstico",
        desc: "La primera consulta facial y corporal es gratuita: evaluamos tu piel y armamos un plan a tu medida."
      },
      {
        step: "03",
        title: "Tratamiento",
        desc: "Trabajamos con equipamiento de última generación (Soprano, HIFU, radiofrecuencia) y protocolos personalizados."
      },
      {
        step: "04",
        title: "Seguimiento",
        desc: "Te acompañamos sesión a sesión y ajustamos el plan según tu evolución y tus objetivos."
      }
    ],

    faqs: [
      {
        q: "¿Necesito una consulta antes de empezar un tratamiento?",
        a: "Sí, y en la mayoría de los casos es gratuita. Evaluamos tu piel o tu objetivo corporal antes de recomendarte cualquier tratamiento."
      },
      {
        q: "¿Cuántas sesiones necesito para ver resultados?",
        a: "Depende del tratamiento y de tu piel. En la consulta te damos un número orientativo; muchos tratamientos se ofrecen también en packs de varias sesiones."
      },
      {
        q: "¿Atienden a hombres?",
        a: "Sí, tenemos depilación definitiva Soprano y tratamientos pensados también para hombres."
      },
      {
        q: "¿Qué días y horarios atienden?",
        a: "De lunes a sábado de 8:15 a 20:00. Los domingos permanecemos cerrados."
      },
      {
        q: "¿Cómo reservo un turno?",
        a: "Por WhatsApp al " + "+54 9 345 433-0995" + " o con el botón de Reservar Turno en esta misma página."
      },
      {
        q: "¿Los tratamientos de medicina estética los realiza un médico matriculado?",
        a: "Sí. El área de medicina estética está a cargo del Dr. Lucas Patat, matrícula 119.103."
      }
    ]
  };
})();
