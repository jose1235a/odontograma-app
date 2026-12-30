import { EventoAuditoria } from '../../../shared/types/dental.types';

export interface AuditoriaModuleProps {
  auditoria: EventoAuditoria[];
  onShowToast?: (msg: string, type?: 'ok' | 'err' | 'warn') => void;
}

