import React from 'react';
import { Icon, IconName } from './Icon';
import { useTenant } from '../context/TenantContext';
import { AuthUser } from '../types/dental.types';
import './Sidebar.css';

export type ViewType =
  | 'dashboard'
  | 'agenda'
  | 'citas'
  | 'pacientes'
  | 'odontograma'
  | 'tratamientos'
  | 'especialidades'
  | 'clinico'
  | 'caja'
  | 'inventario'
  | 'reportes'
  | 'equipo'
  | 'roles'
  | 'planes'
  | 'configuracion'
  | 'excel-import'
  | 'tenants'
  | 'historia'
  | 'auditoria'
  | 'terminos'
  | 'soporte'
  | 'buzon'
  | 'reclamaciones';

interface SidebarProps {
  activeView: ViewType;
  onNavigate: (view: ViewType) => void;
  isOpen: boolean;
  onClose: () => void;
  onOpenTerms?: () => void;
  onLogout?: () => void;
  onOpenProfile?: () => void;
  currentUser?: AuthUser | null;
  pacientesCount?: number;
  buzonCount?: number;
  citasCount?: number;
}

interface NavItemDef {
  id: ViewType;
  label: string;
  icon: IconName;
  count?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onNavigate,
  isOpen,
  onClose,
  onOpenTerms,
  onLogout,
  onOpenProfile,
  currentUser,
  pacientesCount,
  buzonCount,
  citasCount,
}) => {
  const { activeTenant } = useTenant();

  const principalItems: NavItemDef[] = [
    { id: 'dashboard', label: 'Panel General', icon: 'grid' },
    { id: 'buzon', label: 'Buzón & Alertas', icon: 'bell', count: buzonCount },
  ];

  const clinicoItems: NavItemDef[] = [
    { id: 'agenda', label: 'Agenda de Citas', icon: 'calendar' },
    { id: 'citas', label: 'Gestión de Citas', icon: 'list', count: citasCount },
    { id: 'pacientes', label: 'Pacientes y Clientes', icon: 'users', count: pacientesCount },
  ];

  const operacionesItems: NavItemDef[] = [
    { id: 'equipo', label: 'Equipo y Personal', icon: 'user' },
    { id: 'especialidades', label: 'Especialidades', icon: 'tag' },
    { id: 'tratamientos', label: 'Tratamientos', icon: 'card' },
    { id: 'inventario', label: 'Insumos', icon: 'layers' },
  ];

  const financieroItems: NavItemDef[] = [
    { id: 'caja', label: 'Caja y Pagos', icon: 'card' },
    { id: 'reportes', label: 'Reportes e Informes', icon: 'activity' },
  ];

  const saasItems: NavItemDef[] = [
    { id: 'planes', label: 'Suscripciones y Planes', icon: 'card' },
  ];

  const sistemaItems: NavItemDef[] = [
    { id: 'configuracion', label: 'Configuración', icon: 'settings' },
    { id: 'excel-import', label: 'Portear Excel a BD', icon: 'database' },
    { id: 'tenants', label: 'Clínicas y Consultorios', icon: 'layers' },
    { id: 'roles', label: 'Roles y Accesos', icon: 'lock' },
    { id: 'auditoria', label: 'Auditoría del Sistema', icon: 'shield' },
    { id: 'terminos', label: 'Términos y Condiciones', icon: 'file' },
    { id: 'reclamaciones', label: 'Libro de Reclamaciones', icon: 'book' },
    { id: 'soporte', label: 'Soporte Técnico', icon: 'headset' },
  ];

  const renderNavGroup = (label: string, items: NavItemDef[]) => (
    <>
      <div className="nav-label">{label}</div>
      {items.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${activeView === item.id ? 'active' : ''}`}
          onClick={() => {
            onNavigate(item.id);
            onClose();
          }}
        >
          <Icon name={item.icon} />
          <span>{item.label}</span>
          {item.count !== undefined && <span className="count">{item.count}</span>}
        </button>
      ))}
    </>
  );

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-logo" style={{ overflow: 'hidden' }}>
          {activeTenant.logoUrl ? (
            <img
              src={activeTenant.logoUrl}
              alt={activeTenant.nombre}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
            />
          ) : (
            <Icon name="tooth" size="lg" />
          )}
        </div>
        <div style={{ minWidth: 0, overflow: 'hidden' }}>
          <div
            className="brand-name"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
            title={activeTenant.nombre}
          >
            {activeTenant.nombreCorto || activeTenant.nombre}
          </div>
          <div
            className="brand-sub"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {activeTenant.slogan || 'Consultorio / Clínica Odontológica'}
          </div>
        </div>
      </div>

      <nav className="nav">
        {renderNavGroup('Principal', principalItems)}
        {renderNavGroup('Clínico', clinicoItems)}
        {renderNavGroup('Operaciones', operacionesItems)}
        {renderNavGroup('Financiero', financieroItems)}
        {renderNavGroup('Administración SaaS', saasItems)}
        {renderNavGroup('Sistema', sistemaItems)}
      </nav>

      {/* Apartado Legal y Normativo */}
      <div className="sidebar-legal-bar">
        <button
          type="button"
          className="sidebar-legal-btn"
          onClick={() => {
            onOpenTerms?.();
            onClose();
          }}
          title="Consultar Términos, Condiciones y Políticas de Privacidad"
        >
          <Icon name="shield" size="sm" />
          <span>Términos y Condiciones</span>
        </button>
      </div>

      <div
        className="side-foot"
        style={{ cursor: 'pointer' }}
        onClick={onOpenProfile}
        title={`Mi Perfil: ${currentUser?.nombre || 'Dr. Fernando Silva'} (Clic para ver y editar)`}
      >
        <div className="avatar alt2" style={{ position: 'relative', overflow: 'hidden' }}>
          {currentUser?.avatarUrl ? (
            <img src={currentUser.avatarUrl} alt={currentUser.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            currentUser?.avatarInitials || 'FS'
          )}
          <span style={{ position: 'absolute', bottom: 0, right: 0, width: '9px', height: '9px', borderRadius: '50%', background: 'var(--ok)', border: '2px solid var(--sidebar-bg)' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="who" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentUser?.nombre || 'Dr. Fernando Silva'}
          </div>
          <div className="role">{currentUser?.rol || 'Director Médico'}</div>
        </div>
        {onLogout && (
          <button
            type="button"
            className="icon-btn"
            style={{ color: 'var(--text-muted)', width: '28px', height: '28px' }}
            onClick={(e) => {
              e.stopPropagation();
              onLogout();
            }}
            title="Cerrar Sesión del Usuario"
          >
            <Icon name="log-out" size="sm" />
          </button>
        )}
      </div>
    </aside>
  );
};
