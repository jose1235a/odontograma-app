import { Doctor } from '../../../shared/types/dental.types';

export interface EquipoModuleProps {
  doctors: Doctor[];
  onOpenNewDoctor?: () => void;
  onEditDoctor?: (doctor: Doctor) => void;
  onDeleteDoctor?: (doctorId: string) => void;
  onNavigateAgenda?: (doctorId?: string) => void;
  onShowToast?: (msg: string) => void;
}

export type EquipoViewMode = 'cards' | 'list';

