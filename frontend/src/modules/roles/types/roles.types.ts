import { IconName } from '../../../shared/components/Icon';

export interface RolesModuleProps {
  onShowToast?: (msg: string) => void;
}

export interface RoleDefinition {
  id: string;
  name: string;
  title: string;
  desc: string;
  level: string;
  levelBadge: 'danger' | 'purple' | 'info' | 'warn';
  icon: IconName;
  usersCount: number;
  assignedUsers: { name: string; email: string; avatar: string; status: 'online' | 'offline' }[];
}

export type PermissionCategory =
  | 'dashboard'
  | 'agenda'
  | 'citas'
  | 'pacientes'
  | 'clinico'
  | 'tratamientos'
  | 'caja'
  | 'inventario'
  | 'reportes'
  | 'equipo'
  | 'tenants'
  | 'seguridad';

export interface PermissionItem {
  id: string;
  code: string;
  name: string;
  desc: string;
  category: PermissionCategory;
}

export interface CategoryDefinition {
  id: PermissionCategory;
  name: string;
  badge: string;
  icon: IconName;
}

export const INITIAL_ROLES: RoleDefinition[] = [
  {
    id: 'admin',
    name: 'Administrador / Director',
    title: 'Dirección Médica y Gerencia General',
    desc: 'Control integral y absoluto del ERP, auditoría forense, gestión multi-sede y configuración del sistema.',
    level: 'Nivel 5 · Crítico Total',
    levelBadge: 'purple',
    icon: 'shield',
    usersCount: 2,
    assignedUsers: [
      { name: 'Dr. Diego Mendoza', email: 'dmendoza@dentalfc.pe', avatar: 'DM', status: 'online' },
      { name: 'Dra. Valeria Castro', email: 'vcastro@dentalfc.pe', avatar: 'VC', status: 'online' },
    ],
  },
  {
    id: 'doctor',
    name: 'Odontólogo Especialista',
    title: 'Cuerpo Clínico Facultativo',
    desc: 'Atención a pacientes, diagnóstico clínico, odontograma FDI interactivo, presupuestos y recetas con QR.',
    level: 'Nivel 4 · Clínico Avanzado',
    levelBadge: 'info',
    icon: 'tooth',
    usersCount: 8,
    assignedUsers: [
      { name: 'Dr. Diego Mendoza', email: 'dmendoza@dentalfc.pe', avatar: 'DM', status: 'online' },
      { name: 'Dra. Valeria Castro', email: 'vcastro@dentalfc.pe', avatar: 'VC', status: 'online' },
      { name: 'Dr. Roberto Ríos', email: 'rrios@dentalfc.pe', avatar: 'RR', status: 'offline' },
      { name: 'Dra. Lucía Alarcón', email: 'lalarcon@dentalfc.pe', avatar: 'LA', status: 'online' },
    ],
  },
  {
    id: 'recepcion',
    name: 'Recepción y Admisión',
    title: 'Frontdesk y Operaciones',
    desc: 'Agendamiento de citas, gestión de sala de espera, cobros en caja y emisión de comprobantes SUNAT.',
    level: 'Nivel 3 · Operativo',
    levelBadge: 'warn',
    icon: 'calendar',
    usersCount: 3,
    assignedUsers: [
      { name: 'Carla Morales', email: 'cmorales@dentalfc.pe', avatar: 'CM', status: 'online' },
      { name: 'Pamela Torres', email: 'ptorres@dentalfc.pe', avatar: 'PT', status: 'offline' },
      { name: 'Ximena Salas', email: 'xsalas@dentalfc.pe', avatar: 'XS', status: 'online' },
    ],
  },
  {
    id: 'asistente',
    name: 'Asistente Dental',
    title: 'Soporte Clínico y Bioseguridad',
    desc: 'Control de esterilización, preparación de box clínico y registro de consumo de insumos por sesión.',
    level: 'Nivel 2 · Asistencia',
    levelBadge: 'info',
    icon: 'layers',
    usersCount: 4,
    assignedUsers: [
      { name: 'Rosa Huamán', email: 'rhuaman@dentalfc.pe', avatar: 'RH', status: 'online' },
      { name: 'Sonia Vega', email: 'svega@dentalfc.pe', avatar: 'SV', status: 'online' },
      { name: 'Elena Quispe', email: 'equispe@dentalfc.pe', avatar: 'EQ', status: 'offline' },
    ],
  },
  {
    id: 'caja_contador',
    name: 'Caja & Contador General',
    title: 'Tesorería y Finanzas',
    desc: 'Arqueo de caja diaria, facturación electrónica SUNAT, liquidación de comisiones y libro contable.',
    level: 'Nivel 3 · Financiero',
    levelBadge: 'warn',
    icon: 'card',
    usersCount: 2,
    assignedUsers: [
      { name: 'Lic. Renato Paredes', email: 'rparedes@dentalfc.pe', avatar: 'RP', status: 'online' },
      { name: 'María Elena Flores', email: 'mflores@dentalfc.pe', avatar: 'MF', status: 'offline' },
    ],
  },
  {
    id: 'auditor',
    name: 'Auditor de Seguridad / TI',
    title: 'Cumplimiento Normativo y TI',
    desc: 'Supervisión de registros inmutables, trazabilidad de historias clínicas y políticas de seguridad.',
    level: 'Nivel 4 · Auditoría',
    levelBadge: 'purple',
    icon: 'shield',
    usersCount: 1,
    assignedUsers: [
      { name: 'Ing. Carlos Zambrano', email: 'czambrano@dentalfc.pe', avatar: 'CZ', status: 'online' },
    ],
  },
];

