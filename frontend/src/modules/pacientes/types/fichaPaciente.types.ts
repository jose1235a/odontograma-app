import {
  Paciente,
  Doctor,
} from '../../../shared/types/dental.types';
export { INITIAL_CONSENTIMIENTOS } from '../../../shared/data/mockData';

export interface EvolucionClinica {
  id: string;
  pacienteId: number;
  fecha: string;
  hora: string;
  doctor: string;
  cop: string;
  motivo: string;
  subjetivo: string;
  objetivo: string;
  apreciacion: string;
  plan: string;
}

export interface RecetaItem {
  nombre: string;
  dosis: string;
  frecuencia: string;
  duracion: string;
  indicacion: string;
}

export interface RecetaMedica {
  id: string;
  folio?: string;
  pacienteId: number;
  fecha: string;
  doctor: string;
  cop: string;
  items: RecetaItem[];
}

export interface SesionEjecucion {
  id: string;
  num: number;
  fecha: string;
  hora?: string;
  duracionMin?: number;
  doctor?: string;
  box?: string;
  obs: string;
  estado: 'realizada' | 'pendiente';
}

export interface ArchivoExpediente {
  id: string;
  nombre: string;
  categoria: 'Radiografía' | 'Fotografía Clínica' | 'Consentimiento & Legal' | 'Laboratorio Dental' | 'Otros';
  tipo: 'image' | 'pdf' | 'doc';
  peso: string;
  fecha: string;
  doctor: string;
}

export interface OdontoFindingSummary {
  pieza: number;
  nombre: string;
  diagnostico: string;
  tipoCondicion: string;
  caras: string;
  tratamiento: string;
  costo: number;
  estado: 'Pendiente' | 'En curso' | 'Realizado';
}

export interface OdontoAuditItem {
  id: string;
  fecha: string;
  hora: string;
  doctor: string;
  cop: string;
  pieza: number;
  tipo: 'caries' | 'obtur' | 'endo' | 'corona' | 'implante' | 'ausente' | 'sellante' | 'fractura';
  caras?: string;
  detalle: string;
  accion: 'Diagnóstico' | 'Tratamiento Realizado' | 'Planificado';
}

export interface PlantillaConsentimiento {
  titulo: string;
  desc: string;
}

