import {
  CaraDental,
  CondicionCara,
  OdontogramaData,
  Paciente,
} from '../../../shared/types/dental.types';

export interface OdontoAuditItem {
  id: string;
  fecha: string;
  hora: string;
  doctor: string;
  cop: string;
  pieza: number;
  tipo: string;
  caras?: string;
  detalle: string;
  accion: 'Diagnóstico' | 'Tratamiento Realizado' | 'Planificado' | 'Modificación' | 'Eliminación' | string;
}

export interface DentalBridge {
  id: string;
  startTooth: number;
  endTooth: number;
  material: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio';
  status: 'Planificado' | 'Realizado';
}

export interface OrthoArchConfig {
  active: boolean;
  bracketType: 'Metálico' | 'Zafiro Estético' | 'Autoligable';
  ligatureColor: string;
  excludedTeeth?: number[];
}

export interface OrthoState {
  superior: OrthoArchConfig;
  inferior: OrthoArchConfig;
}

export interface OdontogramaModuleProps {
  pacientes: Paciente[];
  initialData?: OdontogramaData;
  onSave?: (data: OdontogramaData) => void;
  selectedPacienteId?: number;
  embedded?: boolean;
  hideHero?: boolean;
  hideKpis?: boolean;
  hidePatientPicker?: boolean;
  hideSubTabs?: boolean;
  auditLog?: OdontoAuditItem[];
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export interface TreatmentItem {
  id: string;
  tooth: number;
  toothName: string;
  finding: string;
  category: string;
  treatment: string;
  arancel: number;
  est: 'Pendiente' | 'En curso' | 'Realizado';
}

export type ClinicalTool =
  | 'caries'
  | 'obtur'
  | 'sellante'
  | 'fractura'
  | 'endo'
  | 'corona'
  | 'implante'
  | 'ausente'
  | 'borrar';

export interface ClinicalToolItem {
  id: ClinicalTool;
  label: string;
  color: string;
  category: 'cara' | 'pieza' | 'accion';
  group: string;
  description: string;
}

export interface BocaToothCoord {
  n: number;
  x: number;
  y: number;
  rot: number;
  type: 'molar' | 'canine' | 'incisor';
}

export const TOOTH_NAMES: Record<number, string> = {
  // Cuadrante 1 (Sup. Der)
  18: 'Tercer molar sup. der.',
  17: 'Segundo molar sup. der.',
  16: 'Primer molar sup. der.',
  15: 'Segundo premolar sup. der.',
  14: 'Primer premolar sup. der.',
  13: 'Canino sup. der.',
  12: 'Incisivo lateral sup. der.',
  11: 'Incisivo central sup. der.',
  // Cuadrante 2 (Sup. Izq)
  21: 'Incisivo central sup. izq.',
  22: 'Incisivo lateral sup. izq.',
  23: 'Canino sup. izq.',
  24: 'Primer premolar sup. izq.',
  25: 'Segundo premolar sup. izq.',
  26: 'Primer molar sup. izq.',
  27: 'Segundo molar sup. izq.',
  28: 'Tercer molar sup. izq.',
  // Cuadrante 4 (Inf. Der)
  48: 'Tercer molar inf. der.',
  47: 'Segundo molar inf. der.',
  46: 'Primer molar inf. der.',
  45: 'Segundo premolar inf. der.',
  44: 'Primer premolar inf. der.',
  43: 'Canino inf. der.',
  42: 'Incisivo lateral inf. der.',
  41: 'Incisivo central inf. der.',
  // Cuadrante 3 (Inf. Izq)
  31: 'Incisivo central inf. izq.',
  32: 'Incisivo lateral inf. izq.',
  33: 'Canino inf. izq.',
  34: 'Primer premolar inf. izq.',
  35: 'Segundo premolar inf. izq.',
  36: 'Primer molar inf. izq.',
  37: 'Segundo molar inf. izq.',
  38: 'Tercer molar inf. izq.',
  // Temporales / Deciduos - Superior
  55: 'Segundo molar sup. der. (deciduo)',
  54: 'Primer molar sup. der. (deciduo)',
  53: 'Canino sup. der. (deciduo)',
  52: 'Incisivo lateral sup. der. (deciduo)',
  51: 'Incisivo central sup. der. (deciduo)',
  61: 'Incisivo central sup. izq. (deciduo)',
  62: 'Incisivo lateral sup. izq. (deciduo)',
  63: 'Canino sup. izq. (deciduo)',
  64: 'Primer molar sup. izq. (deciduo)',
  65: 'Segundo molar sup. izq. (deciduo)',
  // Temporales / Deciduos - Inferior
  85: 'Segundo molar inf. der. (deciduo)',
  84: 'Primer molar inf. der. (deciduo)',
  83: 'Canino inf. der. (deciduo)',
  82: 'Incisivo lateral inf. der. (deciduo)',
  81: 'Incisivo central inf. der. (deciduo)',
  71: 'Incisivo central inf. izq. (deciduo)',
  72: 'Incisivo lateral inf. izq. (deciduo)',
  73: 'Canino inf. izq. (deciduo)',
  74: 'Primer molar inf. izq. (deciduo)',
  75: 'Segundo molar inf. izq. (deciduo)',
};

export const FACE_FULL_NAMES: Record<CaraDental, string> = {
  V: 'Vestibular',
  P: 'Palatina',
  L: 'Lingual',
  M: 'Mesial',
  D: 'Distal',
  O: 'Oclusal / Incisal',
};

export const TOOL_GROUPS = [
  'Patologías & Diagnóstico',
  'Restauraciones & Prevención',
  'Procedimientos de Pieza Completa',
  'Acciones Clínicas',
];

export const CLINICAL_TOOLS: ClinicalToolItem[] = [
  { id: 'caries', label: 'Caries Dental', color: '#ef4444', category: 'cara', group: 'Patologías & Diagnóstico', description: 'Patología cariosa activa (Rojo FDI)' },
  { id: 'fractura', label: 'Fractura Dental', color: '#f59e0b', category: 'cara', group: 'Patologías & Diagnóstico', description: 'Fractura de esmalte o cúspide dental (Ámbar)' },
  { id: 'obtur', label: 'Obturación (Resina)', color: '#3b82f6', category: 'cara', group: 'Restauraciones & Prevención', description: 'Restauración con resina compuesta (Azul FDI)' },
  { id: 'sellante', label: 'Sellante Preventivo', color: '#10b981', category: 'cara', group: 'Restauraciones & Prevención', description: 'Sellante de fosas y fisuras fotocurable (Verde FDI)' },
  { id: 'endo', label: 'Endodoncia', color: '#8b5cf6', category: 'pieza', group: 'Procedimientos de Pieza Completa', description: 'Tratamiento de conducto radicular obturado (Morado)' },
  { id: 'corona', label: 'Corona Protésica', color: '#eab308', category: 'pieza', group: 'Procedimientos de Pieza Completa', description: 'Prótesis fija / Corona de zirconio o metal (Dorado)' },
  { id: 'implante', label: 'Implante Dental', color: '#06b6d4', category: 'pieza', group: 'Procedimientos de Pieza Completa', description: 'Perno osteointegrado de titanio (Turquesa)' },
  { id: 'ausente', label: 'Pieza Ausente', color: '#64748b', category: 'pieza', group: 'Procedimientos de Pieza Completa', description: 'Diente no presente / Exodoncia realizada' },
  { id: 'borrar', label: 'Limpiar / Sano', color: '#94a3b8', category: 'accion', group: 'Acciones Clínicas', description: 'Borrar condición y restablecer cara a sana' },
];

export const CONDITION_COLORS: Record<CondicionCara, string> = {
  caries: '#ef4444',
  obtur: '#3b82f6',
  sellante: '#10b981',
  fractura: '#f59e0b',
};

export const DEFAULT_AUDIT_LOGS: OdontoAuditItem[] = [
  {
    id: 'OD-LOG-01',
    fecha: '28/10/2026',
    hora: '11:30',
    doctor: 'Dr. Diego Mendoza',
    cop: 'COP 24510',
    pieza: 16,
    tipo: 'caries',
    detalle: 'Caries de esmalte y dentina activa diagnosticada en caras Oclusal y Distal. Indicada curación con resina compuesta.',
    accion: 'Diagnóstico',
  },
  {
    id: 'OD-LOG-02',
    fecha: '15/10/2026',
    hora: '16:45',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 28145',
    pieza: 26,
    tipo: 'obtur',
    detalle: 'Restauración definitiva con resina nanoparticulada concluida y pulida en Oclusal y Mesial.',
    accion: 'Tratamiento Realizado',
  },
  {
    id: 'OD-LOG-03',
    fecha: '04/09/2026',
    hora: '10:15',
    doctor: 'Dr. Carlos Benítez',
    cop: 'COP 19430',
    pieza: 36,
    tipo: 'endo',
    detalle: 'Tratamiento de conductos radiculares (Endodoncia) multirradicular concluido satisfactoriamente.',
    accion: 'Tratamiento Realizado',
  },
  {
    id: 'OD-LOG-04',
    fecha: '20/08/2026',
    hora: '12:00',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 28145',
    pieza: 46,
    tipo: 'corona',
    detalle: 'Cementación definitiva de corona de porcelana libre de metal sobre muñón colado.',
    accion: 'Tratamiento Realizado',
  },
  {
    id: 'OD-LOG-05',
    fecha: '12/07/2026',
    hora: '09:30',
    doctor: 'Dr. Diego Mendoza',
    cop: 'COP 24510',
    pieza: 18,
    tipo: 'ausente',
    detalle: 'Exodoncia de tercer molar superior derecho por falta de espacio y pericoronaritis recidivante.',
    accion: 'Tratamiento Realizado',
  },
  {
    id: 'OD-LOG-06',
    fecha: '02/06/2026',
    hora: '15:20',
    doctor: 'Dr. Diego Mendoza',
    cop: 'COP 24510',
    pieza: 11,
    tipo: 'fractura',
    detalle: 'Reconstrucción estética de borde incisal por fractura de ángulo mesio-incisal.',
    accion: 'Tratamiento Realizado',
  },
  {
    id: 'OD-LOG-07',
    fecha: '18/05/2026',
    hora: '11:10',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 28145',
    pieza: 47,
    tipo: 'sellante',
    detalle: 'Aplicación de sellante de fosas y fisuras fotocurable en cara oclusal.',
    accion: 'Tratamiento Realizado',
  },
  {
    id: 'OD-LOG-08',
    fecha: '10/04/2026',
    hora: '17:00',
    doctor: 'Dr. Carlos Benítez',
    cop: 'COP 19430',
    pieza: 24,
    tipo: 'implante',
    detalle: 'Colocación de implante de titanio oseointegrado en zona edéntula.',
    accion: 'Tratamiento Realizado',
  },
];

