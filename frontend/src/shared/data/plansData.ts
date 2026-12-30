export interface SubscriptionPlanDef {
  id: string;
  nombre: string;
  badge?: string;
  descripcion: string;
  precioMensual: number;
  precioAnual: number;
  almacenamiento: string;
  limiteSedes: string;
  limiteUsuarios: string;
  features: string[];
  isCustom?: boolean;
  isCurrent?: boolean;
  ctaText?: string;
  ctaVariant?: 'secondary' | 'current' | 'emerald';
}

export const DEFAULT_SUBSCRIPTION_PLANS: SubscriptionPlanDef[] = [
  {
    id: 'enterprise',
    nombre: 'Enterprise Titanium Core',
    badge: 'MÁXIMA CAPACIDAD',
    descripcion: 'Corporaciones odontológicas con sedes ilimitadas y soporte VIP.',
    precioMensual: 399,
    precioAnual: 319,
    almacenamiento: 'Ilimitado',
    limiteSedes: 'Multisede Ilimitada',
    limiteUsuarios: 'Usuarios Ilimitados',
    ctaText: 'Elegir Plan',
    ctaVariant: 'emerald',
    features: [
      'Gestión Multisede y Franquicias Ilimitada',
      'Pacientes e Historias Clínicas Ilimitadas',
      'Odontograma 3D interactivo FDI completo',
      'Módulo de Finanzas, Comprobantes Internos y Comisiones',
      'Almacenamiento Ilimitado de Radiografías HD',
      'Copias de seguridad automáticas diarias',
      'Gerente de cuenta dedicado y Soporte VIP 24/7',
    ],
  },
  {
    id: 'pro',
    nombre: 'Clínico Profesional',
    badge: 'MÁS POPULAR',
    descripcion: 'Policlínicos y centros médicos en expansión multi-sillón.',
    precioMensual: 199,
    precioAnual: 159,
    almacenamiento: '25 GB',
    limiteSedes: 'Hasta 5 Sedes',
    limiteUsuarios: 'Hasta 5 Usuarios activos',
    isCurrent: true,
    ctaText: 'Plan Actual',
    ctaVariant: 'current',
    features: [
      'Agenda y Planificador Semanal',
      'Pacientes ilimitados',
      'Odontograma interactivo FDI',
      'Historias clínicas completas con firma digital',
      'Hasta 5 Sedes y hasta 5 usuarios concurrentes',
      'Almacenamiento en la Nube de 25 GB',
      'Soporte prioritario 24/7',
    ],
  },
  {
    id: 'estandar',
    nombre: 'Estándar Clínico',
    badge: 'EQUILIBRADO',
    descripcion: 'Clínicas dentales con hasta 2 sedes y operaciones regulares.',
    precioMensual: 149,
    precioAnual: 119,
    almacenamiento: '15 GB',
    limiteSedes: 'Hasta 2 Sedes',
    limiteUsuarios: 'Hasta 3 Usuarios activos',
    ctaText: 'Elegir Plan',
    ctaVariant: 'secondary',
    features: [
      'Agenda digital y recordatorios',
      'Directorio de pacientes e historias clínicas',
      'Odontograma FDI básico',
      'Caja diaria y arqueo de turnos',
      'Hasta 2 Sedes y 3 usuarios activos',
      'Almacenamiento de 15 GB',
      'Soporte por correo electrónico',
    ],
  },
  {
    id: 'franquicia',
    nombre: 'Franquicia Convenio',
    badge: 'CORPORATIVO',
    descripcion: 'Franquicias dentales con auditoría centralizada y reportes.',
    precioMensual: 249,
    precioAnual: 199,
    almacenamiento: '20 GB',
    limiteSedes: 'Red Franquiciada',
    limiteUsuarios: 'Hasta 8 Usuarios activos',
    ctaText: 'Elegir Plan',
    ctaVariant: 'secondary',
    features: [
      'Auditoría forense centralizada',
      'Reportes financieros consolidados',
      'Control de stock entre sucursales',
      'Comprobantes internos y arqueo de caja',
      'Hasta 8 usuarios activos',
      'Almacenamiento de 20 GB',
      'Soporte telefónico prioritario',
    ],
  },
  {
    id: 'basico',
    nombre: 'Básico Monosede',
    badge: 'ODONTÓLOGO INDEP.',
    descripcion: 'Ideal para odontólogos independientes y consultorios unipersonales.',
    precioMensual: 99,
    precioAnual: 79,
    almacenamiento: '10 GB',
    limiteSedes: '1 Consultorio',
    limiteUsuarios: '1 Odontólogo / Usuario',
    ctaText: 'Elegir Plan',
    ctaVariant: 'secondary',
    features: [
      'Agenda de citas digital',
      'Registro de hasta 200 Pacientes',
      'Ficha clínica básica y odontograma',
      '1 Consultorio y 1 usuario (Sin requerir RUC)',
      'Caja diaria y recibos internos',
      'Almacenamiento de 10 GB',
      'Soporte por correo electrónico',
    ],
  },
];

