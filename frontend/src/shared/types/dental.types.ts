export type TipoDocumento = 'DNI' | 'CEX' | 'PAS';
export type EstadoPaciente = 'Activo' | 'Inactivo' | 'Moroso';
export type Sexo = 'F' | 'M' | 'Otro';

export type { TenantClinic, TenantClinic as Tenant } from '../context/TenantContext';

export interface Paciente {
  id: number;
  nom: string;
  tipo: TipoDocumento;
  doc: string;
  edad: number;
  sex: Sexo;
  tel: string;
  mail: string;
  dir: string;
  tags: string[];
  est: EstadoPaciente;
  fav: boolean;
  // Campos sincronizados con la BD SQL (Pacientes)
  fecha_nacimiento?: string;
  apoderado_nombre?: string;
  apoderado_documento?: string;
  apoderado_telefono?: string;
  contacto_emergencia_nombre?: string;
  contacto_emergencia_telefono?: string;
  contacto_emergencia_parentesco?: string;
  alergias?: string;
  enfermedades?: string;
  medicamentos?: string;
  aseguradora?: string;
  poliza_seguro?: string;
  motivo_consulta?: string;
  tenantId?: string; // Sede / Clínica asignada (ej. 'TENANT-001')
  sedeNombre?: string;
  foto_url?: string; // Foto de perfil del paciente (Data URL o URL)
}

export type EstadoCita = 'Programada' | 'Confirmada' | 'Realizada' | 'Atendida' | 'Cancelada' | 'En espera';
export type MetodoPago = 'Efectivo' | 'Tarjeta' | 'Yape / Plin' | 'Transferencia';
export type EstadoPago = 'Pagado' | 'Pendiente' | 'Parcial';

export interface Cita {
  id: string;
  fecha: string;
  hora: string;
  doc: string; // ID del doctor
  tipo: string;
  motivo: string;
  costo: number;
  metodo: MetodoPago;
  pago: EstadoPago;
  est: EstadoCita;
  obs?: string;
  box?: string; // Consultorio/Box asignado (consultorio_id en BD)
  duracion?: number; // Duración en minutos (duracion_minutos en BD)
}

export interface Doctor {
  id: string;
  nombre: string;
  tipo_documento?: 'DNI' | 'CEX' | 'PAS'; // Sincronizado con BD (Empleados.tipo_documento)
  documento_identidad?: string; // Sincronizado con BD (Empleados.documento_identidad)
  esp: string;
  cop: string;
  tipoDoc?: 'DNI' | 'CEX' | 'PAS';
  docIdentidad?: string;
  pac: number;
  citas: number;
  años: number;
  av?: string;
  box?: string;
  turno?: string;
  rating?: number;
  reviews?: number;
  tel?: string;
  mail?: string;
  estado?: 'Disponible' | 'En Consulta' | 'En Cirugía' | 'En Pausa';
  porcentaje_comision?: number; // Sincronizado con BD (odontologos.porcentaje_comision)
  modalidad_remuneracion?: 'comision' | 'fijo' | 'mixto' | 'alquiler'; // Esquema contractual de honorarios
  sueldo_base?: number; // Sueldo fijo mensual en Soles (para modalidad 'fijo' o 'mixto')
  costo_alquiler?: number; // Tarifa fija por uso de sillón/box (para modalidad 'alquiler')
  tenantId?: string; // Sede / Sucursal asignada (ej. 'TENANT-001')
  sedeNombre?: string;
  password?: string; // Contraseña temporal de acceso al sistema
  exigirCambioPassword?: boolean;
}

export interface Especialidad {
  id: string;
  nombre: string;
  sigla: string;
  descripcion: string;
  tenantId: string;
  sedeNombre?: string;
  activa: boolean;
  doctoresCount: number;
  arancelBase: number;
  consultorioSugerido?: string;
}

export interface AuthUser {
  id: string;
  nombre: string;
  correo: string;
  rol: 'Super Administrador' | 'Director Médico' | 'Odontólogo Especialista' | 'Recepcionista' | 'Cajero';
  tenantId: string;
  sedeNombre: string;
  avatarInitials: string;
  puedeCambiarTenant: boolean;
  telefono?: string;
  dni?: string;
  cop?: string; // N° Colegiatura Odontológica
  especialidad?: string;
  avatarUrl?: string; // Foto de perfil subida
  firmaUrl?: string; // Firma digitalizada o sello médico
  colorAgenda?: string; // Color distintivo para el calendario
}

