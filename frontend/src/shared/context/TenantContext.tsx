import React, { createContext, useContext, useState } from 'react';

export interface TenantClinic {
  id: string; // Ej: 'TENANT-001'
  tenantIdNum: number; // Ej: 1 (tenant_id de la tabla SQL)
  nombre: string; // Nombre Comercial completo (Ej: "Dental FC — Sede Matriz Surco" o "Consultorio Dra. Méndez")
  nombreCorto: string; // Nombre corto de marca
  modalidad?: 'clinica' | 'independiente'; // Empresa/Clínica o Odontólogo Independiente
  razonSocial: string; // Razón Social o Nombre del Titular
  ruc: string; // RUC 11 dígitos (opcional para odontólogos con DNI/CE o sin SUNAT)
  documentoTipo?: 'RUC' | 'DNI' | 'CE'; // Tipo de documento principal
  documentoNumero?: string; // Número de RUC, DNI o C.E.
  copTitular?: string; // N° de Colegiatura COP (para odontólogos independientes)
  correo: string; // Correo de contacto oficial
  telefono: string; // Teléfono fijo / celular
  whatsapp: string; // WhatsApp de citas y confirmaciones
  direccion: string; // Dirección del consultorio / sede
  slogan: string; // Slogan de la clínica o consultorio
  tipo: 'master' | 'subordinado' | 'franquicia' | 'piloto' | 'independiente';
  plan: string;
  estado: 'Activo' | 'Restringido' | 'Piloto';
  vistaPredeterminada?: 'cards' | 'tablas'; // Preferencia de visualización por clínica/consultorio: Tarjetas o Tablas
  logoUrl?: string; // Logotipo oficial o foto de perfil de la empresa / clínica / odontólogo
}

export type Tenant = TenantClinic;

export const INITIAL_TENANTS_DATA: TenantClinic[] = [
  {
    id: 'TENANT-001',
    tenantIdNum: 1,
    nombre: 'Dental FC — Sede Matriz Surco',
    nombreCorto: 'Dental FC Surco',
    modalidad: 'clinica',
    razonSocial: 'DENTAL FJL S.A.C.',
    ruc: '20601234567',
    documentoTipo: 'RUC',
    documentoNumero: '20601234567',
    correo: 'surco@dentalfc.pe',
    telefono: '01 445 8890',
    whatsapp: '+51 987 654 321',
    direccion: 'Av. Primavera 1050, Santiago de Surco, Lima',
    slogan: 'Clínica Odontológica Especializada',
    tipo: 'master',
    plan: 'Enterprise Titanium Core',
    estado: 'Activo',
    vistaPredeterminada: 'cards',
  },
  {
    id: 'TENANT-002',
    tenantIdNum: 2,
    nombre: 'Dental FC — Sede Miraflores',
    nombreCorto: 'Dental Miraflores',
    modalidad: 'clinica',
    razonSocial: 'DENTAL MIRAFLORES S.A.C.',
    ruc: '20601234568',
    documentoTipo: 'RUC',
    documentoNumero: '20601234568',
    correo: 'miraflores@dentalfc.pe',
    telefono: '01 242 1199',
    whatsapp: '+51 977 112 334',
    direccion: 'Av. Larco 456, Int. 302, Miraflores, Lima',
    slogan: 'Odontología Estética y Digital',
    tipo: 'subordinado',
    plan: 'Clínico Profesional',
    estado: 'Activo',
    vistaPredeterminada: 'tablas',
  },
  {
    id: 'TENANT-003',
    tenantIdNum: 3,
    nombre: 'Dental FC — Sede San Isidro',
    nombreCorto: 'Dental San Isidro',
    modalidad: 'clinica',
    razonSocial: 'ODONTO SAN ISIDRO S.A.C.',
    ruc: '20601234569',
    documentoTipo: 'RUC',
    documentoNumero: '20601234569',
    correo: 'sanisidro@dentalfc.pe',
    telefono: '01 421 9900',
    whatsapp: '+51 966 223 445',
    direccion: 'Av. Conquistadores 450, San Isidro, Lima',
    slogan: 'Implantología y Cirugía Avanzada',
    tipo: 'subordinado',
    plan: 'Estándar Clínico',
    estado: 'Activo',
    vistaPredeterminada: 'cards',
  },
  {
    id: 'TENANT-004',
    tenantIdNum: 4,
    nombre: 'Dental FC — Sede Los Olivos',
    nombreCorto: 'Dental Los Olivos',
    modalidad: 'clinica',
    razonSocial: 'CLÍNICA DENTAL NORTE S.A.C.',
    ruc: '20609876543',
    documentoTipo: 'RUC',
    documentoNumero: '20609876543',
    correo: 'losolivos@dentalfc.pe',
    telefono: '01 521 3344',
    whatsapp: '+51 955 334 556',
    direccion: 'Av. Antúnez de Mayolo 1240, Los Olivos, Lima',
    slogan: 'Odontopediatría e Integral Familiar',
    tipo: 'franquicia',
    plan: 'Franquicia Convenio',
    estado: 'Restringido',
    vistaPredeterminada: 'tablas',
  },
  {
    id: 'TENANT-005',
    tenantIdNum: 5,
    nombre: 'Consultorio Dra. Lucía Méndez',
    nombreCorto: 'Consultorio Dra. Méndez',
    modalidad: 'independiente',
    razonSocial: 'Lucía Méndez Ruiz',
    ruc: '',
    documentoTipo: 'DNI',
    documentoNumero: '45891234',
    copTitular: 'COP 31877',
    correo: 'dra.mendez@consultorio.pe',
    telefono: '981 345 678',
    whatsapp: '+51 981 345 678',
    direccion: 'Av. Javier Prado Este 1420, Of. 405, San Borja, Lima',
    slogan: 'Consultorio Odontológico Unipersonal',
    tipo: 'independiente',
    plan: 'Básico Monosede',
    estado: 'Activo',
    vistaPredeterminada: 'cards',
  },
];

