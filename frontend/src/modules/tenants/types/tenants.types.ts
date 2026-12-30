import { IconName } from '../../../shared/components/Icon';
import { SubscriptionPlanDef, DEFAULT_SUBSCRIPTION_PLANS } from '../../../shared/data/plansData';

export type { SubscriptionPlanDef };
export const SUBSCRIPTION_PLANS = DEFAULT_SUBSCRIPTION_PLANS;

export interface SucursalData {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  consultoriosCount: number;
  estado: 'Activa' | 'Inactiva';
  esMatriz?: boolean;
}

export interface TenantUserBranch {
  id: string;
  nombre: string;
  rol: string;
  email: string;
  estado: 'Activo' | 'Bloqueado' | 'En Espera';
  avatarInitials: string;
}

export interface SystemModuleDef {
  id: string;
  nombre: string;
  categoria: 'Clínico' | 'Operativo' | 'Finanzas' | 'Sistema & IA';
  descripcion: string;
  iconName: IconName;
}

export const ALL_SYSTEM_MODULES: SystemModuleDef[] = [
  {
    id: 'agenda',
    nombre: 'Agenda & Citas Clínicas',
    categoria: 'Clínico',
    descripcion: 'Programación de citas, turnos por sillón y agenda de especialistas.',
    iconName: 'calendar',
  },
  {
    id: 'pacientes',
    nombre: 'Pacientes & Historias Clínicas',
    categoria: 'Clínico',
    descripcion: 'Directorio maestro de pacientes, antecedentes, evoluciones y consentimientos.',
    iconName: 'users',
  },
  {
    id: 'odonto',
    nombre: 'Odontograma 3D Avanzado',
    categoria: 'Clínico',
    descripcion: 'Mapeo FDI interactivo, diagnóstico por piezas y estados dentales.',
    iconName: 'tooth',
  },
  {
    id: 'tratamientos',
    nombre: 'Catálogo de Tratamientos',
    categoria: 'Clínico',
    descripcion: 'Tarifario de procedimientos clínicos, aranceles, insumos y costos.',
    iconName: 'clipboard',
  },
  {
    id: 'especialidades',
    nombre: 'Especialidades Odontológicas',
    categoria: 'Clínico',
    descripcion: 'Gestión de ramas clínicas por sede y doctores asociados.',
    iconName: 'tag',
  },
  {
    id: 'equipo',
    nombre: 'Equipo Médico & Especialistas',
    categoria: 'Operativo',
    descripcion: 'Directorio de odontólogos, asistentes, asignación de sillones y comisiones.',
    iconName: 'user',
  },
  {
    id: 'inventario',
    nombre: 'Inventario Clínico & Farmacia',
    categoria: 'Operativo',
    descripcion: 'Kárdex de insumos, materiales dentales y alertas de reposición.',
    iconName: 'layers',
  },
  {
    id: 'caja',
    nombre: 'Caja Diaria y Cobranzas',
    categoria: 'Finanzas',
    descripcion: 'Control de ingresos, egresos, cobros POS, efectivo y arqueos.',
    iconName: 'dollar',
  },
  {
    id: 'reportes',
    nombre: 'Reportes Financieros & Analítica',
    categoria: 'Finanzas',
    descripcion: 'Métricas de rentabilidad, productividad clínica e informes gerenciales.',
    iconName: 'activity',
  },
  {
    id: 'excel',
    nombre: 'Portado Excel a BD (ETL)',
    categoria: 'Sistema & IA',
    descripcion: 'Mapeo e importación masiva de datos antiguos desde hojas de cálculo.',
    iconName: 'database',
  },
  {
    id: 'audit',
    nombre: 'Auditoría Forense Inmutable',
    categoria: 'Sistema & IA',
    descripcion: 'Trazabilidad estricta de acciones, registros IP y marcas de tiempo.',
    iconName: 'shield',
  },
  {
    id: 'roles',
    nombre: 'Roles y Permisos de Usuarios',
    categoria: 'Sistema & IA',
    descripcion: 'Matriz de privilegios, seguridad RBAC y perfiles de acceso.',
    iconName: 'lock',
  },
  {
    id: 'buzon',
    nombre: 'Buzón Corporativo & Alertas',
    categoria: 'Sistema & IA',
    descripcion: 'Comunicación interna entre sede matriz, sucursales y alertas operativas.',
    iconName: 'bell',
  },
  {
    id: 'ia',
    nombre: 'Diagnóstico IA de Radiografías',
    categoria: 'Sistema & IA',
    descripcion: 'Visión artificial asistida para detección de caries y patologías óseas.',
    iconName: 'star',
  },
  {
    id: 'soporte',
    nombre: 'Mesa de Ayuda & Soporte TI',
    categoria: 'Sistema & IA',
    descripcion: 'Apertura de tickets de asistencia y soporte técnico directo.',
    iconName: 'headset',
  },
];

