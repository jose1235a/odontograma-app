import React, { useState, useEffect } from 'react';
import { Sidebar, ViewType } from './shared/components/Sidebar';
import { Topbar } from './shared/components/Topbar';
import { Toast } from './shared/components/Toast';
import { useTenant } from './shared/context/TenantContext';

// Módulos
import { DashboardModule } from './modules/dashboard/DashboardModule';
import { AgendaModule, AgendaEvent, INITIAL_AGENDA_CITAS } from './modules/agenda/AgendaModule';
import { CitasModule } from './modules/citas/CitasModule';
import { PacientesModule } from './modules/pacientes/PacientesModule';
import { CajaModule } from './modules/caja/CajaModule';
import { InventarioModule } from './modules/inventario/InventarioModule';
import { ReportesModule } from './modules/reportes/ReportesModule';
import { EquipoModule } from './modules/equipo/EquipoModule';
import { RolesModule } from './modules/roles/RolesModule';
import { AuditoriaModule } from './modules/auditoria/AuditoriaModule';
import { PlanesModule } from './modules/planes/PlanesModule';
import { ConfiguracionModule } from './modules/configuracion/ConfiguracionModule';
import { TratamientosModule } from './modules/tratamientos/TratamientosModule';
import { EspecialidadesModule } from './modules/especialidades/EspecialidadesModule';
import { SoporteModule } from './modules/soporte/SoporteModule';
import { TerminosModule } from './modules/terminos/TerminosModule';
import { ExcelImportModule } from './modules/excel/ExcelImportModule';
import { TenantsModule } from './modules/tenants/TenantsModule';
import { BuzonModule } from './modules/buzon/BuzonModule';
import { LibroReclamacionesModule } from './modules/reclamaciones/LibroReclamacionesModule';
import { LoginScreen } from './modules/auth/LoginScreen';

// Modales de Creación
import { NewCitaModal } from './shared/components/modals/NewCitaModal';
import { NewPacienteModal } from './shared/components/modals/NewPacienteModal';
import { NewCobroModal } from './shared/components/modals/NewCobroModal';
import { NewInsumoModal } from './shared/components/modals/NewInsumoModal';
import { NewDoctorModal } from './shared/components/modals/NewDoctorModal';
import { TermsModal } from './shared/components/modals/TermsModal';
import { UserProfileModal } from './shared/components/modals/UserProfileModal';

// Datos Iniciales
import {
  INITIAL_ALERTAS_TIENDAS,
  INITIAL_AUDITORIA,
  INITIAL_COMUNICADOS_PLATAFORMA,
  INITIAL_DOCS,
  INITIAL_ESPECIALIDADES,
  INITIAL_INSUMOS,
  INITIAL_PACIENTES,
  INITIAL_REPORTES,
  INITIAL_TRATAMIENTOS,
} from './shared/data/mockData';
import {
  AlertaTienda,
  AuthUser,
  ComunicadoPlataforma,
  Doctor,
  Especialidad,
  EventoAuditoria,
  Insumo,
  Paciente,
  ReporteItem,
  TratamientoCatalogo,
} from './shared/types/dental.types';
import { DEFAULT_SUBSCRIPTION_PLANS, SubscriptionPlanDef } from './shared/data/plansData';
import { getInsumosParaTratamiento } from './shared/data/insumosTratamientosMap';

