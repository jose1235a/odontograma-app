import React, { useState, useMemo } from 'react';
import { useTenant } from '../../shared/context/TenantContext';
import { DEFAULT_SUBSCRIPTION_PLANS } from '../../shared/data/plansData';
import './TenantsModule.css';
import './TenantCard.css';

import {
  TenantsModuleProps,
  SubscriptionPlanDef,
  SUBSCRIPTION_PLANS,
  SucursalData,
  TenantData,
  NewTenantFormState,
  ActiveTab,
  ModalTab,
  INITIAL_TENANTS,
  ensureAllFeatures,
  buildTenantFeatures,
} from './types/tenants.types';

import { TenantsHeader } from './components/TenantsHeader';
import { TenantsMetricsStrip } from './components/TenantsMetricsStrip';
import { TenantsNavToolbar } from './components/TenantsNavToolbar';
import { TenantsSedesView } from './views/TenantsSedesView';
import { TenantsMatrizView } from './views/TenantsMatrizView';
import { TenantsUsuariosView, FederatedUser } from './views/TenantsUsuariosView';
import { ModalTenantDetail } from './modals/ModalTenantDetail';
import { ModalNewTenant } from './modals/ModalNewTenant';

export type { SubscriptionPlanDef, SucursalData };
export { SUBSCRIPTION_PLANS };

