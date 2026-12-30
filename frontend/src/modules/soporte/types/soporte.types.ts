export interface TicketSoporte {
  id: string;
  asunto: string;
  categoria:
    | 'Sistema / Software'
    | 'Agenda'
    | 'Odontograma'
    | 'Caja y Facturación'
    | 'Hardware / Impresoras'
    | 'Acceso y Cuentas'
    | 'Base de Datos';
  prioridad: 'Crítica' | 'Alta' | 'Media' | 'Baja';
  estado: 'Abierto' | 'En Proceso' | 'Resuelto' | 'Cerrado';
  fecha: string;
  hora: string;
  solicitante: string;
  detalle: string;
  respuestaTecnica?: string;
}

export interface SoporteModuleProps {
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
  pacientes?: unknown[];
}

export const INITIAL_TICKETS: TicketSoporte[] = [
  {
    id: 'TCK-1082',
    asunto: 'Optimización de latencia en renderizado de Odontograma Digital 3D',
    categoria: 'Odontograma',
    prioridad: 'Alta',
    estado: 'En Proceso',
    fecha: '2026-10-24',
    hora: '14:20',
    solicitante: 'Dr. Diego Mendoza (Director Médico)',
    detalle: 'Al cargar piezas dentales con más de 4 restauraciones simultáneas en Box 1, se percibe ligera demora en refrescar la vista interactiva.',
    respuestaTecnica: 'Ingeniería desplegó optimización con compresión WebGL y caché en memoria local para renderizado instantáneo.',
  },
  {
    id: 'TCK-1079',
    asunto: 'Configuración de corte automático de tickets en impresora térmica de caja',
    categoria: 'Hardware / Impresoras',
    prioridad: 'Media',
    estado: 'Resuelto',
    fecha: '2026-10-23',
    hora: '11:05',
    solicitante: 'Dra. Patricia Silva',
    detalle: 'La impresora EPSON TM-T20 de recepción no ejecutaba el comando de guillotina al concluir la impresión del comprobante interno.',
    respuestaTecnica: 'Driver ESC/POS recalibrado exitosamente mediante asistencia remota.',
  },
  {
    id: 'TCK-1065',
    asunto: 'Exportación masiva de expedientes clínicos a PDF para auditoría interna',
    categoria: 'Acceso y Cuentas',
    prioridad: 'Media',
    estado: 'Resuelto',
    fecha: '2026-10-21',
    hora: '09:30',
    solicitante: 'Lic. Roxana Díaz (Administradora)',
    detalle: 'Requerimiento de carpeta consolidada con antecedentes, firmas de consentimientos y fichas periodontales del último trimestre.',
    respuestaTecnica: 'Módulo de exportación certificada por lotes habilitado para la cuenta administradora.',
  },
  {
    id: 'TCK-1050',
    asunto: 'Verificación de respaldo automatizado diario en base de datos PostgreSQL',
    categoria: 'Base de Datos',
    prioridad: 'Baja',
    estado: 'Resuelto',
    fecha: '2026-10-18',
    hora: '08:15',
    solicitante: 'Administrador General',
    detalle: 'Confirmar si la política de snapshot nocturno de las 03:00 hrs incluye el histórico de pagos e imágenes de radiografías.',
    respuestaTecnica: 'Confirmado. El bucket seguro en la nube conserva copias cifradas AES-256 con retención de 90 días.',
  },
];
