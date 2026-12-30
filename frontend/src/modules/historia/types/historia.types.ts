import { Doctor, Paciente, OdontogramaData } from '../../../shared/types/dental.types';

export type { Doctor, Paciente, OdontogramaData };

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

export interface DiagnosticoDental {
  id: string;
  pacienteId: number;
  codigoCie: string;
  descripcion: string;
  pieza: string;
  fecha: string;
  estado: 'En Tratamiento' | 'Resuelto' | 'En Observación';
}

export interface HistoriaModuleProps {
  pacientes: Paciente[];
  doctors: Doctor[];
  initialTab?: 'odontograma' | 'evoluciones' | 'recetas' | 'diagnosticos' | 'antecedentes';
  selectedPacienteId?: number;
  selectedPacienteIdProp?: number;
  initialOdontoData?: OdontogramaData;
  onSaveOdontograma?: (data: OdontogramaData) => void;
  onOpenOdontograma?: (pacienteId: number) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export type HistoriaTabType =
  | 'odontograma'
  | 'evoluciones'
  | 'recetas'
  | 'diagnosticos'
  | 'antecedentes';

export const INITIAL_EVOLUCIONES: EvolucionClinica[] = [
  {
    id: 'EVO-101',
    pacienteId: 1, // Ana María Quispe
    fecha: '2026-10-24',
    hora: '09:30',
    doctor: 'Dra. Valeria Ríos',
    cop: 'COP 33620',
    motivo: 'Control mensual de aparatología fija (brackets)',
    subjetivo:
      'Paciente refiere ligera molestia los primeros 2 días tras colocación de elásticos intermaxilares. Niega dolor agudo o aftas.',
    objetivo:
      'Arcadas superior e inferior alineadas, arcos 0.016x0.022 NiTi activados. Buena higiene gingival, sin sangrado al sondaje.',
    apreciacion:
      'Maloclusión Clase I en fase de consolidación y cierre de espacios (K07.2). Evolución favorable.',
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
    subjetivo:
      'Paciente refiere desprendimiento accidental de bracket durante la ingesta de alimentos duros.',
    objetivo:
      'Pieza 14 íntegra, sin daño adamantino. Se realiza profilaxis previa y grabado ácido con ácido ortofosfórico al 37%.',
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
    subjetivo:
      'Paciente refiere sensibilidad al frío y empaquetamiento de alimentos en cuadrante superior izquierdo.',
    objetivo:
      'Pieza 26 con cavidad oclusomesial profunda. Pruebas de vitalidad pulpar positivas con respuesta normal no persistente.',
    apreciacion: 'Caries de la dentina (CIE-10: K02.1). Pulpa clínicamente sana.',
    plan: 'Aislamiento absoluto, remoción de caries con fresa carburo, liner ionómero de vidrio y restauración con resina nanoparticulada Filtek A2. Oclusión controlada.',
  },
  {
    id: 'EVO-104',
    pacienteId: 3, // Carlos Ruiz
    fecha: '2026-10-20',
    hora: '10:00',
    doctor: 'Dr. Mateo Paredes',
    cop: 'COP 22941',
    motivo: 'Control postoperatorio de implante oseointegrado pieza 36',
    subjetivo:
      'Paciente refiere evolución asintomática, sin inflamación ni dolor a la palpación.',
    objetivo:
      'Mucosa periimplantaria queratinizada y rosada. Suturas retiradas a los 10 días sin complicaciones.',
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
        indicacion:
          'Enjuagar por 1 minuto y escupir. No ingerir alimentos en los 30 min posteriores.',
      },
    ],
  },
];

export const INITIAL_DIAGNOSTICOS: DiagnosticoDental[] = [
  {
    id: 'DX-1',
    pacienteId: 1,
    codigoCie: 'K07.2',
    descripcion:
      'Anomalías de la relación entre los arcos dentarios (Clase II división 1)',
    pieza: 'Ambas Arcadas',
    fecha: '2026-08-15',
    estado: 'En Tratamiento',
  },
  {
    id: 'DX-2',
    pacienteId: 1,
    codigoCie: 'K05.0',
    descripcion: 'Gingivitis marginal crónica por acumulación de placa bacteriana',
    pieza: 'Sector Anterior',
    fecha: '2026-08-15',
    estado: 'Resuelto',
  },
  {
    id: 'DX-3',
    pacienteId: 2,
    codigoCie: 'K02.1',
    descripcion: 'Caries de la dentina con compromiso oclusomesial',
    pieza: 'Pieza 26',
    fecha: '2026-10-23',
    estado: 'Resuelto',
  },
  {
    id: 'DX-4',
    pacienteId: 3,
    codigoCie: 'K08.1',
    descripcion: 'Pérdida de dientes por accidente o extracción previa',
    pieza: 'Pieza 36',
    fecha: '2026-07-10',
    estado: 'En Tratamiento',
  },
];