export interface FichaPacientePageProps {
  paciente: Paciente;
  doctors?: Doctor[];
  initialTab?:
    | 'citas'
    | 'historia'
    | 'odonto'
    | 'trat'
    | 'evoluciones'
    | 'recetas'
    | 'pagos'
    | 'datos'
    | 'archivos'
    | 'consentimientos'
    | 'diagnosticos';
  onBack: () => void;
  onOpenHistoria?: (pacienteId: number) => void;
  onOpenOdontograma?: (pacienteId: number) => void;
  onEditPaciente?: (paciente: Paciente) => void;
  onScheduleCita?: (pacienteNom: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
  onConsumirInsumos?: (tratamientoId: string, tratamientoNombre: string) => void;
}

export type FichaTabType =
  | 'citas'
  | 'historia'
  | 'trat'
  | 'evoluciones'
  | 'recetas'
  | 'pagos'
  | 'archivos'
  | 'consentimientos'
  | 'diagnosticos';

export const AVATAR_COLORS = ['avatar-blue', 'avatar-emerald', 'avatar-purple', 'avatar-teal', 'avatar-amber'];
export const getAvatarClass = (id: number) => AVATAR_COLORS[id % AVATAR_COLORS.length];

export const INITIAL_EVOLUCIONES: EvolucionClinica[] = [
  {
    id: 'EVO-101',
    pacienteId: 1, // Ana María Quispe
    fecha: '2026-10-24',
    hora: '09:30',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 33620',
    motivo: 'Control mensual de aparatología fija (brackets)',
    subjetivo: 'Paciente refiere ligera molestia los primeros 2 días tras colocación de elásticos intermaxilares. Niega dolor agudo o aftas.',
    objetivo: 'Arcadas superior e inferior alineadas, arcos 0.016x0.022 NiTi activados. Buena higiene gingival, sin sangrado al sondaje.',
    apreciacion: 'Maloclusión Clase I en fase de consolidación y cierre de espacios (K07.2). Evolución favorable.',
    plan: 'Cambio de módulos elásticos en sector posterior. Próximo control en 4 semanas para iniciar fase de finalización.',
  },
  {
    id: 'EVO-102',
    pacienteId: 1,
    fecha: '2026-09-18',
    hora: '16:45',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 33620',
    motivo: 'Recementado de bracket desprendido en pieza 14',
    subjetivo: 'Paciente refiere desprendimiento accidental de bracket durante la ingesta de alimentos duros.',
    objetivo: 'Pieza 14 íntegra, sin daño adamantino. Se realiza profilaxis previa y grabado ácido con ácido ortofosfórico al 37%.',
    apreciacion: 'Mantenimiento de aparatología fija.',
    plan: 'Recementado de bracket metálico Roth con resina fotopolimerizable. Se refuerzan pautas de dieta blanda.',
  },
  {
    id: 'EVO-103',
    pacienteId: 2, // Rosa Huamán
    fecha: '2026-10-23',
    hora: '11:15',
    doctor: 'Dr. Diego Mendoza',
    cop: 'COP 24510',
    motivo: 'Obturación estética en molar superior izquierdo',
    subjetivo: 'Paciente refiere sensibilidad al frío y empaquetamiento de alimentos en cuadrante superior izquierdo.',
    objetivo: 'Pieza 26 con cavidad oclusomesial profunda. Pruebas de vitalidad pulpar positivas con respuesta normal no persistente.',
    apreciacion: 'Caries de la dentina (CIE-10: K02.1). Pulpa clínicamente sana.',
    plan: 'Aislamiento absoluto, remoción de caries con fresa carburo, liner ionómero de vidrio y restauración con resina nanoparticulada Filtek A2.',
  },
  {
    id: 'EVO-104',
    pacienteId: 3, // Carlos Ruiz
    fecha: '2026-10-20',
    hora: '10:00',
    doctor: 'Dr. Mateo Paredes',
    cop: 'COP 22941',
    motivo: 'Control postoperatorio de implante oseointegrado pieza 36',
    subjetivo: 'Paciente refiere evolución asintomática, sin inflamación ni dolor a la palpación.',
    objetivo: 'Mucosa periimplantaria queratinizada y rosada. Suturas retiradas a los 10 días sin complicaciones.',
    apreciacion: 'Fase de oseointegración en curso (3 meses postquirúrgico).',
    plan: 'Control radiográfico periapical para evaluar nivel óseo marginal. Cita en 60 días para toma de impresión definitiva.',
  },
];

export const INITIAL_RECETAS: RecetaMedica[] = [
  {
    id: 'REC-001',
    pacienteId: 1,
    fecha: '2026-10-24',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 33620',
    items: [
      {
        nombre: 'Ketorolaco Trometamina 10mg',
        dosis: '1 tableta sublingual',
        frecuencia: 'Cada 8 horas (en caso de dolor post-ajuste)',
        duracion: 'Por 2 días',
        indicacion: 'Tomar únicamente si hay dolor moderado a la masticación.',
      },
      {
        nombre: 'Cera para ortodoncia dental',
        dosis: 'Aplicación tópica',
        frecuencia: 'Según necesidad sobre brackets que rocen',
        duracion: 'Uso continuo',
        indicacion: 'Colocar una bolita sobre el bracket que cause molestia.',
      },
    ],
  },
  {
    id: 'REC-002',
    pacienteId: 2,
    fecha: '2026-10-23',
    doctor: 'Dr. Diego Mendoza',
    cop: 'COP 24510',
    items: [
      {
        nombre: 'Ibuprofeno 400mg',
        dosis: '1 tableta oral',
        frecuencia: 'Cada 8 horas',
        duracion: 'Por 3 días',
        indicacion: 'Tomar después de los alimentos.',
      },
      {
        nombre: 'Clorhexidina 0.12% enjuagatorio bucal',
        dosis: '15 ml sin diluir',
        frecuencia: '2 veces al día (mañana y noche tras el cepillado)',
        duracion: 'Por 7 días',
        indicacion: 'Enjuagar por 1 minuto y escupir. No ingerir alimentos en los 30 min posteriores.',
      },
    ],
  },
];

export const INITIAL_ARCHIVOS: ArchivoExpediente[] = [
  {
    id: 'arch-1',
    nombre: 'Radiografía Panorámica Digital (Pre-Tratamiento).jpg',
    categoria: 'Radiografía',
    tipo: 'image',
    peso: '3.4 MB',
    fecha: '15/08/2026',
    doctor: 'Dr. Diego Mendoza',
  },
  {
    id: 'arch-2',
    nombre: 'Consentimiento Informado - Ortodoncia Fija y Retracción.pdf',
    categoria: 'Consentimiento & Legal',
    tipo: 'pdf',
    peso: '820 KB',
    fecha: '15/08/2026',
    doctor: 'Dra. Valeria Ríos',
  },
  {
    id: 'arch-3',
    nombre: 'Fotografía Intraoral - Oclusión y Arcada Superior.png',
    categoria: 'Fotografía Clínica',
    tipo: 'image',
    peso: '4.2 MB',
    fecha: '18/09/2026',
    doctor: 'Dra. Valeria Ríos',
  },
  {
    id: 'arch-4',
    nombre: 'Estudio Cefalométrico Digital Ricketts y Steiner.pdf',
    categoria: 'Radiografía',
    tipo: 'pdf',
    peso: '2.1 MB',
    fecha: '15/08/2026',
    doctor: 'Dra. Valeria Ríos',
  },
  {
    id: 'arch-5',
    nombre: 'Orden de Laboratorio Dental - Férula de Contención.pdf',
    categoria: 'Laboratorio Dental',
    tipo: 'pdf',
    peso: '640 KB',
    fecha: '24/10/2026',
    doctor: 'Dr. Diego Mendoza',
  },
];

export const INITIAL_ODONTO_AUDIT: OdontoAuditItem[] = [
  {
    id: 'OD-LOG-01',
    fecha: '28/10/2026',
    hora: '11:30',
    doctor: 'Dr. Diego Mendoza',
    cop: 'COP 24510',
    pieza: 16,
    tipo: 'caries',
    caras: 'Oclusal, Distal',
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
    caras: 'Oclusal, Mesial',
    detalle: 'Restauración definitiva con resina nanoparticulada concluida y pulida. Oclusión verificada con papel articular.',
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
];

export const PLANTILLAS_CONSENTIMIENTO: PlantillaConsentimiento[] = [
  {
    titulo: 'Consentimiento para Cirugía y Procedimientos Periodontales',
    desc: 'Autorización para raspado y alisado radicular con anestesia infiltrativa local y profilaxis profunda.',
  },
  {
    titulo: 'Consentimiento para Exodoncia y Cirugía Oral',
    desc: 'Autorización para extracción dental con anestesia local, advertencia de riesgos de inflamación y cuidados postoperatorios.',
  },
  {
    titulo: 'Consentimiento para Tratamiento de Endodoncia y Terapia Pulpar',
    desc: 'Autorización informada para apertura cameral, biomecánica rotatoria, desinfección y sellado radicular tridimensional.',
  },
  {
    titulo: 'Consentimiento para Tratamiento de Ortodoncia Correctiva',
    desc: 'Aceptación de colocación de aparatología fija, brackets, pautas de higiene y controles mensuales.',
  },
  {
    titulo: 'Consentimiento para Implantes Dentales de Titanio',
    desc: 'Procedimiento de colocación de implante óseo integrado y fases protésicas posteriores.',
  },
  {
    titulo: 'Consentimiento para Aclaramiento Dental y Estética',
    desc: 'Autorización para aclaramiento en consultorio, reconociendo posibilidad de sensibilidad transitoria.',
  },
];

