import { Especialidad, Doctor } from '../../../shared/types/dental.types';

export interface EspecialidadesModuleProps {
  especialidades: Especialidad[];
  onUpdateEspecialidades: (updater: (prev: Especialidad[]) => Especialidad[]) => void;
  onNavigateEquipo?: (espNombre: string) => void;
  doctors?: Doctor[];
  onShowToast?: (msg: string) => void;
  embedded?: boolean;
}

export type FilterEstadoEspecialidad = 'todos' | 'activas' | 'inactivas';
export type ViewModeEspecialidad = 'cards' | 'tablas';