export const CATEGORIES: CategoryDefinition[] = [
  { id: 'dashboard', name: 'Dashboard & Analítica de Boxes', badge: 'DASH', icon: 'grid' },
  { id: 'agenda', name: 'Agenda & Turnos Médicos', badge: 'SCHED', icon: 'calendar' },
  { id: 'citas', name: 'Gestión Operativa de Citas', badge: 'CITAS', icon: 'list' },
  { id: 'pacientes', name: 'Pacientes, Ficha & Validación DNI', badge: 'PAC', icon: 'users' },
  { id: 'clinico', name: 'Odontograma FDI, Periodonto & Recetas QR', badge: 'CLINIC', icon: 'tooth' },
  { id: 'tratamientos', name: 'Tratamientos & Presupuestos por Fases', badge: 'TREAT', icon: 'card' },
  { id: 'caja', name: 'Caja, Cobranzas & Facturación SUNAT', badge: 'FINANCE', icon: 'card' },
  { id: 'inventario', name: 'Inventario de Insumos, Kárdex & Lotes', badge: 'STOCK', icon: 'layers' },
  { id: 'reportes', name: 'Reportes & Comisiones de Odontólogos', badge: 'REPORT', icon: 'activity' },
  { id: 'equipo', name: 'Equipo Médico, Personal & Horarios', badge: 'STAFF', icon: 'user' },
  { id: 'tenants', name: 'Multi-Sede & Gestión de Tenants SaaS', badge: 'TENANT', icon: 'layers' },
  { id: 'seguridad', name: 'Auditoría Forense, Roles & Sistema', badge: 'SYSTEM', icon: 'shield' },
];