export interface InsumoRequerido {
  insumo_id: string; // ej: 'INS-01'
  nombre_insumo: string;
  cantidad: number;
  unidad: string;
}

export interface TratamientoCatalogo {
  id: string;
  codigo_arancel?: string; // Código arancel / tarifario oficial (Tratamientos.codigo_arancel en BD)
  n: string; // Nombre del tratamiento
  desc?: string; // Descripción clínica y protocolo operatorio (Tratamientos.descripcion en BD)
  c: string; // Categoría / Tipo de tratamiento
  d: number; // Duración estimada de atención en minutos (Tratamientos.duracion_minutos en BD)
  p: number; // Arancel / Costo base en Soles S/. (Tratamientos.costo en BD)
  color_hex?: string; // Color distintivo propio del tratamiento (Tratamientos.color_hex en BD)
  estado?: boolean; // Estado activo / inactivo (Tratamientos.estado en BD)
  insumos_requeridos?: InsumoRequerido[]; // Materiales clínicos consumidos automáticamente
  sesiones_sugeridas?: number; // Número de sesiones estimadas para completar el tratamiento (Sesiones en BD)
}

export interface SesionTratamiento {
  id: string;
  tratamientoId: string;
  numero: number;
  fecha: string;
  hora?: string;
  observaciones: string;
  estado: 'pendiente' | 'realizada' | 'cancelada';
  doctor?: string;
}

export interface TratamientoRealizado {
  id: string;
  fecha: string;
  hora: string;
  n: number | null; // Pieza dental (ej. 26)
  faces: string[]; // Caras (V, P, L, M, D, O)
  tid: string; // ID del catálogo
  doc: string;
  est: 'Realizado' | 'En curso' | 'Pendiente';
  costo: number;
  desc: string;
  mat?: string;
  ind?: string;
  codigo_cie10?: string; // Código diagnóstico CIE-10 (ej: K02.1)
  sesiones?: SesionTratamiento[]; // Desglose de múltiples sesiones (Sesiones en BD)
}

export interface Pago {
  id: string;
  fecha: string;
  concepto: string;
  monto: number;
  metodo: MetodoPago;
  comp: 'Boleta' | 'Factura' | 'Recibo';
  nro?: string;
  ref?: string;
  est: EstadoPago;
  obs?: string;
  hash_cpe?: string; // Hash SHA-256 de firma digital de SUNAT
  estado_sunat?: 'Aceptado por SUNAT' | 'Pendiente' | 'Rechazado';
  xml_path?: string;
  cdr_path?: string;
}

export interface Insumo {
  id: string;
  codigo_insumo?: string; // Código de inventario (ej. INS-01)
  nombre: string;
  categoria: string;
  stockActual: number;
  stockMinimo: number;
  unidad: string;
  estado: 'Normal' | 'Bajo' | 'Crítico';
  porcentaje: number;
  ubicacion?: string; // Almacén / Box asignado (Inventario.ubicacion en BD)
  precioVenta?: number; // Precio al paciente si aplica (Productos.precio_venta en BD)
  descripcion?: string; // Productos.descripcion en BD
  stockPorSede?: Record<string, number>; // Desglose de existencias por clínica / sede { [tenantId]: number }
  lote?: string; // Lote de fabricación (D.S. 016-2011-SA / DIGEMID)
  fechaVencimiento?: string; // Fecha de expiración (YYYY-MM-DD)
  registroSanitario?: string; // Registro Sanitario DIGEMID (ej: DM-1234-E)
}

export interface EventoAuditoria {
  id: number;
  fecha: string;
  hora: string;
  usuario: string;
  rol: string;
  accion: 'Creó' | 'Modificó' | 'Anuló' | 'Acceso' | 'Cierre';
  modulo: string;
  paciente: string;
  detalle: string;
  ip: string;
  dispositivo: string;
}

export interface ReporteItem {
  f: string;
  h: string;
  comp: string;
  nro: string;
  pac: string;
  con: string;
  doc: string;
  met: MetodoPago;
  est: string;
  m: number;
  hash_cpe?: string;
  estado_sunat?: 'Aceptado por SUNAT' | 'Pendiente' | 'Rechazado';
  referencia_operacion?: string; // Voucher POS o Código operación Yape/Plin (Pagos.referencia_operacion)
  ruc_cliente?: string; // RUC 11 dígitos si es Factura
  razon_social?: string; // Razón Social si es Factura
}

