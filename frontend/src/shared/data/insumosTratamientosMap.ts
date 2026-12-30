import { InsumoRequerido } from '../types/dental.types';

export const DEFAULT_TRATAMIENTOS_INSUMOS_MAP: Record<string, InsumoRequerido[]> = {
  // Preventiva / Profilaxis -> Sin insumos obligatorios
  'T-001': [],
  'T-002': [],

  // Restauradora / Resinas
  'T-005': [
    { insumo_id: 'INS-02', nombre_insumo: 'Resina Compuesta Filtek Z250 (A2)', cantidad: 1, unidad: 'jeringa' },
    { insumo_id: 'INS-05', nombre_insumo: 'Ácido Grabador Ortofosfórico 37%', cantidad: 1, unidad: 'jeringas' },
  ],
  'T-006': [
    { insumo_id: 'INS-02', nombre_insumo: 'Resina Compuesta Filtek Z250 (A2)', cantidad: 1, unidad: 'jeringa' },
    { insumo_id: 'INS-05', nombre_insumo: 'Ácido Grabador Ortofosfórico 37%', cantidad: 1, unidad: 'jeringas' },
  ],

  // Endodoncia
  'T-008': [
    { insumo_id: 'INS-01', nombre_insumo: 'Anestesia Lidocaína 2% c/ Epinefrina', cantidad: 1, unidad: 'tubos' },
    { insumo_id: 'INS-04', nombre_insumo: 'Agujas Desechables 30G Cortas', cantidad: 1, unidad: 'cajas' },
  ],
  'T-009': [
    { insumo_id: 'INS-01', nombre_insumo: 'Anestesia Lidocaína 2% c/ Epinefrina', cantidad: 2, unidad: 'tubos' },
    { insumo_id: 'INS-04', nombre_insumo: 'Agujas Desechables 30G Cortas', cantidad: 1, unidad: 'cajas' },
  ],

  // Ortodoncia -> Sin insumos obligatorios
  'T-016': [],
  'T-017': [],

  // Cirugía / Exodoncia
  'T-013': [
    { insumo_id: 'INS-01', nombre_insumo: 'Anestesia Lidocaína 2% c/ Epinefrina', cantidad: 2, unidad: 'tubos' },
    { insumo_id: 'INS-04', nombre_insumo: 'Agujas Desechables 30G Cortas', cantidad: 1, unidad: 'cajas' },
  ],
};

// Función auxiliar para obtener insumos requeridos por ID o nombre del tratamiento
export const getInsumosParaTratamiento = (tratamientoId: string = '', nombreTratamiento: string = ''): InsumoRequerido[] => {
  if (tratamientoId && DEFAULT_TRATAMIENTOS_INSUMOS_MAP[tratamientoId]) {
    return DEFAULT_TRATAMIENTOS_INSUMOS_MAP[tratamientoId];
  }
  const low = (nombreTratamiento || tratamientoId).toLowerCase();
  if (low.includes('resina') || low.includes('obturaci') || low.includes('curaci')) {
    return DEFAULT_TRATAMIENTOS_INSUMOS_MAP['T-005'] || [];
  }
  if (low.includes('endo') || low.includes('conducto')) {
    return DEFAULT_TRATAMIENTOS_INSUMOS_MAP['T-008'] || [];
  }
  if (low.includes('extracci') || low.includes('cirug') || low.includes('exodon')) {
    return DEFAULT_TRATAMIENTOS_INSUMOS_MAP['T-013'] || [];
  }
  // Por defecto, NO se fuerzan insumos de bioseguridad; el control de insumos es opcional
  return [];
};
