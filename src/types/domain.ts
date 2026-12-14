export type Locale = 'es' | 'en' | 'de';
export type VerificationLevel = 'A' | 'B' | 'C' | 'D';

export type AnimalStatus =
  | 'en_recuperacion'
  | 'disponible_adopcion'
  | 'en_proceso_adopcion'
  | 'adoptado'
  | 'bajo_cuidado_permanente';

export interface SyntheticAnimal {
  id: string;
  nombre: string;
  especie: 'perro' | 'gato' | 'otro';
  sexo: 'macho' | 'hembra' | 'no_especificado';
  edad_aproximada: string;
  tamano: 'pequeno' | 'mediano' | 'grande';
  personalidad: string;
  historia: string;
  estado_salud: string;
  esterilizado: boolean;
  vacunado: boolean;
  compatibilidad_animales: string;
  estado_adopcion: AnimalStatus;
  fotografia_preview?: string;
}

export interface SyntheticStory {
  id: string;
  titulo: string;
  resumen: string;
  relato: string;
  fecha_hecho: string;
  etiqueta_estado: 'rescate' | 'recuperacion' | 'adopcion_confirmada';
}

export interface SyntheticMovement {
  id: string;
  tipo: 'ingreso' | 'gasto' | 'donacion_especie';
  periodo: string;
  categoria: string;
  monto_usd: number;
  descripcion: string;
}

export interface SyntheticReport {
  id: string;
  periodo: string;
  titulo: string;
  ingresos_usd: number;
  gastos_usd: number;
  gastos_por_categoria: Record<string, number>;
  donaciones_especie_resumen: string;
  animales_simulados: number;
  esterilizaciones_simuladas: number;
  adopciones_simuladas: number;
}

export interface PreviewSimState {
  animales: SyntheticAnimal[];
  historias: SyntheticStory[];
  movimientos: SyntheticMovement[];
  informes: SyntheticReport[];
}

export interface TimelineEvent {
  id: string;
  fecha: string;
  titulo: string;
  descripcion: string;
  evidencia: string;
  nivel: VerificationLevel;
  es_contexto?: boolean;
  nota_metodologica?: string;
}

export interface EducationArticle {
  id: string;
  tema:
    | 'tenencia_responsable'
    | 'prevencion_abandono'
    | 'esterilizacion'
    | 'adopcion_responsable'
    | 'convivencia_comunitaria'
    | 'prevencion_maltrato'
    | 'normativa_vigente'
    | 'denuncia';
  titulo: string;
  resumen: string;
  contenido: string[];
  fuentes: string[];
  requiere_revision_profesional: 'veterinaria' | 'juridica' | 'ninguna';
}
