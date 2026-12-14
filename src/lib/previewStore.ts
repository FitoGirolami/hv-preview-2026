import type {
  AnimalStatus,
  PreviewSimState,
  SyntheticAnimal,
  SyntheticMovement,
  SyntheticReport
} from '../types/domain';

const SESSION_KEY = 'hv_preview_2026_synthetic_sim_v1';

export function createInitialPreviewState(): PreviewSimState {
  return {
    animales: [
      {
        id: 'SIM-ANI-01',
        nombre: 'Ejemplo ilustrativo: «Nube»',
        especie: 'perro',
        sexo: 'hembra',
        edad_aproximada: '2 años (dato ilustrativo)',
        tamano: 'mediano',
        personalidad: 'Tranquila, curiosa y afectuosa. Ejemplo visual de cómo lucirá una ficha aprobada.',
        historia: 'EJEMPLO ILUSTRATIVO (NO ES UN CASO REAL): Muestra cómo se presentará la historia, salud y compatibilidad de cada animal real una vez validado por Huella Viva.',
        estado_salud: 'Recuperada (ejemplo)',
        esterilizado: true,
        vacunado: true,
        compatibilidad_animales: 'Convive bien con otros perros (ejemplo)',
        estado_adopcion: 'disponible_adopcion',
        fotografia_preview: './assets/illustrative/animal_nube_ilustrativo.webp'
      },
      {
        id: 'SIM-ANI-02',
        nombre: 'Ejemplo ilustrativo: «Sol»',
        especie: 'perro',
        sexo: 'macho',
        edad_aproximada: '8 meses (dato ilustrativo)',
        tamano: 'pequeno',
        personalidad: 'Juguetón y sociable. Ejemplo visual de cachorro en proceso de recuperación.',
        historia: 'EJEMPLO ILUSTRATIVO (NO ES UN CASO REAL): Ilustra la diferencia entre un animal «En recuperación» y uno «Disponible para adopción».',
        estado_salud: 'En observación veterinaria (ejemplo)',
        esterilizado: false,
        vacunado: true,
        compatibilidad_animales: 'En socialización (ejemplo)',
        estado_adopcion: 'en_recuperacion',
        fotografia_preview: './assets/illustrative/animal_sol_ilustrativo.webp'
      },
      {
        id: 'SIM-ANI-03',
        nombre: 'Ejemplo ilustrativo: «Brisa»',
        especie: 'gato',
        sexo: 'hembra',
        edad_aproximada: '1 año (dato ilustrativo)',
        tamano: 'pequeno',
        personalidad: 'Serena y hogareña. Ejemplo visual para probar el filtro por especie.',
        historia: 'EJEMPLO ILUSTRATIVO (NO ES UN CASO REAL): Permite explorar filtros y fichas completas antes de cargar el censo real de Huella Viva.',
        estado_salud: 'Sana (ejemplo)',
        esterilizado: true,
        vacunado: true,
        compatibilidad_animales: 'Apta para hogares tranquilos (ejemplo)',
        estado_adopcion: 'disponible_adopcion',
        fotografia_preview: './assets/illustrative/animal_brisa_ilustrativo.webp'
      }
    ],
    historias: [
      {
        id: 'SIM-HIS-01',
        titulo: 'Ejemplo ilustrativo: De la recuperación a un hogar responsable',
        resumen: 'EJEMPLO ILUSTRATIVO (NO ES UN CASO REAL): Muestra el tono editorial cálido y respetuoso para compartir rescates reales una vez autorizados.',
        relato: 'Este relato sintético ilustra cómo la sección «Historias que dejan huella» destacará el cuidado veterinario, la paciencia diaria del equipo y las adopciones responsables, evitando siempre imágenes explícitas de sufrimiento animal.',
        fecha_hecho: '2026-11-01',
        etiqueta_estado: 'adopcion_confirmada'
      },
      {
        id: 'SIM-HIS-02',
        titulo: 'Ejemplo ilustrativo: Rehabilitación con paciencia en el refugio',
        resumen: 'EJEMPLO ILUSTRATIVO (NO ES UN CASO REAL): Demuestra cómo se documentará el proceso de recuperación clínica.',
        relato: 'Ninguna historia real será publicada en el sitio definitivo hasta contar con validación del equipo de Huella Viva y fotografías expresamente autorizadas.',
        fecha_hecho: '2026-10-15',
        etiqueta_estado: 'recuperacion'
      }
    ],
    movimientos: [
      { id: 'SIM-MOV-01', tipo: 'ingreso', periodo: '2026-11', categoria: 'donaciones_particulares', monto_usd: 450, descripcion: 'Ejemplo ilustrativo: aportes agrupados (cifra ficticia)' },
      { id: 'SIM-MOV-02', tipo: 'gasto', periodo: '2026-11', categoria: 'veterinaria', monto_usd: 215, descripcion: 'Ejemplo ilustrativo: atención clínica y medicinas (cifra ficticia)' },
      { id: 'SIM-MOV-03', tipo: 'gasto', periodo: '2026-11', categoria: 'alimentacion', monto_usd: 130, descripcion: 'Ejemplo ilustrativo: alimento balanceado (cifra ficticia)' },
      { id: 'SIM-MOV-04', tipo: 'gasto', periodo: '2026-11', categoria: 'refugio_higiene', monto_usd: 65, descripcion: 'Ejemplo ilustrativo: insumos de limpieza (cifra ficticia)' }
    ],
    informes: [
      {
        id: 'SIM-INF-202611',
        periodo: '2026-11',
        titulo: 'Informe ilustrativo de demostración (cifras ficticias)',
        ingresos_usd: 450,
        gastos_usd: 410,
        gastos_por_categoria: { veterinaria: 215, alimentacion: 130, refugio_higiene: 65 },
        donaciones_especie_resumen: 'Ejemplo ilustrativo: sacos de alimento y cobijas (no corresponde a registros reales).',
        animales_simulados: 3,
        esterilizaciones_simuladas: 2,
        adopciones_simuladas: 0
      }
    ]
  };
}

