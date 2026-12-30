import { SubscriptionPlanDef } from '../../../shared/data/plansData';

export type { SubscriptionPlanDef };

export interface PlanesModuleProps {
  planes?: SubscriptionPlanDef[];
  onAddPlan?: (newPlan: SubscriptionPlanDef) => void;
  onDeletePlan?: (id: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const DEFAULT_FEATURE_OPTIONS = [
  'Agenda & Citas Clínicas',
  'Pacientes & Historias Clínicas',
  'Odontograma 3D Avanzado FDI',
  'Catálogo de Tratamientos',
  'Caja Diaria & Pagos',
  'Facturación Electrónica SUNAT',
  'Inventario Clínico & Farmacia',
  'Liquidación de Comisiones',
  'Auditoría Forense Inmutable',
  'Copias de Seguridad Diarias',
  'Diagnóstico IA de Radiografías',
  'Soporte Prioritario WhatsApp 24/7',
];

export const STORAGE_OPTIONS = [
  '5 GB',
  '10 GB',
  '15 GB',
  '20 GB',
  '25 GB',
  '50 GB',
  '100 GB',
  'Ilimitado',
];

export const SEDES_OPTIONS = [
  '1 Sede Única',
  'Hasta 2 Sedes',
  'Hasta 3 Sedes',
  'Hasta 5 Sedes',
  'Hasta 10 Sedes',
  'Multisede Ilimitada',
];

export const USERS_OPTIONS = [
  '1 Usuario activo',
  'Hasta 3 Usuarios activos',
  'Hasta 5 Usuarios activos',
  'Hasta 10 Usuarios activos',
  'Usuarios Ilimitados',
];