// ==============================================================================
// ENTIDADES SINCRONIZADAS 1:1 CON DATABASE.SQL
// ==============================================================================

export interface ConsentimientoInformado {
  id: string;
  pacienteId: number;
  titulo: string;
  descripcion: string;
  archivoPath?: string;
  archivoNombre?: string;
  tipoArchivo?: 'pdf' | 'foto';
  fileDataUrl?: string;
  firmado: boolean;
  firmaDigitalPath?: string;
  fechaFirma?: string;
  doctorTestigo?: string;
  huellaVerificada?: boolean;
}

export interface DiagnosticoCIE10 {
  id: string;
  pacienteId: number;
  codigoCie: string; // ej: K02.1 Caries de la dentina
  descripcion: string;
  pieza?: string;
  fecha: string;
  estado: 'En Tratamiento' | 'Resuelto' | 'En Observación';
}

export interface TareaInterna {
  id: string;
  titulo: string;
  descripcion: string;
  fechaLimite: string;
  prioridad: 'Alta' | 'Media' | 'Baja';
  estado: 'pendiente' | 'en_progreso' | 'completada' | 'vencida';
  asignadoA: string;
  categoria: 'Clínica' | 'Caja' | 'Esterilización' | 'Recepción';
}

export interface PlantillaWhatsApp {
  id: number;
  nombre: string;
  tipoEvento: 'recordatorio_cita' | 'confirmacion_cita' | 'bienvenida_paciente' | 'post_operatorio' | 'cobro_pendiente';
  mensajeTemplate: string;
  activo: boolean;
}

export interface CajaArqueoDetalle {
  metodo: MetodoPago;
  montoSistema: number;
  montoDeclarado: number;
  diferencia: number;
  observaciones?: string;
}

export interface EtiquetaBD {
  id: number;
  nombre: string;
  colorHex: string;
}

export type CaraDental = 'V' | 'P' | 'L' | 'M' | 'D' | 'O';
export type CondicionCara = 'caries' | 'obtur' | 'sellante' | 'fractura';
export type CondicionPieza = 'endo' | 'corona' | 'implante' | 'ausente';

export interface PiezaEstado {
  f?: Partial<Record<CaraDental, CondicionCara | CondicionCara[]>>;
  whole?: CondicionPieza;
}

export type OdontogramaData = Record<number, PiezaEstado>;

// ==============================================================================
// 11. SISTEMA DUAL DE BUZONES (Alertas a Tiendas y Novedades de Desarrolladores)
// ==============================================================================

export type CategoriaAlertaTienda = 'operativa' | 'caja' | 'inventario' | 'mantenimiento' | 'protocolo' | 'urgencia';
export type PrioridadAlerta = 'baja' | 'media' | 'alta' | 'critica';

export interface AlertaTienda {
  id: string;
  tenantId?: number;
  sucursalId?: number | null; // null = Todas las sedes
  sucursalNombre: string; // ej: "Todas las Sedes", "Sede Surco", "Sede Miraflores"
  titulo: string;
  mensaje: string;
  categoria: CategoriaAlertaTienda;
  prioridad: PrioridadAlerta;
  autor: string;
  fecha: string;
  fechaVencimiento?: string;
  requiereConfirmacion?: boolean;
  estado: 'activa' | 'archivada';
  confirmada?: boolean;
  confirmacionesCount?: number;
  totalSedesDestino?: number;
}

export type TipoComunicadoPlataforma = 'release' | 'mantenimiento' | 'sunat' | 'seguridad' | 'anuncio';

export interface ComunicadoPlataforma {
  id: string;
  tipo: TipoComunicadoPlataforma;
  versionSoftware?: string; // ej: "v2.4.0"
  titulo: string;
  resumen: string;
  contenidoDetallado: string;
  prioridad: 'informativa' | 'importante' | 'urgente';
  autorDesarrollador: string;
  fechaPublicacion: string;
  enlaceDocumentacion?: string;
  leido: boolean;
  esGlobal: boolean;
  tenantEspecifico?: string;
}

export const formatMoney = (val: number): string =>
  'S/ ' + Number(val).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