export interface TenantFeature {
  id: string;
  nombre: string;
  categoria?: 'Clínico' | 'Operativo' | 'Finanzas' | 'Sistema & IA';
  descripcion?: string;
  iconName?: IconName;
  bloqueado: boolean;
  motivoBloqueo?: string;
}

export const buildTenantFeatures = (blockedMap: Record<string, string> = {}): TenantFeature[] => {
  return ALL_SYSTEM_MODULES.map((m) => ({
    id: m.id,
    nombre: m.nombre,
    categoria: m.categoria,
    descripcion: m.descripcion,
    iconName: m.iconName,
    bloqueado: Boolean(blockedMap[m.id]),
    motivoBloqueo: blockedMap[m.id] || undefined,
  }));
};

export const ensureAllFeatures = (funciones: TenantFeature[] = []): TenantFeature[] => {
  const existingMap = new Map(funciones.map((f) => [f.id, f]));
  return ALL_SYSTEM_MODULES.map((m) => {
    const existing = existingMap.get(m.id);
    if (existing) {
      return {
        ...existing,
        categoria: m.categoria,
        descripcion: existing.descripcion || m.descripcion,
        iconName: existing.iconName || m.iconName,
      };
    }
    return {
      id: m.id,
      nombre: m.nombre,
      categoria: m.categoria,
      descripcion: m.descripcion,
      iconName: m.iconName,
      bloqueado: false,
    };
  });
};

export interface TenantData {
  id: string;
  nombre: string;
  modalidad?: 'clinica' | 'independiente';
  ruc: string;
  documentoTipo?: 'RUC' | 'DNI' | 'CE';
  documentoNumero?: string;
  copTitular?: string;
  tipo: 'master' | 'subordinado' | 'franquicia' | 'piloto' | 'independiente';
  plan: string;
  estado: 'Activo' | 'Restringido' | 'Piloto';
  baseDatos: string;
  almacenamiento: string;
  usuariosCount: number;
  usuarios: TenantUserBranch[];
  funciones: TenantFeature[];
  sucursales: SucursalData[];
}

