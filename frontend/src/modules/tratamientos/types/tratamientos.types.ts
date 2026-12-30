import React from 'react';
import { IconName } from '../../../shared/components/Icon';
import { TratamientoCatalogo } from '../../../shared/types/dental.types';

export interface TratamientosModuleProps {
  initialTratamientos?: TratamientoCatalogo[];
  tratamientos?: TratamientoCatalogo[];
  onUpdateTratamientos?: React.Dispatch<React.SetStateAction<TratamientoCatalogo[]>>;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export type TratamientoSortOption =
  | 'default'
  | 'precio-desc'
  | 'precio-asc'
  | 'tiempo-desc'
  | 'tiempo-asc'
  | 'nombre-asc';

export type TratamientoViewMode = 'grid' | 'tabla';

export interface SpecialtyMeta {
  icon: IconName;
  colorClass: string;
  description: string;
}

export const SPECIALTY_META_MAP: Record<string, SpecialtyMeta> = {
  Preventiva: {
    icon: 'shield',
    colorClass: 'esp-preventiva',
    description: 'Profilaxis, destartraje y control preventivo',
  },
  Restauradora: {
    icon: 'tooth',
    colorClass: 'esp-restauradora',
    description: 'Obturaciones, resinas fotocurables y reconstrucción',
  },
  Endodoncia: {
    icon: 'activity',
    colorClass: 'esp-endodoncia',
    description: 'Tratamiento y retratamiento de conductos radiculares',
  },
  Periodoncia: {
    icon: 'check',
    colorClass: 'esp-periodoncia',
    description: 'Raspado radicular y salud de soporte periodontal',
  },
  Cirugía: {
    icon: 'alert',
    colorClass: 'esp-cirugia',
    description: 'Exodoncias simples, quirúrgicas y terceros molares',
  },
  Ortodoncia: {
    icon: 'star',
    colorClass: 'esp-ortodoncia',
    description: 'Alineación dental, brackets y controles ortodónticos',
  },
  Implantología: {
    icon: 'database',
    colorClass: 'esp-implantologia',
    description: 'Implantes oseointegrados y rehabilitación quirúrgica',
  },
  Rehabilitación: {
    icon: 'layers',
    colorClass: 'esp-rehabilitacion',
    description: 'Coronas de zirconio, porcelana y prótesis fija',
  },
  Estética: {
    icon: 'sun',
    colorClass: 'esp-estetica',
    description: 'Blanqueamiento dental clínico y diseño de sonrisa',
  },
  Odontopediatría: {
    icon: 'user',
    colorClass: 'esp-odontopediatria',
    description: 'Atención odontológica integral infantil y preventiva',
  },
};

export const getSpecialtyInfo = (specialty: string): SpecialtyMeta => {
  return (
    SPECIALTY_META_MAP[specialty] || {
      icon: 'tag',
      colorClass: 'esp-preventiva',
      description: 'Procedimiento odontológico general',
    }
  );
};

export const getComplexityLabel = (duration: number, price: number): string => {
  if (duration >= 90 || price >= 1000) return 'Alta Complejidad';
  if (duration >= 45 || price >= 250) return 'Media Complejidad';
  return 'Atención Frecuente';
};

