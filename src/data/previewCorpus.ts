import type { EducationArticle, TimelineEvent } from '../types/domain';

export const VERIFIED_TIMELINE: TimelineEvent[] = [
  {
    id: 'CRO-001',
    fecha: '15 de enero de 2015',
    titulo: 'Antecedente normativo cantonal (RO 417)',
    descripcion: 'Publicación en el Registro Oficial No. 417 de la primera ordenanza canina del cantón Baños de Agua Santa. Constituye marco contextual del cantón; no menciona a Huella Viva.',
    evidencia: 'EV-001',
    nivel: 'A',
    es_contexto: true,
    nota_metodologica: 'Contexto normativo general — no equivale a reconocimiento institucional.'
  },
  {
    id: 'CRO-002',
    fecha: '16 de septiembre / 4 de octubre de 2021',
    titulo: 'Ordenanza vigente de tenencia y control de perros (RO 551)',
    descripcion: 'El GAD Municipal de Baños expide la normativa vigente sobre fauna urbana, previendo registro de organizaciones colaboradoras. Presenta 0 menciones a Huella Viva.',
    evidencia: 'EV-002',
    nivel: 'A',
    es_contexto: true,
    nota_metodologica: 'Contexto normativo vigente del cantón.'
  },
  {
    id: 'CRO-005',
    fecha: 'Operación previa a mayo de 2026 (fecha exacta pendiente)',
    titulo: 'Operación documentada de refugio propio y jornada urbana «Adopta, no compres»',
    descripcion: 'Fuentes externas documentan la operación de un pequeño refugio propio para perros en Baños de Agua Santa y la realización de jornadas urbanas de adopción responsable.',
    evidencia: 'EV-003 · EV-004 · EV-005',
    nivel: 'B',
    nota_metodologica: 'La fecha exacta de inicio y el relato fundacional se incorporarán tras validación directa con Maggie.'
  },
  {
    id: 'CRO-008',
    fecha: '8 de abril de 2026',
    titulo: 'Cobertura en Diario La Hora: convocatoria de «Animal Fest»',
    descripcion: 'Diario La Hora (edición Tungurahua) informó sobre la convocatoria de la feria de adopción responsable «Animal Fest», programada para el 11 y 12 de abril de 2026 en la explanada del Sindicato de Choferes con apoyo municipal.',
    evidencia: 'EV-008',
    nivel: 'A',
    nota_metodologica: 'Acredita el anuncio periodístico; el balance posterior permanece pendiente de validación.'
  },
  {
    id: 'CRO-010',
    fecha: 'Febrero – Mayo de 2026',
    titulo: 'Incorporación como entidad receptora en IB Freiwilligendienste y weltwärts',
    descripcion: 'Verificado mediante archivos históricos web: incorporación con dos plazas anuales ofertadas de 12 meses (IDs 224066 y 224067; ficha IB FA_220).',
    evidencia: 'EV-009 · EV-010',
    nivel: 'A',
    nota_metodologica: 'Distingue plazas anunciadas de voluntariados efectivamente realizados.'
  },
  {
    id: 'CRO-012',
    fecha: '14 de diciembre de 2026',
    titulo: 'Continuidad de la oferta internacional hacia el ciclo 2027/2028',
    descripcion: 'Vigencia confirmada de las dos plazas anuales ofertadas a través de IB Volunteers Nürnberg para el ciclo 2027/2028.',
    evidencia: 'EV-011 · EV-012',
    nivel: 'A'
  }
];

