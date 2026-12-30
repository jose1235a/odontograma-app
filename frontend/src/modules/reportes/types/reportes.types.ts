import { Doctor, Paciente, ReporteItem } from '../../../shared/types/dental.types';

export interface ReportesModuleProps {
  doctors: Doctor[];
  reportes: ReporteItem[];
  pacientes?: Paciente[];
  onNavigate?: (view: any) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export type ReportesTab = 'transacciones' | 'sunat' | 'deudores' | 'comisiones';
export type DatePreset = 'todo' | 'hoy' | 'esta-semana' | 'semana-ant' | 'este-mes' | 'mes-ant';

export interface DebtorRecord {
  id: number;
  nombre: string;
  doc: string;
  tel: string;
  tratamiento: string;
  presupuestoTotal: number;
  abonoAcumulado: number;
  saldoPendiente: number;
  porcentajeCubierto: number;
  diasAtraso: number;
  nivel: 'al-dia' | 'por-vencer' | 'moroso';
}

export interface ComisionItem {
  id: string;
  nombre: string;
  cop: string;
  esp: string;
  atencionesCount: number;
  produccionBruta: number;
  pctComision: number;
  comisionNeta: number;
  estado: string;
}

export const INITIAL_DEBTORS: DebtorRecord[] = [
  {
    id: 1,
    nombre: 'Ana María Quispe Rojas',
    doc: '72345678',
    tel: '+51 987 654 321',
    tratamiento: 'Rehabilitación Oral con Implante Unitario',
    presupuestoTotal: 1350.0,
    abonoAcumulado: 720.0,
    saldoPendiente: 630.0,
    porcentajeCubierto: 53.3,
    diasAtraso: 12,
    nivel: 'al-dia',
  },
  {
    id: 2,
    nombre: 'Carlos Benavides Zúñiga',
    doc: '43928172',
    tel: '+51 992 118 420',
    tratamiento: 'Implante Straumann & Corona Circonio',
    presupuestoTotal: 2800.0,
    abonoAcumulado: 1600.0,
    saldoPendiente: 1200.0,
    porcentajeCubierto: 57.1,
    diasAtraso: 24,
    nivel: 'por-vencer',
  },
  {
    id: 3,
    nombre: 'Marco Antonio Rivas',
    doc: '09871234',
    tel: '+51 940 332 119',
    tratamiento: 'Ortodoncia Invisible con Alineadores (Fase 1)',
    presupuestoTotal: 1850.0,
    abonoAcumulado: 600.0,
    saldoPendiente: 1250.0,
    porcentajeCubierto: 32.4,
    diasAtraso: 42,
    nivel: 'moroso',
  },
  {
    id: 4,
    nombre: 'Sofía Carranza Paredes',
    doc: '71928340',
    tel: '+51 915 882 103',
    tratamiento: 'Endodoncia Molar & Perno de Fibra',
    presupuestoTotal: 950.0,
    abonoAcumulado: 300.0,
    saldoPendiente: 650.0,
    porcentajeCubierto: 31.6,
    diasAtraso: 35,
    nivel: 'moroso',
  },
  {
    id: 5,
    nombre: 'Fernando Alva Moreno',
    doc: '45819203',
    tel: '+51 977 441 205',
    tratamiento: 'Periodoncia y Curetaje Cuadrantes',
    presupuestoTotal: 620.0,
    abonoAcumulado: 120.0,
    saldoPendiente: 500.0,
    porcentajeCubierto: 19.4,
    diasAtraso: 18,
    nivel: 'por-vencer',
  },
  {
    id: 6,
    nombre: 'Lucía Méndez Gálvez',
    doc: '10928374',
    tel: '+51 963 881 772',
    tratamiento: 'Blanqueamiento Led & Carillas de Resina',
    presupuestoTotal: 450.0,
    abonoAcumulado: 450.0,
    saldoPendiente: 0.0,
    porcentajeCubierto: 100.0,
    diasAtraso: 0,
    nivel: 'al-dia',
  },
  {
    id: 7,
    nombre: 'Patricia Ramos Gil',
    doc: '42819034',
    tel: '+51 971 223 445',
    tratamiento: 'Diseño de Sonrisa & Carillas Emax',
    presupuestoTotal: 3200.0,
    abonoAcumulado: 1800.0,
    saldoPendiente: 1400.0,
    porcentajeCubierto: 56.3,
    diasAtraso: 15,
    nivel: 'por-vencer',
  },
  {
    id: 8,
    nombre: 'Javier Morales Vega',
    doc: '10293847',
    tel: '+51 984 551 290',
    tratamiento: 'Exodoncia Quirúrgica Molares 3.8 y 4.8',
    presupuestoTotal: 750.0,
    abonoAcumulado: 400.0,
    saldoPendiente: 350.0,
    porcentajeCubierto: 53.3,
    diasAtraso: 8,
    nivel: 'al-dia',
  },
  {
    id: 9,
    nombre: 'Elena Castro Quintana',
    doc: '73819204',
    tel: '+51 912 334 556',
    tratamiento: 'Prótesis Removible Esquelética Superior',
    presupuestoTotal: 1100.0,
    abonoAcumulado: 300.0,
    saldoPendiente: 800.0,
    porcentajeCubierto: 27.3,
    diasAtraso: 45,
    nivel: 'moroso',
  },
  {
    id: 10,
    nombre: 'Gabriel Navarro Silva',
    doc: '46192830',
    tel: '+51 993 448 112',
    tratamiento: 'Regeneración Ósea Guiada & Membrana',
    presupuestoTotal: 1650.0,
    abonoAcumulado: 900.0,
    saldoPendiente: 750.0,
    porcentajeCubierto: 54.5,
    diasAtraso: 22,
    nivel: 'por-vencer',
  },
  {
    id: 11,
    nombre: 'Mónica Solís Mendoza',
    doc: '70918234',
    tel: '+51 955 667 889',
    tratamiento: 'Gingivoplastía & Alargamiento Coronario',
    presupuestoTotal: 580.0,
    abonoAcumulado: 580.0,
    saldoPendiente: 0.0,
    porcentajeCubierto: 100.0,
    diasAtraso: 0,
    nivel: 'al-dia',
  },
  {
    id: 12,
    nombre: 'Víctor Valdivia Ponce',
    doc: '08291034',
    tel: '+51 981 772 334',
    tratamiento: 'Corona Metal Cerámica en Pieza 1.6',
    presupuestoTotal: 850.0,
    abonoAcumulado: 250.0,
    saldoPendiente: 600.0,
    porcentajeCubierto: 29.4,
    diasAtraso: 38,
    nivel: 'moroso',
  },
];