const TENANTS_STORAGE_KEY = 'dentalfc_tenants_data';
const ACTIVE_TENANT_STORAGE_KEY = 'dentalfc_active_tenant_id';

interface TenantContextType {
  tenants: TenantClinic[];
  activeTenant: TenantClinic;
  setActiveTenantId: (tenantId: string) => void;
  updateActiveTenant: (updates: Partial<TenantClinic>) => void;
  createTenant: (tenant: Omit<TenantClinic, 'id'>) => void;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tenants, setTenants] = useState<TenantClinic[]>(() => {
    try {
      const saved = localStorage.getItem(TENANTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Usar INITIAL_TENANTS_DATA como respaldo
    }
    return INITIAL_TENANTS_DATA;
  });

  const [activeTenantId, setActiveTenantIdState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_TENANT_STORAGE_KEY);
      if (saved) {
        return saved;
      }
    } catch {
      // Fallback
    }
    return 'TENANT-001';
  });

  // Asegurar persistencia de tenants
  const saveTenants = (newTenants: TenantClinic[]) => {
    setTenants(newTenants);
    try {
      localStorage.setItem(TENANTS_STORAGE_KEY, JSON.stringify(newTenants));
    } catch {
      // Ignorar fallo de almacenamiento
    }
  };

  const activeTenant = tenants.find((t) => t.id === activeTenantId) || tenants[0];

  const setActiveTenantId = (id: string) => {
    if (tenants.some((t) => t.id === id)) {
      setActiveTenantIdState(id);
      try {
        localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, id);
      } catch {
        // Fallback
      }
    }
  };

  const updateActiveTenant = (updates: Partial<TenantClinic>) => {
    const updated = tenants.map((t) => (t.id === activeTenant.id ? { ...t, ...updates } : t));
    saveTenants(updated);
  };

  const createTenant = (newTenantData: Omit<TenantClinic, 'id'>) => {
    const newNum = tenants.length + 1;
    const newId = `TENANT-${String(newNum).padStart(3, '0')}`;
    const newTenant: TenantClinic = {
      ...newTenantData,
      id: newId,
      tenantIdNum: newNum,
      vistaPredeterminada: newTenantData.vistaPredeterminada || 'cards',
    };
    saveTenants([...tenants, newTenant]);
  };

  return (
    <TenantContext.Provider
      value={{
        tenants,
        activeTenant,
        setActiveTenantId,
        updateActiveTenant,
        createTenant,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant debe usarse dentro de un TenantProvider');
  }
  return context;
};

