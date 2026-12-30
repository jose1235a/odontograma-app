import { Especialidad } from '../../../shared/types/dental.types';

export interface ConfiguracionModuleProps {
  onShowToast?: (msg: string) => void;
  onNavigate?: (view: string) => void;
  especialidades?: Especialidad[];
  onUpdateEspecialidades?: (updater: (prev: Especialidad[]) => Especialidad[]) => void;
}

export type ConfigTab = 'general' | 'sunat' | 'notif' | 'horarios' | 'especialidades';

export interface ConfigFormData {
  logoUrl?: string;
  modalidad: 'clinica' | 'independiente';
  nombreComercial: string;
  razonSocial: string;
  documentoTipo: 'RUC' | 'DNI' | 'CE';
  documentoNumero: string;
  copTitular: string;
  ruc: string;
  telefono: string;
  whatsapp: string;
  email: string;
  direccion: string;
  slogan: string;
  zonaHoraria: string;
  moneda: string;
  vistaPredeterminada: 'cards' | 'tablas';
  sunatHabilitado: boolean;
  serieBoleta: string;
  serieFactura: string;
  serieNotaCredito: string;
  tokenSunat: string;
  autoSunatEmail: boolean;
  whatsappReminder: boolean;
  tabletConsent: boolean;
  stockAlert: boolean;
  dailyDigest: boolean;
  duracionCita: string;
}

