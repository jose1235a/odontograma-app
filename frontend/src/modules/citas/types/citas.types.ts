import { AgendaEvent } from '../../agenda/AgendaModule';
import { Doctor, Paciente } from '../../../shared/types/dental.types';

export interface CitasModuleProps {
  citas: AgendaEvent[];
  doctors: Doctor[];
  pacientes: Paciente[];
  onOpenNewCita: () => void;
  onEditCita?: (cita: AgendaEvent) => void;
  onUpdateCitaStatus: (id: string, nuevoEstado: 'Confirmada' | 'Por confirmar' | 'Realizada' | 'Cancelada' | 'Programada') => void;
  onOpenPatientFicha?: (pacienteNom: string) => void;
  onOpenAgenda?: () => void;
  onShowToast?: (msg: string) => void;
}

export type CitaRangoFecha = 'hoy' | 'semana' | 'mes' | 'todas';