export const App: React.FC = () => {
  const { activeTenant, tenants, setActiveTenantId } = useTenant();
  const [activeView, setActiveView] = useState<ViewType>('dashboard');

  // Autenticación de Usuario: Inicia siempre en pantalla de Login
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  // Especialidades Clínicas Multi-Sede
  const [especialidades, setEspecialidades] = useState<Especialidad[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_especialidades');
      if (saved) return JSON.parse(saved);
    } catch { }
    return INITIAL_ESPECIALIDADES;
  });

  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_especialidades', JSON.stringify(especialidades));
    } catch { }
  }, [especialidades]);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('nexora-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { }
    return 'dark';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Estados de datos
  const [pacientes, setPacientes] = useState<Paciente[]>(INITIAL_PACIENTES);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCS);
  const [tratamientos, setTratamientos] = useState<TratamientoCatalogo[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_tratamientos');
      if (saved) return JSON.parse(saved);
    } catch { }
    return INITIAL_TRATAMIENTOS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_tratamientos', JSON.stringify(tratamientos));
    } catch { }
  }, [tratamientos]);

  const [insumos, setInsumos] = useState<Insumo[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_insumos');
      if (saved) return JSON.parse(saved);
    } catch { }
    return INITIAL_INSUMOS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_insumos', JSON.stringify(insumos));
    } catch { }
  }, [insumos]);

  // Consumo opcional de insumos al realizar tratamientos en la clínica
  const handleConsumirInsumosPorTratamiento = (tratamientoId: string, tratamientoNombre: string) => {
    const trat = tratamientos.find((t) => t.id === tratamientoId || t.n.toLowerCase() === tratamientoNombre.toLowerCase());
    const insumosRequeridos = trat?.insumos_requeridos !== undefined
      ? trat.insumos_requeridos
      : getInsumosParaTratamiento(tratamientoId, tratamientoNombre);
    if (!insumosRequeridos || insumosRequeridos.length === 0) return;

    setInsumos((prevInsumos) =>
      prevInsumos.map((item) => {
        const gasto = insumosRequeridos.find(
          (g) => g.insumo_id === item.id || g.nombre_insumo.toLowerCase() === item.nombre.toLowerCase()
        );
        if (gasto) {
          const nuevoStock = Math.max(0, item.stockActual - gasto.cantidad);
          const min = item.stockMinimo;
          const estado: 'Normal' | 'Bajo' | 'Crítico' =
            nuevoStock <= Math.max(1, Math.floor(min * 0.25))
              ? 'Crítico'
              : nuevoStock <= min
                ? 'Bajo'
                : 'Normal';
          return {
            ...item,
            stockActual: nuevoStock,
            estado,
          };
        }
        return item;
      })
    );

    const resumenGasto = insumosRequeridos
      .map((g) => `${g.cantidad} ${g.unidad} de ${g.nombre_insumo}`)
      .join(', ');
    showToast(`Descuento automático de inventario: Se consumió ${resumenGasto} por "${tratamientoNombre}"`);
  };
  const [reportes, setReportes] = useState<ReporteItem[]>(INITIAL_REPORTES);
  const [auditoria, setAuditoria] = useState<EventoAuditoria[]>(INITIAL_AUDITORIA);
  const [selectedOdontoPatientId, setSelectedOdontoPatientId] = useState<number | undefined>(undefined);
  const [pacienteInitialTab, setPacienteInitialTab] = useState<
    'citas' | 'trat' | 'evoluciones' | 'recetas' | 'pagos' | 'datos' | 'odonto' | 'archivos' | 'consentimientos' | 'diagnosticos'
  >('citas');
  const [citas, setCitas] = useState<AgendaEvent[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_citas_agenda');
      if (saved) return JSON.parse(saved);
    } catch { }
    return INITIAL_AGENDA_CITAS;
  });

  // Planes de Suscripción Compartidos & Personalizados
  const [planes, setPlanes] = useState<SubscriptionPlanDef[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_planes');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch { }
    return DEFAULT_SUBSCRIPTION_PLANS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_planes', JSON.stringify(planes));
    } catch { }
  }, [planes]);

  const handleAddPlan = (newPlan: SubscriptionPlanDef) => {
    setPlanes((prev) => [newPlan, ...prev]);
  };

  const handleDeletePlan = (planId: string) => {
    setPlanes((prev) => prev.filter((p) => p.id !== planId));
  };

  // Estados de los 2 Buzones (Alertas a Tiendas & Comunicados de Programadores)
  const [alertasTiendas, setAlertasTiendas] = useState<AlertaTienda[]>(INITIAL_ALERTAS_TIENDAS);
  const [comunicadosPlataforma, setComunicadosPlataforma] = useState<ComunicadoPlataforma[]>(INITIAL_COMUNICADOS_PLATAFORMA);

  const handleToggleConfirmacionAlerta = (id: string) => {
    setAlertasTiendas((prev) =>
      prev.map((a) => (a.id === id ? { ...a, confirmada: !a.confirmada } : a))
    );
  };

  const handleArchivarAlerta = (id: string) => {
    setAlertasTiendas((prev) =>
      prev.map((a) => (a.id === id ? { ...a, estado: 'archivada' } : a))
    );
    showToast('Alerta archivada del buzón de tiendas');
  };

  const handleToggleLeidoComunicado = (id: string) => {
    setComunicadosPlataforma((prev) =>
      prev.map((c) => (c.id === id ? { ...c, leido: !c.leido } : c))
    );
  };

  const handleCrearAlertaTienda = (alerta: Omit<AlertaTienda, 'id' | 'confirmada' | 'confirmacionesCount'>) => {
    const newAlerta: AlertaTienda = {
      ...alerta,
      id: `ALT-${Date.now().toString().slice(-4)}`,
      confirmada: false,
      confirmacionesCount: 0,
    };
    setAlertasTiendas((prev) => [newAlerta, ...prev]);
  };

  const handleLanzarComunicadoDev = (comunicado: Omit<ComunicadoPlataforma, 'id' | 'leido'>) => {
    const newCom: ComunicadoPlataforma = {
      ...comunicado,
      id: `DEV-${Date.now().toString().slice(-4)}`,
      leido: false,
    };
    setComunicadosPlataforma((prev) => [newCom, ...prev]);
  };

  const unreadAlertsCount =
    alertasTiendas.filter((a) => a.estado === 'activa' && !a.confirmada).length +
    comunicadosPlataforma.filter((c) => !c.leido).length;

  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_citas_agenda', JSON.stringify(citas));
    } catch { }
  }, [citas]);

  // Estados de modales
  const [isNewCitaOpen, setIsNewCitaOpen] = useState(false);
  const [editingCita, setEditingCita] = useState<AgendaEvent | null>(null);
  const [isNewPacienteOpen, setIsNewPacienteOpen] = useState(false);
  const [isNewCobroOpen, setIsNewCobroOpen] = useState(false);
  const [isNewInsumoOpen, setIsNewInsumoOpen] = useState(false);
  const [isNewDoctorOpen, setIsNewDoctorOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedAgendaDoctorId, setSelectedAgendaDoctorId] = useState<string | undefined>(undefined);

  const handleUpdateUser = (updatedUser: AuthUser) => {
    setCurrentUser(updatedUser);
    try {
      localStorage.setItem('dentalfc_current_user', JSON.stringify(updatedUser));
    } catch (err) {
      console.warn('Could not persist updated user', err);
    }
  };

  // Notificación Toast
  const [toast, setToast] = useState<{
    show: boolean;
    msg: string;
    type: 'ok' | 'warn' | 'err' | 'info';
  }>({ show: false, msg: '', type: 'ok' });

  const showToast = (msg: string, type?: 'ok' | 'warn' | 'err' | string) => {
    const validTypes: Array<'ok' | 'warn' | 'err' | 'info'> = ['ok', 'warn', 'err', 'info'];
    const safeType = type && validTypes.includes(type as any) ? (type as 'ok' | 'warn' | 'err' | 'info') : 'ok';
    setToast({ show: true, msg, type: safeType });
    setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 3500);
  };

  const handleLoginSuccess = (user: AuthUser, tenantId: string) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('dentalfc_current_user', JSON.stringify(user));
    } catch { }
    setActiveTenantId(tenantId);
    showToast(`Bienvenido(a) Dr(a). ${user.nombre}. Acceso autenticado en ${user.sedeNombre || 'su clínica'}.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('dentalfc_current_user');
    } catch { }
    showToast('Sesión cerrada exitosamente');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('nexora-theme', theme);
    } catch { }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handlePedirStock = (nombreInsumo?: string) => {
    const text = nombreInsumo
      ? `Orden de reposición generada para: ${nombreInsumo}`
      : 'Orden de reposición generada para todos los insumos bajo stock mínimo';
    showToast(text);

    // Registro de auditoría automática
    const newAudit: EventoAuditoria = {
      id: Date.now(),
      fecha: '2026-10-24',
      hora: '11:25',
      usuario: 'Dr. Diego Mendoza',
      rol: 'Administrador',
      accion: 'Creó',
      modulo: 'Inventario',
      paciente: '-',
      detalle: text,
      ip: '192.168.1.24',
      dispositivo: 'Escritorio - Chrome',
    };
    setAuditoria((prev) => [newAudit, ...prev]);
  };

  const handleAjustarStock = (id: string, delta: number) => {
    setInsumos((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stockActual + delta);
          const pct = Math.round((newStock / item.stockMinimo) * 100);
          const estado = pct <= 20 ? 'Crítico' : pct <= 50 ? 'Bajo' : 'Normal';
          return {
            ...item,
            stockActual: newStock,
            porcentaje: Math.min(pct, 100),
            estado,
          };
        }
        return item;
      })
    );
    showToast(`Stock de insumo ${id} actualizado`);
  };

  const handleCreateCita = (cita: {
    id?: string;
    paciente: string;
    doctor: string;
    fecha: string;
    hora: string;
    duracion?: number;
    box?: string;
    estado?: string;
    tipo?: string;
    tratamiento: string;
    costo: number;
    metodo: string;
    notas?: string;
    tenantId?: string;
    sedeNombre?: string;
  }) => {
    const docObj = doctors.find((d) => d.id === cita.doctor);
    const targetTenantId = cita.tenantId || activeTenant.id;
    const targetTenant = tenants.find((t) => t.id === targetTenantId) || activeTenant;
    const targetSedeNombre = cita.sedeNombre || targetTenant.nombre;

    if (editingCita && citas.some((c) => c.id === editingCita.id)) {
      setCitas((prev) =>
        prev.map((c) =>
          c.id === editingCita.id
            ? {
              ...c,
              doctor: cita.doctor,
              paciente: cita.paciente,
              fecha: cita.fecha,
              hora: cita.hora,
              duracionMin: cita.duracion || c.duracionMin || 30,
              box: cita.box || c.box,
              estado: (cita.estado as any) || c.estado,
              tipo: cita.tipo || c.tipo,
              tratamiento: cita.tratamiento,
              costo: cita.costo,
              notas: cita.notas,
              tenantId: targetTenantId,
              sedeNombre: targetSedeNombre,
            }
            : c
        )
      );
      showToast(`Cita de ${cita.paciente} actualizada con éxito`);
      setEditingCita(null);
      setIsNewCitaOpen(false);
      return;
    }

    const newId = `c-${Date.now()}`;
    const newEvent: AgendaEvent = {
      id: newId,
      doctor: cita.doctor,
      paciente: cita.paciente,
      hc: `HC-00${Math.floor(100 + Math.random() * 900)}`,
      tratamiento: cita.tratamiento,
      hora: cita.hora,
      duracionMin: cita.duracion || 45,
      estado: (cita.estado as any) || 'Programada',
      tipo: cita.tipo || 'Consulta',
      costo: cita.costo,
      box: cita.box || docObj?.box || 'Consultorio 01 (Principal)',
      fecha: cita.fecha,
      telefono: '987 654 321',
      notas: cita.notas,
      tenantId: targetTenantId,
      sedeNombre: targetSedeNombre,
    };
    setCitas((prev) => [...prev, newEvent]);
    showToast(`Cita agendada para ${cita.paciente} en ${newEvent.box} (${targetSedeNombre}) el ${cita.fecha} a las ${cita.hora}`);
    setEditingCita(null);
    setIsNewCitaOpen(false);
  };

  const handleScheduleCitaFromPaciente = (pacienteNom?: string) => {
    setEditingCita({
      id: `prefill-${Date.now()}`,
      paciente: pacienteNom || '',
      doctor: doctors[0]?.id || 'D1',
      hc: '',
      tratamiento: 'Consulta y diagnóstico clínico',
      hora: '10:00',
      duracionMin: 30,
      box: 'Consultorio 01 (Principal - General)',
      estado: 'Programada',
      tipo: 'Consulta',
      costo: 80,
      fecha: new Date().toISOString().split('T')[0],
    });
    setIsNewCitaOpen(true);
  };

  const handleCreatePaciente = (
    data: Omit<Paciente, 'id' | 'fav'>,
    citaData?: {
      doctor: string;
      fecha: string;
      hora: string;
      duracion?: number;
      box?: string;
      tratamiento: string;
      costo: number;
      metodo: string;
      notas?: string;
      tenantId?: string;
      sedeNombre?: string;
    }
  ) => {
    const newId = pacientes.length > 0 ? Math.max(...pacientes.map((p) => p.id)) + 1 : 1;
    const targetTenantId = data.tenantId || activeTenant.id;
    const targetTenant = tenants.find((t) => t.id === targetTenantId) || activeTenant;
    const targetSedeNombre = data.sedeNombre || targetTenant.nombre;
    const newPaciente: Paciente = {
      ...data,
      id: newId,
      fav: false,
      tenantId: targetTenantId,
      sedeNombre: targetSedeNombre,
    };
    setPacientes((prev) => [newPaciente, ...prev]);

    if (citaData) {
      handleCreateCita({
        ...citaData,
        paciente: data.nom,
        tenantId: citaData.tenantId || targetTenantId,
        sedeNombre: citaData.sedeNombre || targetSedeNombre,
      });
      showToast(`Paciente ${data.nom} registrado y primera consulta agendada`);
    } else {
      showToast(`Paciente ${data.nom} registrado con éxito en ${targetSedeNombre}`);
    }
  };

  const handleUpdatePaciente = (updated: Paciente) => {
    setPacientes((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
    showToast(`Expediente de ${updated.nom} actualizado con éxito`);
  };

  const handleDeletePaciente = (id: number) => {
    const target = pacientes.find((p) => p.id === id);
    setPacientes((prev) => prev.filter((p) => p.id !== id));
    showToast(`Paciente ${target?.nom || ''} archivado del sistema`);
  };

  const handleCreateCobro = (item: ReporteItem) => {
    setReportes((prev) => [item, ...prev]);
    showToast(`Cobro de S/ ${item.m.toFixed(2)} registrado (${item.comp} ${item.nro})`);
  };

  const handleCreateInsumo = (item: Insumo) => {
    setInsumos((prev) => [item, ...prev]);
    showToast(`Insumo ${item.nombre} registrado con éxito`);
  };

  const handleCreateDoctor = (doctor: Doctor) => {
    if (editingDoctor) {
      setDoctors((prev) => prev.map((d) => (d.id === doctor.id ? doctor : d)));
      showToast(`Ficha clínica del ${doctor.nombre} (${doctor.cop}) actualizada con éxito`);
    } else {
      setDoctors((prev) => [doctor, ...prev]);
      const sedeInfo = doctor.sedeNombre ? ` en ${doctor.sedeNombre}` : '';
      showToast(`Especialista ${doctor.nombre} registrado${sedeInfo}`);
    }
    setEditingDoctor(null);
    setIsNewDoctorOpen(false);
  };

  const handleOpenEditDoctor = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setIsNewDoctorOpen(true);
  };

  const handleDeleteDoctor = (doctorId: string) => {
    setDoctors((prev) => prev.filter((d) => d.id !== doctorId));
    showToast('Especialista retirado del equipo clínico');
  };

  const handleToggleFavorite = (id: number) => {
    setPacientes((prev) =>
      prev.map((p) => (p.id === id ? { ...p, fav: !p.fav } : p))
    );
  };

  const handleOpenOdontograma = (pacienteId: number) => {
    setSelectedOdontoPatientId(pacienteId);
    setPacienteInitialTab('odonto');
    setActiveView('pacientes');
    const target = pacientes.find((p) => p.id === pacienteId);
    if (target) {
      showToast(`Abriendo Odontograma de ${target.nom}`);
    }
  };

  const renderCurrentModule = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <DashboardModule
            onNavigate={(view) => {
              if (view === 'odontograma') {
                handleOpenOdontograma(1);
              } else {
                setSelectedOdontoPatientId(undefined);
                setPacienteInitialTab('citas');
                setActiveView(view);
              }
            }}
            onOpenOdontograma={handleOpenOdontograma}
            insumos={insumos}
            citas={citas}
            doctors={doctors}
            onPedirStock={handlePedirStock}
            onOpenNewCita={() => {
              setEditingCita(null);
              setIsNewCitaOpen(true);
            }}
            onOpenTerms={() => setActiveView('terminos')}
          />
        );
      case 'agenda':
        return (
          <AgendaModule
            doctors={doctors}
            citas={citas}
            initialDoctorId={selectedAgendaDoctorId}
            onUpdateCitas={setCitas}
            onOpenNewCita={(prefill) => {
              if (prefill) {
                setEditingCita({
                  id: `prefill-${Date.now()}`,
                  paciente: '',
                  doctor: prefill.doctorId || doctors[0]?.id || 'D1',
                  hc: '',
                  tratamiento: 'Consulta y diagnóstico clínico',
                  hora: prefill.hora || '10:00',
                  duracionMin: 30,
                  box: 'Consultorio 01 (Principal - General)',
                  estado: 'Programada',
                  tipo: 'Consulta',
                  costo: 80,
                  fecha: prefill.fecha || new Date().toISOString().split('T')[0],
                });
              } else {
                setEditingCita(null);
              }
              setIsNewCitaOpen(true);
            }}
            onEditCita={(cita) => {
              setEditingCita(cita);
              setIsNewCitaOpen(true);
            }}
            onOpenPatientFicha={(pacienteNom) => {
              const found = pacientes.find((p) =>
                p.nom.toLowerCase().includes(pacienteNom.toLowerCase())
              );
              if (found) {
                setSelectedOdontoPatientId(found.id);
                setPacienteInitialTab('citas');
                setActiveView('pacientes');
              } else {
                setSelectedOdontoPatientId(undefined);
                setPacienteInitialTab('citas');
                setActiveView('pacientes');
              }
            }}
            onOpenHistoria={(pacienteNom) => {
              const found = pacientes.find((p) =>
                p.nom.toLowerCase().includes(pacienteNom.toLowerCase())
              );
              if (found) {
                handleOpenOdontograma(found.id);
              } else {
                setSelectedOdontoPatientId(undefined);
                setPacienteInitialTab('odonto');
                setActiveView('pacientes');
              }
            }}
            onOpenCitasModule={() => setActiveView('citas')}
            onShowToast={showToast}
          />
        );
      case 'citas':
        return (
          <CitasModule
            citas={citas}
            doctors={doctors}
            pacientes={pacientes}
            onOpenNewCita={() => {
              setEditingCita(null);
              setIsNewCitaOpen(true);
            }}
            onEditCita={(cita) => {
              setEditingCita(cita);
              setIsNewCitaOpen(true);
            }}
            onUpdateCitaStatus={(id, nuevoEstado) => {
              setCitas((prev) =>
                prev.map((c) => (c.id === id ? { ...c, estado: nuevoEstado } : c))
              );
            }}
            onOpenPatientFicha={(pacienteNom) => {
              const found = pacientes.find((p) =>
                p.nom.toLowerCase().includes(pacienteNom.toLowerCase())
              );
              if (found) {
                setSelectedOdontoPatientId(found.id);
                setPacienteInitialTab('citas');
                setActiveView('pacientes');
              } else {
                setSelectedOdontoPatientId(undefined);
                setPacienteInitialTab('citas');
                setActiveView('pacientes');
              }
            }}
            onOpenAgenda={() => setActiveView('agenda')}
            onShowToast={showToast}
          />
        );
      case 'pacientes':
        return (
          <PacientesModule
            pacientes={pacientes}
            doctors={doctors}
            selectedPacienteIdProp={selectedOdontoPatientId}
            initialTabProp={pacienteInitialTab}
            onOpenNewPaciente={() => setIsNewPacienteOpen(true)}
            onOpenOdontograma={handleOpenOdontograma}
            onOpenHistoria={handleOpenOdontograma}
            onToggleFavorite={handleToggleFavorite}
            onUpdatePaciente={handleUpdatePaciente}
            onDeletePaciente={handleDeletePaciente}
            onConsumirInsumos={handleConsumirInsumosPorTratamiento}
            onScheduleCita={handleScheduleCitaFromPaciente}
          />
        );
      case 'odontograma':
      case 'historia':
      case 'clinico':
        return (
          <PacientesModule
            pacientes={pacientes}
            doctors={doctors}
            selectedPacienteIdProp={selectedOdontoPatientId || 1}
            initialTabProp="odonto"
            onOpenNewPaciente={() => setIsNewPacienteOpen(true)}
            onOpenOdontograma={handleOpenOdontograma}
            onOpenHistoria={handleOpenOdontograma}
            onToggleFavorite={handleToggleFavorite}
            onUpdatePaciente={handleUpdatePaciente}
            onDeletePaciente={handleDeletePaciente}
            onConsumirInsumos={handleConsumirInsumosPorTratamiento}
            onScheduleCita={handleScheduleCitaFromPaciente}
          />
        );
      case 'caja':
        return (
          <CajaModule
            reportes={reportes}
            doctors={doctors}
            pacientes={pacientes}
            onShowToast={showToast}
            onNavigate={setActiveView}
          />
        );
      case 'inventario':
        return (
          <InventarioModule
            insumos={insumos}
            onOpenNewInsumo={() => setIsNewInsumoOpen(true)}
            onPedirStock={handlePedirStock}
            onAjustarStock={handleAjustarStock}
          />
        );
      case 'reportes':
        return (
          <ReportesModule
            doctors={doctors}
            reportes={reportes}
            pacientes={pacientes}
            onNavigate={setActiveView}
            onShowToast={showToast}
          />
        );
      case 'equipo':
        return (
          <EquipoModule
            doctors={doctors}
            onOpenNewDoctor={() => {
              setEditingDoctor(null);
              setIsNewDoctorOpen(true);
            }}
            onEditDoctor={handleOpenEditDoctor}
            onDeleteDoctor={handleDeleteDoctor}
            onNavigateAgenda={(doctorId) => {
              setSelectedAgendaDoctorId(doctorId);
              setActiveView('agenda');
              const doc = doctors.find((d) => d.id === doctorId);
              showToast(`Abriendo agenda del ${doc?.nombre || 'especialista'}`);
            }}
            onShowToast={showToast}
          />
        );
      case 'roles':
        return <RolesModule onShowToast={showToast} />;
      case 'planes':
        return (
          <PlanesModule
            planes={planes}
            onAddPlan={handleAddPlan}
            onDeletePlan={handleDeletePlan}
            onShowToast={showToast}
          />
        );
      case 'especialidades':
        return (
          <EspecialidadesModule
            especialidades={especialidades}
            onUpdateEspecialidades={setEspecialidades}
            onNavigateEquipo={(espNombre) => {
              setActiveView('equipo');
              if (espNombre) {
                showToast(`Filtrando equipo médico por ${espNombre}`);
              }
            }}
            doctors={doctors}
            onShowToast={showToast}
          />
        );
      case 'configuracion':
        return (
          <ConfiguracionModule
            onShowToast={showToast}
            onNavigate={(view) => setActiveView(view as any)}
            especialidades={especialidades}
            onUpdateEspecialidades={setEspecialidades}
          />
        );
      case 'excel-import':
        return <ExcelImportModule onShowToast={showToast} />;
      case 'tenants':
        return <TenantsModule planes={planes} onShowToast={showToast} />;
      case 'auditoria':
        return <AuditoriaModule auditoria={auditoria} onShowToast={showToast} />;
      case 'tratamientos':
        return (
          <TratamientosModule
            tratamientos={tratamientos}
            onUpdateTratamientos={setTratamientos}
            onShowToast={showToast}
          />
        );
      case 'buzon':
        return (
          <BuzonModule
            alertasTiendas={alertasTiendas}
            comunicadosPlataforma={comunicadosPlataforma}
            onToggleConfirmacionAlerta={handleToggleConfirmacionAlerta}
            onArchivarAlerta={handleArchivarAlerta}
            onToggleLeidoComunicado={handleToggleLeidoComunicado}
            onCrearAlertaTienda={handleCrearAlertaTienda}
            onLanzarComunicadoDev={handleLanzarComunicadoDev}
            onShowToast={showToast}
          />
        );
      case 'soporte':
        return <SoporteModule onShowToast={showToast} />;
      case 'terminos':
        return <TerminosModule onShowToast={showToast} />;
      case 'reclamaciones':
        return <LibroReclamacionesModule currentUser={currentUser} onShowToast={showToast} />;
      default:
        return (
          <DashboardModule
            onNavigate={setActiveView}
            insumos={insumos}
            onPedirStock={handlePedirStock}
            onOpenNewCita={() => {
              setEditingCita(null);
              setIsNewCitaOpen(true);
            }}
            onOpenTerms={() => setActiveView('terminos')}
          />
        );
    }
  };

  if (!currentUser) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app">
      <Sidebar
        activeView={activeView}
        onNavigate={(view) => {
          setSelectedOdontoPatientId(undefined);
          setPacienteInitialTab('citas');
          setActiveView(view);
        }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenTerms={() => setActiveView('terminos')}
        onLogout={handleLogout}
        onOpenProfile={() => setIsProfileOpen(true)}
        currentUser={currentUser}
        pacientesCount={pacientes.length}
        buzonCount={unreadAlertsCount}
        citasCount={citas.length}
      />

      <div className="main" style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar
          activeView={activeView}
          theme={theme}
          onToggleTheme={toggleTheme}
          onToggleMenu={() => setSidebarOpen(!sidebarOpen)}
          onOpenTerms={() => setActiveView('terminos')}
          onOpenBuzon={() => setActiveView('buzon')}
          onLogout={handleLogout}
          onOpenProfile={() => setIsProfileOpen(true)}
          currentUser={currentUser}
          unreadAlertsCount={unreadAlertsCount}
        />

        <main className="content" style={{ padding: '24px 28px', flex: 1 }}>
          {renderCurrentModule()}
        </main>
      </div>

      {/* Modales de Creación y Marco Legal */}
      <NewCitaModal
        isOpen={isNewCitaOpen}
        onClose={() => {
          setIsNewCitaOpen(false);
          setEditingCita(null);
        }}
        doctors={doctors}
        pacientes={pacientes}
        onSubmit={handleCreateCita}
        initialData={editingCita}
      />

      <NewPacienteModal
        isOpen={isNewPacienteOpen}
        onClose={() => setIsNewPacienteOpen(false)}
        doctors={doctors}
        onSubmit={handleCreatePaciente}
      />

      <NewCobroModal
        isOpen={isNewCobroOpen}
        onClose={() => setIsNewCobroOpen(false)}
        pacientes={pacientes}
        doctors={doctors}
        onSubmit={handleCreateCobro}
      />

      <NewInsumoModal
        isOpen={isNewInsumoOpen}
        onClose={() => setIsNewInsumoOpen(false)}
        onSubmit={handleCreateInsumo}
      />

      <NewDoctorModal
        isOpen={isNewDoctorOpen}
        onClose={() => {
          setIsNewDoctorOpen(false);
          setEditingDoctor(null);
        }}
        onSubmit={handleCreateDoctor}
        initialData={editingDoctor}
      />

      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        currentUser={currentUser}
        onUpdateUser={handleUpdateUser}
        onShowToast={showToast}
      />

      {/* Notificación Toast */}
      <Toast
        message={toast.msg}
        visible={toast.show}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
};

export default App;
