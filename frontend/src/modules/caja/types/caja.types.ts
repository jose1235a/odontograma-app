import { Doctor, Paciente, ReporteItem } from '../../../shared/types/dental.types';

export interface CajaModuleProps {
  reportes: ReporteItem[];
  doctors?: Doctor[];
  pacientes?: Paciente[];
  onOpenNewCobro?: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
  onNavigate?: (view: any) => void;
}

export interface PatientPaymentProfile {
  id: number;
  nom: string;
  doc: string;
  presupuesto: number;
  tratamientos: string[];
}

export interface PatientTransaction {
  id: string;
  pacienteId: number;
  cajaId?: number;
  cajaNombre?: string;
  piezaDental?: string;
  fecha: string;
  hora?: string;
  monto: number;
  montoBruto?: number;
  descuento?: number;
  metodo: 'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia';
  estado: 'Confirmado' | 'Pendiente' | 'Anulada';
  concepto: string;
  doctor?: string;
  doctorCop?: string;
  comprobanteTipo?: 'Boleta' | 'Factura' | 'Recibo';
  comprobanteSerieNumero?: string;
  referenciaOperacion?: string;
  ruc?: string;
  razonSocial?: string;
  direccionFiscal?: string;
  obs?: string;
  motivoAnulacion?: string;
  notaCreditoReferencia?: string;
}

export const MOCK_PATIENTS_PAYMENT: PatientPaymentProfile[] = [
  {
    id: 1,
    nom: 'Ana María Quispe Rojas',
    doc: '71234567',
    presupuesto: 1370.0,
    tratamientos: [
      'Endodoncia Molar 4.6 (Conductometría y Obturación)',
      'Curación con Resina Fotocurable 3M',
      'Profilaxis y Destartraje Ultrasónico',
    ],
  },
  {
    id: 2,
    nom: 'Carlos Eduardo Mendoza Paredes',
    doc: '45892134',
    presupuesto: 2400.0,
    tratamientos: [
      'Diseño de Sonrisa - Carillas E-Max',
      'Blanqueamiento Láser en Consultorio',
    ],
  },
  {
    id: 3,
    nom: 'Lucía Fernanda Vargas Meléndez',
    doc: '73219482',
    presupuesto: 850.0,
    tratamientos: [
      'Ortodoncia Control Mensual (Arcos y Ligaduras)',
      'Limpieza y Flúor Barniz',
    ],
  },
  {
    id: 4,
    nom: 'Roberto Gómez Bolaños',
    doc: '08912345',
    presupuesto: 1800.0,
    tratamientos: [
      'Implante Dental Titanio Grado V',
      'Corona sobre Implante Porcelana',
    ],
  },
];

export const INITIAL_TRANSACTIONS: PatientTransaction[] = [
  {
    id: 'tx-1',
    pacienteId: 1,
    fecha: '10 Mar 2026',
    monto: 120.0,
    montoBruto: 120.0,
    metodo: 'Plin',
    estado: 'Confirmado',
    concepto: 'Apertura de historia y radiografías periapicales',
    doctor: 'Dr. Diego Mendoza',
    doctorCop: 'COP 24510',
    comprobanteTipo: 'Boleta',
    comprobanteSerieNumero: 'B001-0004120',
    referenciaOperacion: 'PLIN-849120',
  },
  {
    id: 'tx-2',
    pacienteId: 1,
    fecha: '01 Jun 2026',
    monto: 40.0,
    montoBruto: 40.0,
    metodo: 'Efectivo',
    estado: 'Confirmado',
    concepto: 'Control post-operatorio y medicación',
    doctor: 'Dra. Camila Torres',
    doctorCop: 'COP 31877',
    comprobanteTipo: 'Recibo',
    comprobanteSerieNumero: 'REC-0008412',
  },
  {
    id: 'tx-3',
    pacienteId: 1,
    fecha: '15 Jun 2026',
    monto: 500.0,
    montoBruto: 500.0,
    metodo: 'Efectivo',
    estado: 'Confirmado',
    concepto: 'Instrumentación mecánica y desinfección rotatoria',
    doctor: 'Dr. Andrés Salazar',
    doctorCop: 'COP 28104',
    comprobanteTipo: 'Boleta',
    comprobanteSerieNumero: 'B001-0004319',
  },
  {
    id: 'tx-4',
    pacienteId: 1,
    fecha: '08 Jul 2026',
    monto: 80.0,
    montoBruto: 80.0,
    metodo: 'Yape',
    estado: 'Confirmado',
    concepto: 'Abono para sellado provisional',
    doctor: 'Dr. Andrés Salazar',
    doctorCop: 'COP 28104',
    comprobanteTipo: 'Boleta',
    comprobanteSerieNumero: 'B001-0004521',
    referenciaOperacion: 'YAPE-519203',
  },
];

