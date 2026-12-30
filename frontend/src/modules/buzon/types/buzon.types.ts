import { AlertaTienda, ComunicadoPlataforma } from '../../../shared/types/dental.types';

export interface BuzonModuleProps {
  alertasTiendas: AlertaTienda[];
  comunicadosPlataforma: ComunicadoPlataforma[];
  onToggleConfirmacionAlerta: (id: string) => void;
  onArchivarAlerta: (id: string) => void;
  onToggleLeidoComunicado: (id: string) => void;
  onCrearAlertaTienda: (alerta: Omit<AlertaTienda, 'id' | 'confirmada' | 'confirmacionesCount'>) => void;
  onLanzarComunicadoDev: (comunicado: Omit<ComunicadoPlataforma, 'id' | 'leido'>) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