export const INITIAL_TENANTS: TenantData[] = [
  {
    id: 'TENANT-001',
    nombre: 'Dental FC — Sede Principal Surco',
    modalidad: 'clinica',
    ruc: '20601234567',
    documentoTipo: 'RUC',
    documentoNumero: '20601234567',
    tipo: 'master',
    plan: 'Enterprise Titanium Core',
    estado: 'Activo',
    baseDatos: 'dentalfc_tenant_master',
    almacenamiento: '14.8 GB / Ilimitado',
    usuariosCount: 18,
    usuarios: [
      { id: 'U-101', nombre: 'Admin Maestro (Tú)', rol: 'Super Administrador Global', email: 'root@dentalfc.pe', estado: 'Activo', avatarInitials: 'AM' },
      { id: 'U-102', nombre: 'Dr. Fernando Silva Castro', rol: 'Director Médico de Sede', email: 'fsilva@dentalfc.pe', estado: 'Activo', avatarInitials: 'FS' },
      { id: 'U-103', nombre: 'Dra. Patricia Lima Wong', rol: 'Jefa de Cirugía y Ortodoncia', email: 'plima@dentalfc.pe', estado: 'Activo', avatarInitials: 'PL' },
      { id: 'U-104', nombre: 'Jorge Linares Ramos', rol: 'Supervisor de Caja y Tesorería', email: 'jlinares@dentalfc.pe', estado: 'Activo', avatarInitials: 'JL' },
    ],
    funciones: buildTenantFeatures({}),
    sucursales: [
      { id: 'SUC-001', nombre: 'Sede Principal Surco', direccion: 'Av. Primavera 1050, Santiago de Surco', telefono: '01 445 8890', consultoriosCount: 4, estado: 'Activa', esMatriz: true },
      { id: 'SUC-002', nombre: 'Sede Chacarilla', direccion: 'Calle Monterrey 341, Chacarilla, Surco', telefono: '01 445 9922', consultoriosCount: 3, estado: 'Activa' },
      { id: 'SUC-003', nombre: 'Sede Polo Express', direccion: 'Av. El Polo 670, Santiago de Surco', telefono: '01 445 3311', consultoriosCount: 2, estado: 'Activa' },
    ],
  },
  {
    id: 'TENANT-002',
    nombre: 'Dental FC — Sede Miraflores',
    modalidad: 'clinica',
    ruc: '20601234568',
    documentoTipo: 'RUC',
    documentoNumero: '20601234568',
    tipo: 'subordinado',
    plan: 'Clínico Profesional',
    estado: 'Activo',
    baseDatos: 'dentalfc_tenant_miraflores',
    almacenamiento: '6.2 GB / 25 GB',
    usuariosCount: 11,
    usuarios: [
      { id: 'U-201', nombre: 'Dr. Alejandro Soto Vega', rol: 'Coordinador Clínico Sede', email: 'asoto@miraflores.dentalfc.pe', estado: 'Activo', avatarInitials: 'AS' },
      { id: 'U-202', nombre: 'Dra. Lucía Méndez Ruiz', rol: 'Especialista en Endodoncia', email: 'lmendez@miraflores.dentalfc.pe', estado: 'Activo', avatarInitials: 'LM' },
      { id: 'U-203', nombre: 'Carlos Quispe Gómez', rol: 'Recepción y Admisión', email: 'cquispe@miraflores.dentalfc.pe', estado: 'Activo', avatarInitials: 'CQ' },
    ],
    funciones: buildTenantFeatures({
      excel: 'Requiere autorización expresa del Admin Maestro',
      audit: 'Privilegio exclusivo del Master Tenant',
    }),
    sucursales: [
      { id: 'SUC-201', nombre: 'Sede Principal Larco', direccion: 'Av. Larco 456, Int. 302, Miraflores', telefono: '01 242 1199', consultoriosCount: 3, estado: 'Activa', esMatriz: true },
      { id: 'SUC-202', nombre: 'Sede Benavides Express', direccion: 'Av. Benavides 1820, Miraflores', telefono: '01 242 8844', consultoriosCount: 2, estado: 'Activa' },
    ],
  },
  {
    id: 'TENANT-003',
    nombre: 'Dental FC — Sede San Isidro',
    modalidad: 'clinica',
    ruc: '20601234569',
    documentoTipo: 'RUC',
    documentoNumero: '20601234569',
    tipo: 'subordinado',
    plan: 'Estándar Clínico',
    estado: 'Activo',
    baseDatos: 'dentalfc_tenant_sanisidro',
    almacenamiento: '4.1 GB / 15 GB',
    usuariosCount: 7,
    usuarios: [
      { id: 'U-301', nombre: 'Dra. Vanessa Paredes', rol: 'Especialista en Carillas y Diseño', email: 'vparedes@sanisidro.dentalfc.pe', estado: 'Activo', avatarInitials: 'VP' },
      { id: 'U-302', nombre: 'Dr. Gonzalo Alarcón', rol: 'Periodoncia e Implantes', email: 'galarcon@sanisidro.dentalfc.pe', estado: 'Activo', avatarInitials: 'GA' },
      { id: 'U-303', nombre: 'Elena Castillo Vera', rol: 'Cajera de Consultorio', email: 'ecastillo@sanisidro.dentalfc.pe', estado: 'Activo', avatarInitials: 'EC' },
    ],
    funciones: buildTenantFeatures({
      excel: 'Función bloqueada por suscripción',
      audit: 'Función reservada para el Admin Central',
      ia: 'Módulo opcional no contratado',
    }),
    sucursales: [
      { id: 'SUC-301', nombre: 'Sede Navarrete', direccion: 'Av. Rivera Navarrete 765, San Isidro', telefono: '01 421 8877', consultoriosCount: 2, estado: 'Activa', esMatriz: true },
    ],
  },
  {
    id: 'TENANT-004',
    nombre: 'Dental FC — Sede Los Olivos',
    modalidad: 'clinica',
    ruc: '20609876543',
    documentoTipo: 'RUC',
    documentoNumero: '20609876543',
    tipo: 'franquicia',
    plan: 'Franquicia Convenio',
    estado: 'Restringido',
    baseDatos: 'dentalfc_tenant_losolivos',
    almacenamiento: '8.9 GB / 20 GB',
    usuariosCount: 12,
    usuarios: [
      { id: 'U-401', nombre: 'Dr. Manuel Becerra', rol: 'Titular Franquiciado', email: 'mbecerra@losolivos.dentalfc.pe', estado: 'Bloqueado', avatarInitials: 'MB' },
      { id: 'U-402', nombre: 'Dra. Diana Chávez', rol: 'Odontóloga General', email: 'dchavez@losolivos.dentalfc.pe', estado: 'Bloqueado', avatarInitials: 'DC' },
    ],
    funciones: buildTenantFeatures({
      odonto: 'Acceso congelado por mora administrativa',
      sunat: 'Acceso congelado por mora administrativa',
      caja: 'Modo solo lectura activado por Admin Maestro',
      excel: 'Bloqueado por Super Admin',
      audit: 'Bloqueado por Super Admin',
      ia: 'Bloqueado por Super Admin',
      soporte: 'Bloqueado por mora administrativa',
    }),
    sucursales: [
      { id: 'SUC-401', nombre: 'Sede Central Mayolo', direccion: 'Av. Antúnez de Mayolo 1204, Los Olivos', telefono: '01 521 9988', consultoriosCount: 2, estado: 'Inactiva', esMatriz: true },
    ],
  },
  {
    id: 'TENANT-005',
    nombre: 'Consultorio Dra. Lucía Méndez',
    modalidad: 'independiente',
    ruc: '',
    documentoTipo: 'DNI',
    documentoNumero: '45891234',
    copTitular: 'COP 31877',
    tipo: 'independiente',
    plan: 'Básico Monosede',
    estado: 'Activo',
    baseDatos: 'dentalfc_tenant_dramendez',
    almacenamiento: '1.2 GB / 10 GB',
    usuariosCount: 1,
    usuarios: [
      { id: 'U-501', nombre: 'Dra. Lucía Méndez Ruiz', rol: 'Odontólogo Titular Independiente', email: 'dra.mendez@consultorio.pe', estado: 'Activo', avatarInitials: 'LM' },
    ],
    funciones: buildTenantFeatures({
      sunat: 'Integración SUNAT desactivada (no requerida)',
      excel: 'No incluido en plan Monosede',
      audit: 'Reservado para planes corporativos',
      ia: 'Módulo opcional no contratado',
    }),
    sucursales: [
      { id: 'SUC-501', nombre: 'Consultorio Único San Borja', direccion: 'Av. Javier Prado Este 1420, Of. 405, San Borja', telefono: '981 345 678', consultoriosCount: 1, estado: 'Activa', esMatriz: true },
    ],
  },
];

export type ActiveTab = 'sedes' | 'matriz' | 'usuarios';
export type ModalTab = 'general' | 'sucursales' | 'modulos' | 'equipo';

export interface NewTenantFormState {
  modalidad: 'clinica' | 'independiente';
  nombre: string;
  documentoTipo: 'RUC' | 'DNI' | 'CE';
  documentoNumero: string;
  copTitular: string;
  tipo: 'subordinado' | 'franquicia' | 'independiente';
  plan: string;
  adminNombre: string;
  adminEmail: string;
}

export interface TenantsModuleProps {
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
  planes?: SubscriptionPlanDef[];
}