export const TenantsModule: React.FC<TenantsModuleProps> = ({
  onShowToast,
  planes = DEFAULT_SUBSCRIPTION_PLANS,
}) => {
  const activePlansList = planes && planes.length > 0 ? planes : DEFAULT_SUBSCRIPTION_PLANS;
  const { createTenant } = useTenant();
  const [tenants, setTenants] = useState<TenantData[]>(INITIAL_TENANTS);
  const [activeTab, setActiveTab] = useState<ActiveTab>('sedes');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('todos');

  // Modal de Gestión de Sede
  const [selectedTenant, setSelectedTenant] = useState<TenantData | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>('general');

  // Formulario de Creación de Sucursal
  const [showNewSucursalForm, setShowNewSucursalForm] = useState(false);
  const [newSucursalForm, setNewSucursalForm] = useState({
    nombre: '',
    direccion: '',
    telefono: '',
    consultoriosCount: 2,
  });

  // Modal Nueva Sede o Consultorio Independiente
  const [showNewTenantModal, setShowNewTenantModal] = useState(false);
  const [newTenantForm, setNewTenantForm] = useState<NewTenantFormState>({
    modalidad: 'clinica',
    nombre: '',
    documentoTipo: 'RUC',
    documentoNumero: '',
    copTitular: '',
    tipo: 'subordinado',
    plan: 'Clínico Profesional',
    adminNombre: '',
    adminEmail: '',
  });

  // Filtros para la subpestaña de Control de Módulos
  const [moduleCategoryFilter, setModuleCategoryFilter] = useState<string>('todos');
  const [moduleSearchQuery, setModuleSearchQuery] = useState<string>('');

  // Métricas consolidadas
  const totalSedes = tenants.length;
  const sedesActivas = tenants.filter((t) => t.estado === 'Activo').length;
  const totalUsuarios = tenants.reduce((acc, t) => acc + t.usuariosCount, 0);

  // Cambiar Plan de Suscripción de la Sede
  const handleChangeTenantPlan = (tenantId: string, newPlan: SubscriptionPlanDef) => {
    setTenants((prev) =>
      prev.map((t) => {
        if (t.id !== tenantId) return t;
        const usedMatch = t.almacenamiento.match(/^([\d.]+\s*GB)/i);
        const usedStr = usedMatch ? usedMatch[1] : '2.5 GB';
        const newAlmacenamiento = `${usedStr} / ${newPlan.almacenamiento}`;
        return {
          ...t,
          plan: newPlan.nombre,
          almacenamiento: newAlmacenamiento,
        };
      })
    );

    if (selectedTenant && selectedTenant.id === tenantId) {
      const usedMatch = selectedTenant.almacenamiento.match(/^([\d.]+\s*GB)/i);
      const usedStr = usedMatch ? usedMatch[1] : '2.5 GB';
      setSelectedTenant((prev) =>
        prev
          ? {
              ...prev,
              plan: newPlan.nombre,
              almacenamiento: `${usedStr} / ${newPlan.almacenamiento}`,
            }
          : null
      );
    }

    onShowToast?.(
      `Plan de la sede actualizado a: ${newPlan.nombre} (${newPlan.almacenamiento})`,
      'ok'
    );
  };

  // Alternar bloqueo de función individual
  const handleToggleFeatureLock = (tenantId: string, featureId: string) => {
    setTenants((prev) =>
      prev.map((t) => {
        if (t.id !== tenantId) return t;
        const allFuncs = ensureAllFeatures(t.funciones);
        const newFunciones = allFuncs.map((f) => {
          if (f.id !== featureId) return f;
          const nextState = !f.bloqueado;
          return {
            ...f,
            bloqueado: nextState,
            motivoBloqueo: nextState ? 'Bloqueado por el Administrador Maestro' : undefined,
          };
        });
        return { ...t, funciones: newFunciones };
      })
    );

    if (selectedTenant && selectedTenant.id === tenantId) {
      setSelectedTenant((prev) => {
        if (!prev) return null;
        const allFuncs = ensureAllFeatures(prev.funciones);
        return {
          ...prev,
          funciones: allFuncs.map((f) =>
            f.id === featureId
              ? {
                  ...f,
                  bloqueado: !f.bloqueado,
                  motivoBloqueo: !f.bloqueado ? 'Bloqueado por el Administrador Maestro' : undefined,
                }
              : f
          ),
        };
      });
    }

    onShowToast?.(`Módulo actualizado para '${tenantId}'`, 'ok');
  };

  // Alternar todos los módulos de una vez (Habilitar / Bloquear Todos)
  const handleToggleAllFeatures = (tenantId: string, enableAll: boolean) => {
    setTenants((prev) =>
      prev.map((t) => {
        if (t.id !== tenantId) return t;
        const allFuncs = ensureAllFeatures(t.funciones);
        const updated = allFuncs.map((f) => ({
          ...f,
          bloqueado: !enableAll,
          motivoBloqueo: !enableAll ? 'Bloqueado por el Administrador Maestro' : undefined,
        }));
        return { ...t, funciones: updated };
      })
    );

    if (selectedTenant && selectedTenant.id === tenantId) {
      setSelectedTenant((prev) => {
        if (!prev) return null;
        const allFuncs = ensureAllFeatures(prev.funciones);
        const updated = allFuncs.map((f) => ({
          ...f,
          bloqueado: !enableAll,
          motivoBloqueo: !enableAll ? 'Bloqueado por el Administrador Maestro' : undefined,
        }));
        return { ...prev, funciones: updated };
      });
    }

    onShowToast?.(
      enableAll
        ? 'Todos los módulos habilitados para esta sede.'
        : 'Todos los módulos bloqueados para esta sede.',
      'ok'
    );
  };

  // Alternar estado de la sede (Activo / Restringido)
  const handleToggleTenantStatus = (tenantId: string) => {
    const target = tenants.find((t) => t.id === tenantId);
    if (!target) return;
    if (target.tipo === 'master') {
      onShowToast?.('La Sede Matriz Principal no puede suspenderse.', 'warn');
      return;
    }

    const nextStatus = target.estado === 'Activo' ? 'Restringido' : 'Activo';
    setTenants((prev) =>
      prev.map((t) => (t.id === tenantId ? { ...t, estado: nextStatus } : t))
    );

    if (selectedTenant && selectedTenant.id === tenantId) {
      setSelectedTenant((prev) => (prev ? { ...prev, estado: nextStatus } : null));
    }

    onShowToast?.(
      `Sede ${target.nombre} cambió a estado ${nextStatus}.`,
      nextStatus === 'Activo' ? 'ok' : 'warn'
    );
  };

  // Impersonar sede
  const handleImpersonate = (tenant: TenantData) => {
    onShowToast?.(
      `Modo Impersonación activado para "${tenant.nombre}". Operando bajo contexto de sede.`,
      'ok'
    );
  };

  // Agregar nueva sucursal a la organización seleccionada
  const handleAddSucursal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTenant) return;
    if (!newSucursalForm.nombre.trim()) {
      onShowToast?.('Ingresa el nombre de la sucursal', 'warn');
      return;
    }

    const nextSucNum = (selectedTenant.sucursales?.length || 0) + 1;
    const newSucursal: SucursalData = {
      id: `SUC-${selectedTenant.id.replace('TENANT-', '')}${nextSucNum.toString().padStart(2, '0')}`,
      nombre: newSucursalForm.nombre.trim(),
      direccion: newSucursalForm.direccion.trim() || 'Dirección sin registrar',
      telefono: newSucursalForm.telefono.trim() || 'Sin teléfono',
      consultoriosCount: Number(newSucursalForm.consultoriosCount) || 2,
      estado: 'Activa',
      esMatriz: false,
    };

    const updatedSucursales = [...(selectedTenant.sucursales || []), newSucursal];
    const updatedTenant = { ...selectedTenant, sucursales: updatedSucursales };

    setSelectedTenant(updatedTenant);
    setTenants((prev) => prev.map((t) => (t.id === selectedTenant.id ? updatedTenant : t)));

    createTenant({
      tenantIdNum: Number(selectedTenant.id.replace('TENANT-', '')) * 10 + nextSucNum,
      nombre: `${selectedTenant.nombre} — ${newSucursal.nombre}`,
      nombreCorto: newSucursal.nombre,
      modalidad: selectedTenant.modalidad || 'clinica',
      razonSocial: selectedTenant.nombre,
      ruc: selectedTenant.ruc,
      documentoTipo: selectedTenant.documentoTipo || (selectedTenant.ruc ? 'RUC' : 'DNI'),
      documentoNumero: selectedTenant.documentoNumero || selectedTenant.ruc,
      copTitular: selectedTenant.copTitular,
      correo: `sede.${newSucursal.nombre.toLowerCase().replace(/[^a-z0-9]/g, '')}@dentalfc.pe`,
      telefono: newSucursal.telefono,
      whatsapp: '+51 987 654 321',
      direccion: newSucursal.direccion,
      slogan: 'Atención Odontológica Especializada',
      tipo: 'subordinado',
      plan: selectedTenant.plan,
      estado: 'Activo',
    });

    setShowNewSucursalForm(false);
    setNewSucursalForm({ nombre: '', direccion: '', telefono: '', consultoriosCount: 2 });
    onShowToast?.(`Sucursal "${newSucursal.nombre}" creada y vinculada con éxito.`, 'ok');
  };

  // Alternar estado de sucursal
  const handleToggleSucursalStatus = (sucursalId: string) => {
    if (!selectedTenant) return;
    const targetSuc = selectedTenant.sucursales.find((s) => s.id === sucursalId);
    if (targetSuc?.esMatriz) {
      onShowToast?.('La sucursal matriz principal no puede desactivarse.', 'warn');
      return;
    }

    const updatedSucursales = selectedTenant.sucursales.map((s) => {
      if (s.id !== sucursalId) return s;
      const nextStatus = s.estado === 'Activa' ? 'Inactiva' : 'Activa';
      return { ...s, estado: nextStatus } as SucursalData;
    });

    const updatedTenant = { ...selectedTenant, sucursales: updatedSucursales };
    setSelectedTenant(updatedTenant);
    setTenants((prev) => prev.map((t) => (t.id === selectedTenant.id ? updatedTenant : t)));
    onShowToast?.(`Estado de la sucursal actualizado.`, 'ok');
  };

  // Crear nueva sede o consultorio independiente
  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTenantForm.nombre.trim() || !newTenantForm.documentoNumero.trim()) {
      onShowToast?.('Ingresa nombre y número de documento (DNI, C.E. o RUC)', 'warn');
      return;
    }

    const isIndep = newTenantForm.modalidad === 'independiente';
    const docNum = newTenantForm.documentoNumero.trim();
    const rucValue = newTenantForm.documentoTipo === 'RUC' ? docNum : '';
    const copValue = newTenantForm.copTitular.trim() || undefined;
    const newId = `TENANT-${String(tenants.length + 1).padStart(3, '0')}`;
    const slug = newTenantForm.nombre.toLowerCase().replace(/[^a-z0-9]/g, '');
    const planObj =
      activePlansList.find((p) => p.nombre === newTenantForm.plan) ||
      SUBSCRIPTION_PLANS.find((p) => p.nombre === newTenantForm.plan) ||
      SUBSCRIPTION_PLANS[1];

    const blockedModules: Record<string, string> = {
      sunat: 'Integración SUNAT desactivada (próximamente)',
      ...(newTenantForm.tipo === 'franquicia'
        ? { excel: 'Bloqueado por esquema de franquicia', audit: 'Reservado a Matriz' }
        : {}),
      ...(isIndep
        ? { excel: 'No incluido en plan unipersonal', audit: 'Reservado para planes corporativos' }
        : {}),
    };

    const newTenant: TenantData = {
      id: newId,
      nombre: newTenantForm.nombre.trim(),
      modalidad: newTenantForm.modalidad,
      ruc: rucValue,
      documentoTipo: newTenantForm.documentoTipo,
      documentoNumero: docNum,
      copTitular: copValue,
      tipo: isIndep ? 'independiente' : newTenantForm.tipo,
      plan: newTenantForm.plan,
      estado: 'Activo',
      baseDatos: `dentalfc_tenant_${slug || 'nueva'}`,
      almacenamiento: `0.1 GB / ${planObj.almacenamiento}`,
      usuariosCount: 1,
      usuarios: [
        {
          id: `U-${tenants.length + 1}01`,
          nombre:
            newTenantForm.adminNombre.trim() ||
            (isIndep ? 'Odontólogo Titular' : 'Administrador de Sede'),
          rol: isIndep ? 'Odontólogo Titular Independiente' : 'Coordinador Clínico Sede',
          email:
            newTenantForm.adminEmail.trim() ||
            (isIndep
              ? `doctor@${slug || 'consultorio'}.pe`
              : `admin@${slug || 'sede'}.dentalfc.pe`),
          estado: 'Activo',
          avatarInitials: (newTenantForm.adminNombre.trim() || newTenantForm.nombre.trim())
            .slice(0, 2)
            .toUpperCase(),
        },
      ],
      funciones: buildTenantFeatures(blockedModules),
      sucursales: [
        {
          id: `SUC-${tenants.length + 1}01`,
          nombre: isIndep ? 'Consultorio Único' : `${newTenantForm.nombre.trim()} — Sede Matriz`,
          direccion: 'Dirección por registrar',
          telefono: 'Por registrar',
          consultoriosCount: isIndep ? 1 : 2,
          estado: 'Activa',
          esMatriz: true,
        },
      ],
    };

    setTenants((prev) => [...prev, newTenant]);
    createTenant({
      tenantIdNum: tenants.length + 1,
      nombre: newTenant.nombre,
      nombreCorto: newTenant.nombre.replace('Dental FC — ', '').trim(),
      modalidad: newTenantForm.modalidad,
      razonSocial: isIndep
        ? newTenantForm.adminNombre.trim() || newTenant.nombre
        : newTenant.nombre,
      ruc: rucValue,
      documentoTipo: newTenantForm.documentoTipo,
      documentoNumero: docNum,
      copTitular: copValue,
      correo:
        newTenantForm.adminEmail.trim() ||
        (isIndep
          ? `doctor@${slug || 'consultorio'}.pe`
          : `admin@${slug || 'sede'}.dentalfc.pe`),
      telefono: '01 000 0000',
      whatsapp: '+51 900 000 000',
      direccion: 'Dirección por registrar',
      slogan: isIndep
        ? 'Consultorio Odontológico Unipersonal'
        : 'Clínica Odontológica Especializada',
      tipo: newTenant.tipo,
      plan: newTenant.plan,
      estado: 'Activo',
    });

    setShowNewTenantModal(false);
    setNewTenantForm({
      modalidad: 'clinica',
      nombre: '',
      documentoTipo: 'RUC',
      documentoNumero: '',
      copTitular: '',
      tipo: 'subordinado',
      plan: 'Clínico Profesional',
      adminNombre: '',
      adminEmail: '',
    });
    onShowToast?.(
      isIndep
        ? `Consultorio '${newTenant.nombre}' creado con éxito.`
        : `Sede '${newTenant.nombre}' aprovisionada con éxito.`,
      'ok'
    );
  };

  // Filtrado de sedes y consultorios
  const filteredTenants = useMemo(() => {
    return tenants.filter((t) => {
      const matchType = filterType === 'todos' || t.tipo === filterType;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        t.nombre.toLowerCase().includes(q) ||
        t.ruc.includes(q) ||
        (t.documentoNumero || '').includes(q) ||
        (t.copTitular || '').toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.plan.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [tenants, filterType, searchQuery]);

  // Lista aplanada de todos los usuarios
  const allUsers: FederatedUser[] = useMemo(() => {
    return tenants.flatMap((t) =>
      t.usuarios.map((u) => ({
        ...u,
        tenantId: t.id,
        tenantNombre: t.nombre,
        tenantTipo: t.tipo,
      }))
    );
  }, [tenants]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return allUsers.filter((u) => {
      const matchType = filterType === 'todos' || u.tenantTipo === filterType;
      const matchQuery =
        !q ||
        u.nombre.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.rol.toLowerCase().includes(q) ||
        u.tenantNombre.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [allUsers, filterType, searchQuery]);

  // Lista única de funciones para la matriz
  const allFeaturesList = INITIAL_TENANTS[0].funciones;

  // Funciones y métricas de la sede seleccionada en el modal
  const currentFeatures = useMemo(() => {
    if (!selectedTenant) return [];
    return ensureAllFeatures(selectedTenant.funciones);
  }, [selectedTenant]);

  const activeFeaturesCount = useMemo(() => {
    return currentFeatures.filter((f) => !f.bloqueado).length;
  }, [currentFeatures]);

  const blockedFeaturesCount = useMemo(() => {
    return currentFeatures.filter((f) => f.bloqueado).length;
  }, [currentFeatures]);

  const displayedFeatures = useMemo(() => {
    return currentFeatures.filter((f) => {
      const matchCat =
        moduleCategoryFilter === 'todos' || f.categoria?.toLowerCase() === moduleCategoryFilter.toLowerCase();
      const q = moduleSearchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        f.nombre.toLowerCase().includes(q) ||
        (f.descripcion && f.descripcion.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [currentFeatures, moduleCategoryFilter, moduleSearchQuery]);

  return (
    <section className="tenants-module">
      <TenantsHeader
        onAuditSchemas={() =>
          onShowToast?.('Aislamiento de esquemas PostgreSQL verificado: 100% aislado.', 'ok')
        }
        onOpenNewTenant={() => setShowNewTenantModal(true)}
      />

      <TenantsMetricsStrip
        totalSedes={totalSedes}
        sedesActivas={sedesActivas}
        totalUsuarios={totalUsuarios}
      />

      <TenantsNavToolbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tenantsCount={tenants.length}
        usersCount={allUsers.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterType={filterType}
        setFilterType={setFilterType}
      />

      {activeTab === 'sedes' && (
        <TenantsSedesView
          tenants={filteredTenants}
          onResetFilters={() => {
            setSearchQuery('');
            setFilterType('todos');
          }}
          onToggleStatus={handleToggleTenantStatus}
          onImpersonate={handleImpersonate}
          onSelectTenant={(tenant, tab) => {
            setSelectedTenant(tenant);
            setModalTab(tab);
            setShowNewSucursalForm(false);
          }}
        />
      )}

      {activeTab === 'matriz' && (
        <TenantsMatrizView
          tenants={tenants}
          allFeaturesList={allFeaturesList}
          onToggleFeatureLock={handleToggleFeatureLock}
        />
      )}

      {activeTab === 'usuarios' && (
        <TenantsUsuariosView
          users={filteredUsers}
          onInspectUser={(userName) =>
            onShowToast?.(`Inspeccionando credencial federada de ${userName}`, 'ok')
          }
        />
      )}

      {selectedTenant && (
        <ModalTenantDetail
          selectedTenant={selectedTenant}
          onClose={() => setSelectedTenant(null)}
          modalTab={modalTab}
          setModalTab={setModalTab}
          activePlansList={activePlansList}
          onChangeTenantPlan={handleChangeTenantPlan}
          onToggleTenantStatus={handleToggleTenantStatus}
          showNewSucursalForm={showNewSucursalForm}
          setShowNewSucursalForm={setShowNewSucursalForm}
          newSucursalForm={newSucursalForm}
          setNewSucursalForm={setNewSucursalForm}
          onAddSucursal={handleAddSucursal}
          onToggleSucursalStatus={handleToggleSucursalStatus}
          currentFeatures={currentFeatures}
          displayedFeatures={displayedFeatures}
          activeFeaturesCount={activeFeaturesCount}
          blockedFeaturesCount={blockedFeaturesCount}
          moduleCategoryFilter={moduleCategoryFilter}
          setModuleCategoryFilter={setModuleCategoryFilter}
          moduleSearchQuery={moduleSearchQuery}
          setModuleSearchQuery={setModuleSearchQuery}
          onToggleFeatureLock={handleToggleFeatureLock}
          onToggleAllFeatures={handleToggleAllFeatures}
          onSaveTenantChanges={() => {
            onShowToast?.(`Cambios guardados para ${selectedTenant.nombre}`, 'ok');
            setSelectedTenant(null);
          }}
        />
      )}

      <ModalNewTenant
        isOpen={showNewTenantModal}
        onClose={() => setShowNewTenantModal(false)}
        activePlansList={activePlansList}
        newTenantForm={newTenantForm}
        setNewTenantForm={setNewTenantForm}
        onCreateTenant={handleCreateTenant}
      />
    </section>
  );
};
