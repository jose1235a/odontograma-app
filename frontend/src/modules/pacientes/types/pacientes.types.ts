import { Paciente, Doctor } from '../../../shared/types/dental.types';

export type PacientesFichaTab =
  | 'citas'
  | 'trat'
  | 'evoluciones'
  | 'recetas'
  | 'pagos'
  | 'datos'
  | 'odonto'
  | 'archivos'
  | 'consentimientos'
  | 'diagnosticos';

export interface PacientesModuleProps {
  pacientes: Paciente[];
  doctors?: Doctor[];
  selectedPacienteIdProp?: number;
  initialTabProp?: PacientesFichaTab;
  onOpenNewPaciente: () => void;
  onOpenOdontograma?: (pacienteId: number) => void;
  onOpenHistoria?: (pacienteId: number) => void;
  onToggleFavorite?: (id: number) => void;
  onUpdatePaciente?: (paciente: Paciente) => void;
  onDeletePaciente?: (id: number) => void;
  onConsumirInsumos?: (tratamientoId: string, tratamientoNombre: string) => void;
  onScheduleCita?: (pacienteNom: string) => void;
}