export const PERMISSION_LIST: PermissionItem[] = [
  // 1. Dashboard & Analítica
  { id: 'dash_kpis', code: 'DASH.KPIS.VIEW', name: 'Métricas y KPIs Financieros en Tiempo Real', desc: 'Permite consultar el volumen de facturación diaria, ocupación de sillones y metas mensuales.', category: 'dashboard' },
  { id: 'dash_boxes', code: 'DASH.BOXES.MONITOR', name: 'Monitoreo de Sillones y Boxes Clínicos', desc: 'Permite visualizar en vivo el estado (libre, ocupado, en desinfección) de cada sillón dental.', category: 'dashboard' },

  // 2. Agenda & Turnos Médicos
  { id: 'agenda_view', code: 'SCHED.CALENDAR.VIEW', name: 'Visualizar Calendario y Agenda Médica', desc: 'Permite revisar la cuadrícula de horarios de doctores y citas por día, semana y mes.', category: 'agenda' },
  { id: 'agenda_create', code: 'SCHED.APPT.CREATE', name: 'Agendar Nuevas Citas y Bloquear Horarios', desc: 'Permite programar citas a pacientes seleccionando sillón, profesional y motivo clínico.', category: 'agenda' },
  { id: 'agenda_whatsapp', code: 'SCHED.WHATSAPP.SEND', name: 'Despacho de Recordatorios por WhatsApp', desc: 'Permite enviar mensajes de WhatsApp automatizados con botones interactivos de confirmación.', category: 'agenda' },

  // 3. Gestión Operativa de Citas
  { id: 'citas_manage', code: 'CITAS.STATUS.UPDATE', name: 'Cambiar Estado de Cita en Tiempo Real', desc: 'Permite actualizar citas entre Programada, Confirmada, Por confirmar, Realizada y Cancelada.', category: 'citas' },
  { id: 'citas_edit', code: 'CITAS.RECORD.EDIT', name: 'Editar Datos, Horario y Motivo de Cita', desc: 'Permite reprogramar citas, reasignar doctor o actualizar observaciones operativas.', category: 'citas' },
  { id: 'citas_cancel', code: 'CITAS.RECORD.CANCEL', name: 'Cancelar Citas con Registro de Causal', desc: 'Permite dar de baja una cita registrando el motivo formal de cancelación o inasistencia.', category: 'citas' },

  // 4. Pacientes & Ficha Clínica
  { id: 'pac_view', code: 'PAC.DIRECTORY.VIEW', name: 'Consultar Directorio y Ficha de Pacientes', desc: 'Permite buscar pacientes por nombre, documento o teléfono y acceder a su expediente integral.', category: 'pacientes' },
  { id: 'pac_create', code: 'PAC.RECORD.CREATE', name: 'Registrar Nuevos Pacientes y Consulta DNI', desc: 'Permite afiliar pacientes al sistema con validación de datos filiatorios y servicio de DNI.', category: 'pacientes' },
  { id: 'pac_edit', code: 'PAC.RECORD.EDIT', name: 'Modificar Datos Personales, Alergias y Foto DNI', desc: 'Permite actualizar datos de contacto, alertas médicas de riesgo y fotografía carné DNI.', category: 'pacientes' },
  { id: 'pac_archive', code: 'PAC.RECORD.ARCHIVE', name: 'Archivar y Desactivar Fichas de Pacientes', desc: 'Permite marcar expedientes como inactivos conforme a la ley de historias clínicas.', category: 'pacientes' },

  // 5. Odontograma, Periodonto & Recetas
  { id: 'odonto_view', code: 'CLINIC.ODONTO.VIEW', name: 'Ver Odontograma FDI y Periodontograma', desc: 'Permite examinar el estado dental inicial y evolucionado en formato odontológico 3D/FDI.', category: 'clinico' },
  { id: 'odonto_edit', code: 'CLINIC.ODONTO.EDIT', name: 'Diagnosticar Caras Dentales y Hallazgos', desc: 'Permite registrar caries, obturaciones, extracciones, coronas, endodoncias y sellantes.', category: 'clinico' },
  { id: 'historia_evol', code: 'CLINIC.EVOL.WRITE', name: 'Registrar Evoluciones Clínicas y CIE-10', desc: 'Permite redactar notas de evolución protegidas con diagnóstico dental estandarizado OMS.', category: 'clinico' },
  { id: 'receta_prescribe', code: 'CLINIC.RECIPE.WRITE', name: 'Prescribir Recetas Médicas Digitales con QR', desc: 'Permite emitir recetas farmacológicas con firma digital y código QR de validación en farmacia.', category: 'clinico' },

  // 6. Tratamientos & Planes Presupuestarios
  { id: 'treat_view', code: 'TREAT.CATALOG.VIEW', name: 'Consultar Catálogo de Tratamientos y Tarifario', desc: 'Permite consultar el catálogo arancelario con costos base, tiempos y especialidades.', category: 'tratamientos' },
  { id: 'treat_manage', code: 'TREAT.CATALOG.MANAGE', name: 'Crear y Actualizar Tratamientos y Especialidades', desc: 'Permite agregar nuevos procedimientos clínicos, definir precios y agrupar por rama médica.', category: 'tratamientos' },
  { id: 'planes_create', code: 'TREAT.BUDGET.CREATE', name: 'Elaborar Presupuestos y Planes por Fases', desc: 'Permite generar propuestas de tratamiento integral divididas en etapas clínicas.', category: 'tratamientos' },
  { id: 'planes_discount', code: 'TREAT.BUDGET.DISCOUNT', name: 'Autorizar Descuentos y Financiamiento en Cuotas', desc: 'Permite aplicar rebajas comerciales sobre el arancel y pactar cronograma de pagos.', category: 'tratamientos' },

  // 7. Caja, Cobros & SUNAT
  { id: 'caja_arqueo', code: 'FINANCE.SHIFT.ARQUEO', name: 'Apertura, Arqueo de Turno y Cierre de Caja', desc: 'Permite iniciar turno con fondo de caja, verificar cuadre y realizar el cierre diario.', category: 'caja' },
  { id: 'caja_charge', code: 'FINANCE.CHARGE.RECORD', name: 'Registrar Cobros Multicanal en Caja', desc: 'Permite procesar cobros en efectivo, terminales POS (Visa/Mastercard) y billeteras Yape/Plin.', category: 'caja' },
  { id: 'caja_sunat', code: 'FINANCE.SUNAT.EMIT', name: 'Emitir Boletas y Facturas Electrónicas SUNAT', desc: 'Permite generar y timbrar comprobantes electrónicos fiscales ante el PSE/SUNAT.', category: 'caja' },
  { id: 'caja_void', code: 'FINANCE.SUNAT.CREDIT_NOTE', name: 'Emitir Notas de Crédito y Anulación Fiscal', desc: 'Permite revertir comprobantes tributarios erróneos mediante nota de crédito oficial.', category: 'caja' },

  // 8. Inventario, Kárdex & Lotes
  { id: 'inv_view', code: 'STOCK.ITEMS.VIEW', name: 'Consultar Catálogo de Insumos, Stock y Lotes', desc: 'Permite revisar existencias actuales en almacén central, números de lote y fechas de caducidad.', category: 'inventario' },
  { id: 'inv_consume', code: 'STOCK.CONSUME.RECORD', name: 'Registrar Consumo de Materiales en Box', desc: 'Permite descargar del inventario anestésicos, resinas y descartables utilizados en sesión.', category: 'inventario' },
  { id: 'inv_kardex', code: 'STOCK.KARDEX.ADJUST', name: 'Ajustes de Kárdex y Registro de Mermas', desc: 'Permite regularizar existencias por conteo físico, roturas o mermas justificadas.', category: 'inventario' },
  { id: 'inv_restock', code: 'STOCK.ORDER.CREATE', name: 'Generar Órdenes de Reposición a Proveedores', desc: 'Permite solicitar reabastecimiento de insumos que alcanzaron el umbral mínimo de seguridad.', category: 'inventario' },

  // 9. Reportes & Comisiones Médicas
  { id: 'rep_income', code: 'REPORT.INCOME.VIEW', name: 'Reportes Financieros y Análisis de Rentabilidad', desc: 'Permite consultar el balance económico mensual, márgenes brutos y comparativas interanuales.', category: 'reportes' },
  { id: 'rep_commission', code: 'REPORT.COMMISSIONS.VIEW', name: 'Liquidación y Pago de Comisiones a Odontólogos', desc: 'Permite calcular honorarios porcentuales por doctor según tratamientos concluidos.', category: 'reportes' },
  { id: 'rep_export', code: 'REPORT.DATA.EXPORT', name: 'Exportación de Reportes a Formato Excel / PDF', desc: 'Permite descargar auditorías y sábanas contables para la gerencia y contabilidad.', category: 'reportes' },

  // 10. Equipo, Personal & Turnos
  { id: 'equipo_view', code: 'STAFF.DIRECTORY.VIEW', name: 'Consultar Directorio del Equipo Médico', desc: 'Permite ver el directorio de doctores, asistentes, número de colegiatura y datos de contacto.', category: 'equipo' },
  { id: 'equipo_manage', code: 'STAFF.DIRECTORY.MANAGE', name: 'Alta y Mantenimiento de Profesionales', desc: 'Permite registrar nuevos miembros del personal, asignar especialidades y credenciales de acceso.', category: 'equipo' },
  { id: 'equipo_schedule', code: 'STAFF.SCHEDULE.SET', name: 'Configuración de Turnos Clínicos y Horarios', desc: 'Permite definir turnos fijos, horarios especiales ("Otro") y asignación de boxes.', category: 'equipo' },

  // 11. Multi-Sede & Tenants SaaS
  { id: 'tenant_view', code: 'TENANT.MULTI.VIEW', name: 'Visualizar Sedes y Sucursales de la Cadena', desc: 'Permite ver la lista de consultorios o clínicas pertenecientes a la corporación.', category: 'tenants' },
  { id: 'tenant_manage', code: 'TENANT.MULTI.MANAGE', name: 'Administrar Sedes y Parámetros de Tenant', desc: 'Permite configurar razones sociales, RUC, direcciones y series de facturación por sede.', category: 'tenants' },
  { id: 'saas_subscription', code: 'TENANT.PLAN.MANAGE', name: 'Gestionar Planes de Suscripción SaaS Dental', desc: 'Permite controlar el plan activo, cantidad de sillones contratados y facturación SaaS.', category: 'tenants' },

  // 12. Seguridad, Auditoría & Sistema
  { id: 'sec_rbac', code: 'SYSTEM.RBAC.MANAGE', name: 'Administración de Roles y Matriz de Privilegios', desc: 'Permite crear nuevos roles y alternar permisos en la matriz de control de accesos.', category: 'seguridad' },
  { id: 'sec_audit', code: 'SYSTEM.AUDIT.VIEW', name: 'Auditoría Forense y Logs de Actividad Inmutable', desc: 'Permite auditar accesos, modificaciones de historias clínicas y transacciones con IP y fecha.', category: 'seguridad' },
  { id: 'sec_excel', code: 'SYSTEM.EXCEL.PORT', name: 'Porteo e Importación Masiva de Excel a BD', desc: 'Permite subir plantillas masivas de pacientes, tratamientos e inventario a la base de datos.', category: 'seguridad' },
  { id: 'sec_buzon', code: 'SYSTEM.INBOX.MANAGE', name: 'Gestión de Buzón y Comunicados Institucionales', desc: 'Permite emitir notificaciones internas, comunicados del director y alertas de sistema.', category: 'seguridad' },
  { id: 'sec_config', code: 'SYSTEM.CONFIG.EDIT', name: 'Configuración Global y Parámetros del Sistema', desc: 'Permite ajustar parámetros de seguridad, políticas de contraseñas y pasarelas de pago.', category: 'seguridad' },
];

