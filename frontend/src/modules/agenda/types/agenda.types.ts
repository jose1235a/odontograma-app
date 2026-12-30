import { Doctor } from '../../../shared/types/dental.types';

export interface AgendaEvent {
  id: string;
  doctor: string; // Doctor ID (D1, D2, D3, D4, etc.)
  paciente: string;
  hc: string;
  tratamiento: string;
  hora: string;
  duracionMin: number;
  estado: 'Confirmada' | 'Por confirmar' | 'Realizada' | 'Atendida' | 'Cancelada' | 'Programada';
  tipo?: string;
  costo: number;
  box: string;
  fecha: string;
  telefono?: string;
  notas?: string;
  tenantId?: string; // Sede / Clínica asignada (ej. 'TENANT-001', 'TENANT-002')
  sedeNombre?: string;
}

export interface AgendaModuleProps {
  doctors: Doctor[];
  citas?: AgendaEvent[];
  initialDoctorId?: string;
  onUpdateCitas?: (citas: AgendaEvent[]) => void;
  onOpenNewCita: (prefill?: { doctorId?: string; hora?: string; fecha?: string }) => void;
  onEditCita?: (cita: AgendaEvent) => void;
  onOpenPatientFicha?: (pacienteNombre: string) => void;
  onOpenHistoria?: (pacienteNombre: string) => void;
  onOpenCitasModule?: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export type AgendaViewMode = 'matriz' | 'lista' | 'ocupacion';

export const INITIAL_AGENDA_CITAS: AgendaEvent[] = [
  {
    id: 'c1',
    doctor: 'D4',
    paciente: 'Ana María Quispe Rojas',
    hc: 'HC-00412',
    tratamiento: 'Control mensual ortodoncia',
    hora: '09:00',
    duracionMin: 30,
    estado: 'Confirmada',
    costo: 120,
    box: 'Consultorio 04 (Ortodoncia)',
    fecha: '2026-10-24',
    telefono: '987 654 321',
    notas: 'Cambio de arcos estéticos superiores.',
    tenantId: 'TENANT-001',
    sedeNombre: 'Sede Surco',
  },
  {
    id: 'c2',
    doctor: 'D1',
    paciente: 'Juan Pérez López',
    hc: 'HC-00389',
    tratamiento: 'Evaluación y corona sobre implante',
    hora: '09:00',
    duracionMin: 45,
    estado: 'Confirmada',
    costo: 750,
    box: 'Consultorio 01 (Principal)',
    fecha: '2026-10-24',
    telefono: '956 789 012',
    notas: 'Prueba de ajuste oclusal en cerámica.',
    tenantId: 'TENANT-001',
    sedeNombre: 'Sede Surco',
  },
  {
    id: 'c3',
    doctor: 'D2',
    paciente: 'Rosa Huamán Díaz',
    hc: 'HC-00215',
    tratamiento: 'Obturación con resina compuesta',
    hora: '10:00',
    duracionMin: 60,
    estado: 'Confirmada',
    costo: 220,
    box: 'Consultorio 02',
    fecha: '2026-10-24',
    telefono: '912 345 678',
    notas: 'Pieza 24 cara ocluso-mesial.',
    tenantId: 'TENANT-002',
    sedeNombre: 'Sede Miraflores',
  },
  {
    id: 'c4',
    doctor: 'D3',
    paciente: 'Carlos Ruiz Huamán',
    hc: 'HC-00108',
    tratamiento: 'Endodoncia multirradicular pieza 16',
    hora: '10:00',
    duracionMin: 90,
    estado: 'Por confirmar',
    costo: 620,
    box: 'Consultorio 03',
    fecha: '2026-10-24',
    telefono: '945 678 123',
    notas: 'Segunda sesión: conductometría y obturación final.',
    tenantId: 'TENANT-003',
    sedeNombre: 'Sede San Isidro',
  },
  {
    id: 'c5',
    doctor: 'D1',
    paciente: 'Lucía Fernández Ramos',
    hc: 'HC-00631',
    tratamiento: 'Rehabilitación y profilaxis ultrasónica',
    hora: '11:00',
    duracionMin: 45,
    estado: 'Realizada',
    costo: 180,
    box: 'Consultorio 01 (Principal)',
    fecha: '2026-10-24',
    telefono: '967 890 123',
    notas: 'Destartraje supragingival completo concluido.',
    tenantId: 'TENANT-001',
    sedeNombre: 'Sede Surco',
  },
  {
    id: 'c6',
    doctor: 'D2',
    paciente: 'Pedro Sánchez Flores',
    hc: 'HC-00523',
    tratamiento: 'Consulta clínica y diagnóstico integral',
    hora: '12:00',
    duracionMin: 30,
    estado: 'Confirmada',
    costo: 60,
    box: 'Consultorio 02',
    fecha: '2026-10-24',
    telefono: '978 901 234',
    notas: 'Presupuesto de prótesis removible entregado.',
    tenantId: 'TENANT-002',
    sedeNombre: 'Sede Miraflores',
  },
  {
    id: 'c7',
    doctor: 'D4',
    paciente: 'Marco Díaz Vargas',
    hc: 'HC-00702',
    tratamiento: 'Instalación de brackets metálicos',
    hora: '14:00',
    duracionMin: 90,
    estado: 'Confirmada',
    costo: 1800,
    box: 'Consultorio 04 (Ortodoncia)',
    fecha: '2026-10-24',
    telefono: '981 223 344',
    notas: 'Cementación de brackets Roth 0.22.',
    tenantId: 'TENANT-001',
    sedeNombre: 'Sede Surco',
  },
  {
    id: 'c8',
    doctor: 'D3',
    paciente: 'Valeria Mendoza Soto',
    hc: 'HC-00344',
    tratamiento: 'Control pulpar y radiografía periapical',
    hora: '15:00',
    duracionMin: 30,
    estado: 'Por confirmar',
    costo: 150,
    box: 'Consultorio 03',
    fecha: '2026-10-24',
    telefono: '976 554 321',
    notas: 'Verificar evolución asintomática.',
    tenantId: 'TENANT-003',
    sedeNombre: 'Sede San Isidro',
  },
  {
    id: 'c9',
    doctor: 'D1',
    paciente: 'Mateo Quispe Vera',
    hc: 'HC-00819',
    tratamiento: 'Profilaxis pediátrica y flúor gel',
    hora: '16:00',
    duracionMin: 40,
    estado: 'Confirmada',
    costo: 120,
    box: 'Consultorio 01 (Principal)',
    fecha: '2026-10-24',
    telefono: '965 432 109',
    notas: 'Aplicación tópica de flúor fosfato acidulado.',
    tenantId: 'TENANT-001',
    sedeNombre: 'Sede Surco',
  },
  {
    id: 'c10',
    doctor: 'D5',
    paciente: 'Gabriel Alarcón',
    hc: 'HC-00912',
    tratamiento: 'Colocación de implante de titanio',
    hora: '11:00',
    duracionMin: 90,
    estado: 'Confirmada',
    costo: 2600,
    box: 'Consultorio Quirúrgico 1',
    fecha: '2026-10-24',
    telefono: '988 776 655',
    notas: 'Cirugía guiada sector posterior 3.6.',
    tenantId: 'TENANT-001',
    sedeNombre: 'Sede Surco',
  },
  {
    id: 'c11',
    doctor: 'D2',
    paciente: 'Camila Soto Ibáñez',
    hc: 'HC-00950',
    tratamiento: 'Blanqueamiento dental LED en sillón',
    hora: '14:30',
    duracionMin: 60,
    estado: 'Confirmada',
    costo: 450,
    box: 'Consultorio 01 (Principal)',
    fecha: '2026-10-24',
    telefono: '977 112 233',
    notas: 'Aplicación de gel peróxido de hidrógeno al 35%.',
    tenantId: 'TENANT-002',
    sedeNombre: 'Sede Miraflores',
  },
  {
    id: 'c12',
    doctor: 'D1',
    paciente: 'Andrés Navarro Ruiz',
    hc: 'HC-00951',
    tratamiento: 'Diseño de Sonrisa & Carillas Digitales',
    hora: '16:00',
    duracionMin: 45,
    estado: 'Confirmada',
    costo: 850,
    box: 'Consultorio 02',
    fecha: '2026-10-24',
    telefono: '977 445 566',
    notas: 'Escaneo intraoral 3D para mock-up estético.',
    tenantId: 'TENANT-002',
    sedeNombre: 'Sede Miraflores',
  },
  {
    id: 'c13',
    doctor: 'D3',
    paciente: 'Daniela Morales Vega',
    hc: 'HC-00960',
    tratamiento: 'Ajuste Oclusal y Placa Miorrelajante',
    hora: '11:30',
    duracionMin: 45,
    estado: 'Confirmada',
    costo: 320,
    box: 'Consultorio 01',
    fecha: '2026-10-24',
    telefono: '966 889 900',
    notas: 'Entrega y calibración de férula oclusal nocturna.',
    tenantId: 'TENANT-003',
    sedeNombre: 'Sede San Isidro',
  },
  {
    id: 'c14',
    doctor: 'D4',
    paciente: 'Esteban Quispe Méndez',
    hc: 'HC-00970',
    tratamiento: 'Pulpotomía y corona estética pediátrica',
    hora: '10:00',
    duracionMin: 50,
    estado: 'Confirmada',
    costo: 180,
    box: 'Consultorio 01',
    fecha: '2026-10-24',
    telefono: '955 667 788',
    notas: 'Atención odontopediátrica bajo técnica de manejo conductual.',
    tenantId: 'TENANT-004',
    sedeNombre: 'Sede Los Olivos',
  },
  {
    id: 'c15',
    doctor: 'D2',
    paciente: 'Marina Salazar Peña',
    hc: 'HC-00971',
    tratamiento: 'Destartraje e higiene ultrasónica integral',
    hora: '15:00',
    duracionMin: 40,
    estado: 'Por confirmar',
    costo: 120,
    box: 'Consultorio 02',
    fecha: '2026-10-24',
    telefono: '955 112 233',
    notas: 'Paciente derivado para profilaxis general y fluorización.',
    tenantId: 'TENANT-004',
    sedeNombre: 'Sede Los Olivos',
  },
];

export const HORAS_JORNADA = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
];

export const getBadgeType = (estado: AgendaEvent['estado']): 'ok' | 'warn' | 'info' | 'danger' => {
  switch (estado) {
    case 'Realizada':
    case 'Atendida':
      return 'ok';
    case 'Confirmada':
      return 'info';
    case 'Por confirmar':
      return 'warn';
    case 'Cancelada':
      return 'danger';
    default:
      return 'info';
  }
};

