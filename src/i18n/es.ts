export interface PreviewDictionary {
  meta: {
    locale: 'es' | 'en' | 'de';
    label: string;
    estado_revision: 'revisado' | 'pendiente_revision';
    nota_revision: string;
  };
  previewBanner: {
    badge: string;
    text: string;
    simLink: string;
  };
  nav: {
    home: string;
    historia: string;
    quienes: string;
    queHacemos: string;
    adopciones: string;
    historias: string;
    impacto: string;
    transparencia: string;
    voluntariadoInt: string;
    educacion: string;
    colaborar: string;
    contacto: string;
    simulacion: string;
    menu: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    motto: string;
    mottoNote: string;
    lead: string;
    ctaAdopt: string;
    ctaSim: string;
    ctaVol: string;
    frameTitle: string;
    frameCaption: string;
  };
  intlPage: {
    eyebrow: string;
    title: string;
    lead: string;
    noticeTitle: string;
    noticeBody: string;
    colAnnounced: string;
    colConfirmed: string;
    colCompleted: string;
    colTestimonials: string;
    pendingLabel: string;
    programTitle: string;
    programBody: string;
    tasksTitle: string;
    tasks: string[];
    reqsTitle: string;
    reqsNote: string;
    contactTitle: string;
    contactBody: string;
    officialLinkLabel: string;
    weltwaertsLinkLabel: string;
  };
  footer: {
    about: string;
    provisional: string;
    rightsNote: string;
  };
}

export const ES: PreviewDictionary = {
  meta: {
    locale: 'es',
    label: 'Español',
    estado_revision: 'revisado',
    nota_revision: 'Idioma principal de vista previa preliminar.'
  },
  previewBanner: {
    badge: 'Vista previa preliminar',
    text: 'Versión preliminar de demostración. Plataforma en desarrollo, pendiente de validación institucional. Los ejemplos ilustrativos no representan registros reales.',
    simLink: 'Simulación Maggie →'
  },
  nav: {
    home: 'Inicio',
    historia: 'Nuestra historia',
    quienes: 'Quiénes somos',
    queHacemos: 'Qué hacemos',
    adopciones: 'Adopciones',
    historias: 'Historias',
    impacto: 'Impacto',
    transparencia: 'Transparencia',
    voluntariadoInt: 'Voluntariado internacional',
    educacion: 'Educación',
    colaborar: 'Cómo colaborar',
    contacto: 'Contacto',
    simulacion: 'Simulación panel Maggie',
    menu: 'Menú',
    skipToContent: 'Saltar al contenido principal'
  },
  hero: {
    eyebrow: 'Baños de Agua Santa · Tungurahua, Ecuador',
    title: 'Huella Viva Baños',
    motto: '«Cada vida merece una oportunidad.»',
    mottoNote: 'Lema, paleta y emblema provisionales — pendientes de aprobación institucional.',
    lead: 'Iniciativa local dedicada al rescate, cuidado en refugio, recuperación veterinaria, adopción responsable y educación sobre bienestar animal en el cantón Baños de Agua Santa.',
    ctaAdopt: 'Explorar adopciones (ejemplo)',
    ctaSim: 'Probar simulación móvil',
    ctaVol: 'Voluntariado internacional',
    frameTitle: 'Espacio reservado para fotografía documental autorizada',
    frameCaption: 'Por respeto ético y derechos de imagen, ninguna fotografía real se incluye sin autorización escrita previa de Huella Viva.'
  },
  intlPage: {
    eyebrow: 'Cooperación internacional · Alemania — Ecuador',
    title: 'Voluntariado internacional (IB & weltwärts)',
    lead: 'Información documentada sobre la participación de Huella Viva como entidad receptora en Baños de Agua Santa dentro del programa weltwärts junto a Internationaler Bund e.V. (IB Volunteers Nürnberg).',
    noticeTitle: 'Aclaración metodológica e institucional',
    noticeBody: 'La participación en un programa de voluntariado internacional se presenta de manera estrictamente factual y no constituye una certificación general de calidad institucional. Las plazas anunciadas se diferencian siempre de los voluntariados realizados. No se utilizan logotipos externos sin autorización.',
    colAnnounced: 'Plazas anunciadas',
    colConfirmed: 'Participantes confirmados',
    colCompleted: 'Voluntariados realizados',
    colTestimonials: 'Testimonios autorizados',
    pendingLabel: 'Pendiente de confirmación',
    programTitle: 'Alcance documentado de la cooperación (Nivel A)',
    programBody: 'Los portales oficiales de weltwärts e IB Freiwilligendienste registran a Huella Viva desde el primer semestre de 2026 con dos plazas anuales de 12 meses (IDs 224066 y 224067; código IB FA_220), con oferta vigente para el ciclo 2027/2028 y alojamiento en familia anfitriona local.',
    tasksTitle: 'Actividades descritas para las plazas ofertadas',
    tasks: [
      'Cuidado diario, alimentación y enriquecimiento de los animales del refugio.',
      'Apoyo en limpieza de recintos, jaulas y mantenimiento básico.',
      'Participación en campañas educativas, ferias y puestos informativos.',
      'Apoyo en registro digital interno de animales y seguimiento de adopciones.',
      'Colaboración en comunicación y difusión.'
    ],
    reqsTitle: 'Requisitos documentados',
    reqsNote: 'Nota de contraste: IB Freiwilligendienste indica español A2 al viajar y weltwärts menciona nivel avanzado; el criterio definitivo se validará junto a Huella Viva e IB.',
    contactTitle: 'Canal oficial de postulación desde Alemania',
    contactBody: 'Las postulaciones se gestionan directamente a través de Internationaler Bund e.V. — IB Volunteers Nürnberg (Schanzäckerstraße 10, 90443 Nürnberg; coordinación Ecuador: Elena Gröpel, Tel. +49 911 9453672).',
    officialLinkLabel: 'Ficha oficial en IB Freiwilligendienste (FA_220)',
    weltwaertsLinkLabel: 'Plaza 224066 en el portal weltwärts'
  },
  footer: {
    about: 'Versión preliminar de demostración pública (solo prototipo ilustrativo) diseñada para presentar la plataforma a los responsables de Huella Viva Baños.',
    provisional: 'Identidad visual, lema y ejemplos ilustrativos provisionales — pendientes de validación institucional.',
    rightsNote: 'Sin donaciones activas, sin datos personales ni acceso a administración real. Investigación abierta y sitio definitivo bloqueado hasta aprobación.'
  }
};
