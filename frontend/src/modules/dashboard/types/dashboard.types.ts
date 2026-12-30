import { ViewType } from '../../../shared/components/Sidebar';
import { Doctor, Insumo } from '../../../shared/types/dental.types';
import { AgendaEvent } from '../../agenda/AgendaModule';

export interface DashboardModuleProps {
  onNavigate: (view: ViewType) => void;
  onOpenOdontograma?: (pacienteId: number) => void;
  insumos: Insumo[];
  citas?: AgendaEvent[];
  doctors?: Doctor[];
  onPedirStock: (nombreInsumo?: string) => void;
  onOpenNewCita: () => void;
  onOpenTerms?: () => void;
}

export interface WeekPatientData {
  day: string;
  count: number;
  money: number;
  height: number;
  isPeak?: boolean;
}

export interface NextAppointmentItem {
  time: string;
  period: string;
  patient: string;
  hc: string;
  treat: string;
  doctor: string;
  box: string;
  badge: string;
  badgeType: 'ok' | 'warn' | 'info';
  isNext: boolean;
  color: 'blue' | 'emerald' | 'purple';
}