export const WORK_AREAS = [
  { id: 'rescate', titulo: 'Rescate animal', estado: 'documentado', resumen: 'Atención ante situaciones de abandono, vulnerabilidad o maltrato en Baños de Agua Santa.', evidencia: 'EV-011 · EV-012', nivel: 'A' as const },
  { id: 'recuperacion', titulo: 'Recuperación y atención veterinaria', estado: 'documentado', resumen: 'Cuidados clínicos y postoperatorios hasta la estabilización física de los animales acogidos.', evidencia: 'EV-004 · EV-011', nivel: 'B' as const },
  { id: 'refugio', titulo: 'Refugio y cuidado diario', estado: 'documentado', resumen: 'Operación de un pequeño refugio propio con alimentación, higiene diaria y resguardo seguro.', evidencia: 'EV-004 · EV-011', nivel: 'A' as const },
  { id: 'adopcion', titulo: 'Adopción responsable', estado: 'documentado', resumen: 'Ferias comunitarias («Animal Fest», «Adopta, no compres») y valoración previa de familias postulantes.', evidencia: 'EV-003 · EV-008', nivel: 'A' as const },
  { id: 'esterilizacion', titulo: 'Esterilización', estado: 'pendiente_validacion', resumen: 'Área en consolidación documental: cifras y alcance de campañas pendientes de validación con el equipo.', evidencia: 'Pendiente', nivel: 'D' as const },
  { id: 'educacion', titulo: 'Educación ciudadana', estado: 'documentado', resumen: 'Sensibilización sobre tenencia responsable, convivencia ética y prevención de criaderos clandestinos.', evidencia: 'EV-008 · EV-011', nivel: 'A' as const },
  { id: 'voluntariado', titulo: 'Voluntariado local e internacional', estado: 'documentado', resumen: 'Apoyo comunitario local y oferta de dos plazas anuales en el programa weltwärts junto a IB.', evidencia: 'EV-008 · EV-012', nivel: 'A' as const },
  { id: 'cooperacion', titulo: 'Cooperación institucional', estado: 'documentado', resumen: 'Participación internacional con IB Volunteers Nürnberg y apoyo puntual municipal documentado en abril 2026.', evidencia: 'EV-008 · EV-012', nivel: 'A' as const }
];

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    id: 'edu-tenencia', tema: 'tenencia_responsable',
    titulo: '¿Qué implica la tenencia responsable de animales de compañía?',
    resumen: 'Compromisos diarios de alimentación, salud preventiva, identificación y cuidado durante toda la vida.',
    contenido: [
      'Convivir con un perro o gato supone un compromiso ético de largo plazo: alimento equilibrado, agua limpia, resguardo adecuado al clima de Baños y compañía diaria.',
      'La medicina preventiva (vacunación anual, desparasitación y control veterinario) protege tanto al animal como a la comunidad.'
    ],
    fuentes: ['OMSA — Principios de bienestar animal', 'Ordenanza Municipal de Baños (RO 551, 2021)'],
    requiere_revision_profesional: 'veterinaria'
  },
  {
    id: 'edu-abandono', tema: 'prevencion_abandono',
    titulo: 'Prevención del abandono: decisiones informadas en familia',
    resumen: 'Evaluar tiempo, presupuesto y acuerdos familiares antes de adoptar evita el abandono urbano.',
    contenido: [
      'Gran parte del abandono proviene de decisiones impulsivas sin considerar tiempo, costos veterinarios ni compatibilidad con el hogar.',
      'Adoptar conscientemente construye vínculos estables y duraderos.'
    ],
    fuentes: ['Material educativo preliminar Huella Viva Baños'],
    requiere_revision_profesional: 'ninguna'
  },
  {
    id: 'edu-esterilizacion', tema: 'esterilizacion',
    titulo: 'Esterilización ética y oportuna',
    resumen: 'Medida preventiva esencial para controlar la sobrepoblación y cuidar la salud reproductiva.',
    contenido: [
      'La esterilización practicada por un médico veterinario titulado evita camadas no deseadas y reduce enfermedades reproductivas graves.',
      'La edad óptima debe determinarse siempre con un profesional veterinario habilitado.'
    ],
    fuentes: ['Código Orgánico del Ambiente (Art. 142)'],
    requiere_revision_profesional: 'veterinaria'
  },
  {
    id: 'edu-adopcion', tema: 'adopcion_responsable',
    titulo: 'Adopta, no compres: frente a los criaderos clandestinos',
    resumen: 'Adoptar con evaluación previa salva vidas y desalienta la explotación comercial informal.',
    contenido: [
      'La compra informal suele sostener criaderos sin control sanitario. La adopción evaluada busca el mejor encuentro entre cada animal y su nueva familia.'
    ],
    fuentes: ['Diario La Hora Tungurahua (08/04/2026)'],
    requiere_revision_profesional: 'ninguna'
  },
  {
    id: 'edu-convivencia', tema: 'convivencia_comunitaria',
    titulo: 'Convivencia comunitaria en Baños de Agua Santa',
    resumen: 'Paseos con correa, recolección de desechos y respeto mutuo en espacios públicos y turísticos.',
    contenido: [
      'El manejo responsable en parques y senderos fortalece la convivencia entre vecinos, visitantes y animales.'
    ],
    fuentes: ['Ordenanza Municipal de Baños (RO 551, 2021)'],
    requiere_revision_profesional: 'ninguna'
  },
  {
    id: 'edu-maltrato', tema: 'prevencion_maltrato',
    titulo: 'Prevención del maltrato animal',
    resumen: 'Reconocer el maltrato por acción u omisión y promover la empatía comunitaria.',
    contenido: [
      'El maltrato incluye agresión directa, privación de agua o alimento, encadenamiento permanente, envenenamiento y peleas organizadas.'
    ],
    fuentes: ['COIP Ecuador', 'Ordenanza Municipal de Baños (2021)'],
    requiere_revision_profesional: 'juridica'
  },
  {
    id: 'edu-normativa', tema: 'normativa_vigente',
    titulo: 'Normativa vigente sobre fauna urbana en Baños',
    resumen: 'Resumen informativo de la Ordenanza publicada en el Registro Oficial No. 551 (4 de octubre de 2021).',
    contenido: [
      'La ordenanza cantonal prohíbe el abandono, el envenenamiento y las peleas de perros, y prevé el registro municipal de organizaciones colaboradoras.'
    ],
    fuentes: ['Segundo Suplemento del Registro Oficial No. 551 (04/10/2021)'],
    requiere_revision_profesional: 'juridica'
  },
  {
    id: 'edu-denuncia', tema: 'denuncia',
    titulo: 'Procedimientos institucionales de denuncia',
    resumen: 'Orientación general sobre las autoridades competentes ante maltrato o abandono.',
    contenido: [
      'Las infracciones administrativas corresponden a la autoridad municipal competente y los delitos penales a Fiscalía / Policía Nacional (ECU 911). Los contactos locales exactos se incorporarán tras verificación.'
    ],
    fuentes: ['Ordenanza Municipal (2021) y COIP Ecuador'],
    requiere_revision_profesional: 'juridica'
  }
];