export const INITIAL_PERMISSIONS: Record<string, Record<string, boolean>> = {
  admin: {
    dash_kpis: true, dash_boxes: true,
    agenda_view: true, agenda_create: true, agenda_whatsapp: true,
    citas_manage: true, citas_edit: true, citas_cancel: true,
    pac_view: true, pac_create: true, pac_edit: true, pac_archive: true,
    odonto_view: true, odonto_edit: true, historia_evol: true, receta_prescribe: true,
    treat_view: true, treat_manage: true, planes_create: true, planes_discount: true,
    caja_arqueo: true, caja_charge: true, caja_sunat: true, caja_void: true,
    inv_view: true, inv_consume: true, inv_kardex: true, inv_restock: true,
    rep_income: true, rep_commission: true, rep_export: true,
    equipo_view: true, equipo_manage: true, equipo_schedule: true,
    tenant_view: true, tenant_manage: true, saas_subscription: true,
    sec_rbac: true, sec_audit: true, sec_excel: true, sec_buzon: true, sec_config: true,
  },
  doctor: {
    dash_kpis: true, dash_boxes: true,
    agenda_view: true, agenda_create: true, agenda_whatsapp: true,
    citas_manage: true, citas_edit: true, citas_cancel: false,
    pac_view: true, pac_create: true, pac_edit: true, pac_archive: false,
    odonto_view: true, odonto_edit: true, historia_evol: true, receta_prescribe: true,
    treat_view: true, treat_manage: false, planes_create: true, planes_discount: false,
    caja_arqueo: false, caja_charge: false, caja_sunat: false, caja_void: false,
    inv_view: true, inv_consume: true, inv_kardex: false, inv_restock: true,
    rep_income: false, rep_commission: true, rep_export: false,
    equipo_view: true, equipo_manage: false, equipo_schedule: false,
    tenant_view: true, tenant_manage: false, saas_subscription: false,
    sec_rbac: false, sec_audit: false, sec_excel: false, sec_buzon: true, sec_config: false,
  },
  recepcion: {
    dash_kpis: false, dash_boxes: true,
    agenda_view: true, agenda_create: true, agenda_whatsapp: true,
    citas_manage: true, citas_edit: true, citas_cancel: true,
    pac_view: true, pac_create: true, pac_edit: true, pac_archive: false,
    odonto_view: true, odonto_edit: false, historia_evol: false, receta_prescribe: false,
    treat_view: true, treat_manage: false, planes_create: true, planes_discount: false,
    caja_arqueo: true, caja_charge: true, caja_sunat: true, caja_void: false,
    inv_view: true, inv_consume: false, inv_kardex: false, inv_restock: false,
    rep_income: false, rep_commission: false, rep_export: false,
    equipo_view: true, equipo_manage: false, equipo_schedule: false,
    tenant_view: false, tenant_manage: false, saas_subscription: false,
    sec_rbac: false, sec_audit: false, sec_excel: false, sec_buzon: true, sec_config: false,
  },
  asistente: {
    dash_kpis: false, dash_boxes: true,
    agenda_view: true, agenda_create: false, agenda_whatsapp: false,
    citas_manage: false, citas_edit: false, citas_cancel: false,
    pac_view: true, pac_create: false, pac_edit: false, pac_archive: false,
    odonto_view: true, odonto_edit: false, historia_evol: false, receta_prescribe: false,
    treat_view: true, treat_manage: false, planes_create: false, planes_discount: false,
    caja_arqueo: false, caja_charge: false, caja_sunat: false, caja_void: false,
    inv_view: true, inv_consume: true, inv_kardex: true, inv_restock: true,
    rep_income: false, rep_commission: false, rep_export: false,
    equipo_view: true, equipo_manage: false, equipo_schedule: false,
    tenant_view: false, tenant_manage: false, saas_subscription: false,
    sec_rbac: false, sec_audit: false, sec_excel: false, sec_buzon: true, sec_config: false,
  },
  caja_contador: {
    dash_kpis: true, dash_boxes: false,
    agenda_view: false, agenda_create: false, agenda_whatsapp: false,
    citas_manage: false, citas_edit: false, citas_cancel: false,
    pac_view: true, pac_create: false, pac_edit: false, pac_archive: false,
    odonto_view: false, odonto_edit: false, historia_evol: false, receta_prescribe: false,
    treat_view: true, treat_manage: true, planes_create: true, planes_discount: true,
    caja_arqueo: true, caja_charge: true, caja_sunat: true, caja_void: true,
    inv_view: false, inv_consume: false, inv_kardex: false, inv_restock: false,
    rep_income: true, rep_commission: true, rep_export: true,
    equipo_view: true, equipo_manage: false, equipo_schedule: false,
    tenant_view: true, tenant_manage: false, saas_subscription: true,
    sec_rbac: false, sec_audit: false, sec_excel: true, sec_buzon: true, sec_config: false,
  },
  auditor: {
    dash_kpis: true, dash_boxes: true,
    agenda_view: true, agenda_create: false, agenda_whatsapp: false,
    citas_manage: false, citas_edit: false, citas_cancel: false,
    pac_view: true, pac_create: false, pac_edit: false, pac_archive: false,
    odonto_view: true, odonto_edit: false, historia_evol: false, receta_prescribe: false,
    treat_view: true, treat_manage: false, planes_create: false, planes_discount: false,
    caja_arqueo: false, caja_charge: false, caja_sunat: false, caja_void: false,
    inv_view: true, inv_consume: false, inv_kardex: false, inv_restock: false,
    rep_income: true, rep_commission: true, rep_export: true,
    equipo_view: true, equipo_manage: false, equipo_schedule: false,
    tenant_view: true, tenant_manage: false, saas_subscription: false,
    sec_rbac: true, sec_audit: true, sec_excel: true, sec_buzon: true, sec_config: false,
  },
};