export function loadPreviewState(): PreviewSimState {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return createInitialPreviewState();
    const parsed = JSON.parse(raw) as PreviewSimState;
    if (!parsed || !Array.isArray(parsed.animales)) return createInitialPreviewState();
    return parsed;
  } catch {
    return createInitialPreviewState();
  }
}

export function savePreviewState(state: PreviewSimState): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
  } catch {
    // Fallback en modo privado estricto
  }
}

export function resetPreviewState(): PreviewSimState {
  const fresh = createInitialPreviewState();
  savePreviewState(fresh);
  return fresh;
}

export function simAddAnimal(input: Omit<SyntheticAnimal, 'id'>): PreviewSimState {
  const st = loadPreviewState();
  st.animales.unshift({
    ...input,
    id: `SIM-${Date.now().toString().slice(-5)}`,
    nombre: input.nombre.startsWith('Ejemplo') ? input.nombre : `Ejemplo simulado: «${input.nombre}»`
  });
  savePreviewState(st);
  return st;
}

export function simUpdateAnimalStatus(id: string, estado: AnimalStatus): PreviewSimState {
  const st = loadPreviewState();
  const target = st.animales.find((a) => a.id === id);
  if (target) target.estado_adopcion = estado;
  savePreviewState(st);
  return st;
}

export function simAddMovement(input: Omit<SyntheticMovement, 'id'>): PreviewSimState {
  const st = loadPreviewState();
  st.movimientos.unshift({
    ...input,
    id: `SIM-MOV-${Date.now().toString().slice(-5)}`
  });
  savePreviewState(st);
  return st;
}

export function simGenerateMonthlyReport(periodo: string): PreviewSimState {
  const st = loadPreviewState();
  const entries = st.movimientos.filter((m) => m.periodo === periodo);
  const ingresos = entries.filter((m) => m.tipo === 'ingreso').reduce((s, m) => s + m.monto_usd, 0);
  const gastosList = entries.filter((m) => m.tipo === 'gasto');
  const gastos = gastosList.reduce((s, m) => s + m.monto_usd, 0);
  const cats: Record<string, number> = {};
  for (const g of gastosList) {
    cats[g.categoria] = (cats[g.categoria] ?? 0) + g.monto_usd;
  }
  const especie = entries
    .filter((m) => m.tipo === 'donacion_especie')
    .map((m) => m.descripcion)
    .join('; ');

  const rep: SyntheticReport = {
    id: `SIM-INF-${periodo.replace('-', '')}`,
    periodo,
    titulo: `Informe simulado ${periodo} (datos ilustrativos temporales)`,
    ingresos_usd: Number(ingresos.toFixed(2)),
    gastos_usd: Number(gastos.toFixed(2)),
    gastos_por_categoria: cats,
    donaciones_especie_resumen: especie || 'Sin donaciones en especie simuladas en este período.',
    animales_simulados: st.animales.length,
    esterilizaciones_simuladas: st.animales.filter((a) => a.esterilizado).length,
    adopciones_simuladas: st.animales.filter((a) => a.estado_adopcion === 'adoptado').length
  };
  st.informes = st.informes.filter((r) => r.periodo !== periodo);
  st.informes.unshift(rep);
  savePreviewState(st);
  return st;
}