export const COLLABORATION_MODALITIES = [
  { id: 'donaciones', titulo: 'Donaciones económicas', isIntl: false, descripcion: 'Deshabilitado en esta vista previa. Ninguna cuenta bancaria o pasarela se habilitará sin autorización expresa.' },
  { id: 'apadrinamiento', titulo: 'Apadrinamiento', isIntl: false, descripcion: 'Modalidad prevista para sostener mensualmente a un animal del refugio. Pendiente de aprobación institucional.' },
  { id: 'voluntariado', titulo: 'Voluntariado local e internacional', isIntl: true, descripcion: 'Voluntariado local en definición. Voluntariado internacional gestionado externamente por IB Volunteers Nürnberg (weltwärts).' },
  { id: 'alimentos', titulo: 'Alimentos y medicamentos', isIntl: false, descripcion: 'Donaciones en especie de alimento, medicinas e insumos. Puntos de acopio pendientes de confirmación.' },
  { id: 'veterinaria', titulo: 'Colaboración veterinaria', isIntl: false, descripcion: 'Apoyo profesional en consultas, cirugías o tarifas solidarias.' },
  { id: 'empresarial', titulo: 'Cooperación empresarial', isIntl: false, descripcion: 'Alianzas transparentes con comercios y empresas locales.' },
  { id: 'transporte', titulo: 'Transporte solidario', isIntl: false, descripcion: 'Apoyo en traslados a consultas veterinarias o jornadas de adopción.' },
  { id: 'infraestructura', titulo: 'Mejoras de infraestructura', isIntl: false, descripcion: 'Materiales o apoyo técnico para mejorar las áreas de resguardo del refugio.' }
];
