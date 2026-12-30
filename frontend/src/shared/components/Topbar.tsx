import React from 'react';
import { Icon, IconName } from './Icon';
import { ViewType } from './Sidebar';
import { useTenant } from '../context/TenantContext';
import { AuthUser } from '../types/dental.types';
import './Topbar.css';

interface TopbarProps {
  activeView: ViewType;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onToggleMenu: () => void;
  onOpenTerms?: () => void;
  onOpenBuzon?: () => void;
  onLogout?: () => void;
  onOpenProfile?: () => void;
  currentUser?: AuthUser | null;
  unreadAlertsCount?: number;
}

const VIEW_METADATA: Record<ViewType, { title: string; icon: IconName }> = {
  dashboard: { title: 'Panel General', icon: 'grid' },
  buzon: { title: 'Buzón de Alertas y Novedades Dual', icon: 'bell' },
  agenda: { title: 'Agenda de Citas', icon: 'calendar' },
  citas: { title: 'Gestión de Citas Odontológicas', icon: 'list' },
  pacientes: { title: 'Directorio de Pacientes y Clientes', icon: 'users' },
  odontograma: { title: 'Odontograma Dental Interactivo', icon: 'tooth' },
  tratamientos: { title: 'Catálogo de Tratamientos y Aranceles', icon: 'card' },
  especialidades: { title: 'Especialidades Odontológicas de la Sede', icon: 'tag' },
  clinico: { title: 'Historial Clínico', icon: 'file' },
  caja: { title: 'Caja y Movimientos', icon: 'card' },
  inventario: { title: 'Insumos', icon: 'layers' },
  reportes: { title: 'Reportes e Informes Consolidados', icon: 'activity' },
  equipo: { title: 'Equipo y Profesionales', icon: 'user' },
  roles: { title: 'Roles y Accesos', icon: 'lock' },
  planes: { title: 'Planes y Suscripción SaaS', icon: 'star' },
  configuracion: { title: 'Configuración de Clínica / Consultorio', icon: 'settings' },
  historia: { title: 'Historia Clínica y Evoluciones Médicas', icon: 'file' },
  auditoria: { title: 'Auditoría y Trazabilidad del Sistema', icon: 'shield' },
  soporte: { title: 'Soporte Técnico y Mesa de Ayuda', icon: 'headset' },
  tenants: { title: 'Gestión de Clínicas y Consultorios (Tenants)', icon: 'building' },
  'excel-import': { title: 'Importación y Migración Excel', icon: 'upload' },
  terminos: { title: 'Términos y Condiciones Legales', icon: 'file' },
  reclamaciones: { title: 'Libro de Reclamaciones Virtual', icon: 'book' },
};

export const Topbar: React.FC<TopbarProps> = ({
  activeView,
  theme,
  onToggleTheme,
  onToggleMenu,
  onOpenTerms,
  onOpenBuzon,
  onLogout,
  onOpenProfile,
  currentUser,
  unreadAlertsCount = 0,
}) => {
  const meta = VIEW_METADATA[activeView] || { title: 'Módulo', icon: 'grid' };
  const { tenants, activeTenant, setActiveTenantId } = useTenant();

  return (
    <header className="topbar">
      <button className="icon-btn" id="menuBtn" onClick={onToggleMenu} aria-label="Abrir menú">
        <Icon name="menu" />
      </button>

      {/* Migas de pan enriquecidas con icono */}
      <div className="crumbs">
        <b style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Icon name={meta.icon} size="sm" />
          <span>{meta.title}</span>
        </b>
      </div>

      <div className="top-spacer" />

      {/* Selector Rápido de Clínica / Consultorio Activo */}
      <div className="top-tenant-selector" title="Clínica o Consultorio Multi-Tenant Activo">
        {activeTenant.logoUrl ? (
          <img
            src={activeTenant.logoUrl}
            alt="Logo"
            style={{ width: '18px', height: '18px', borderRadius: '4px', objectFit: 'cover' }}
          />
        ) : (
          <Icon name="building" size="sm" style={{ color: 'var(--primary-2)' }} />
        )}
        <select
          value={activeTenant.id}
          onChange={(e) => setActiveTenantId(e.target.value)}
          className="top-tenant-select"
        >
          {tenants.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre}
            </option>
          ))}
        </select>
      </div>

      {/* Segmented Switcher de Tema (Claro / Oscuro) Muy Visible */}
      <div className="theme-toggle-wrap" role="group" aria-label="Selector de tema">
        <button
          type="button"
          className={`theme-opt ${theme === 'light' ? 'active' : ''}`}
          onClick={() => theme !== 'light' && onToggleTheme()}
          title="Activar Modo Claro"
        >
          <Icon name="sun" size="sm" />
          <span>Claro</span>
        </button>
        <button
          type="button"
          className={`theme-opt ${theme === 'dark' ? 'active' : ''}`}
          onClick={() => theme !== 'dark' && onToggleTheme()}
          title="Activar Modo Oscuro"
        >
          <Icon name="moon" size="sm" />
          <span>Oscuro</span>
        </button>
      </div>

      {/* Apartado / Icono de Términos y Condiciones */}
      <button
        type="button"
        className="icon-btn top-terms-btn"
        onClick={onOpenTerms}
        title="Términos y Condiciones del Sistema"
        aria-label="Términos y Condiciones"
      >
        <Icon name="shield" />
      </button>

      {/* Notificaciones / Buzón Dual */}
      <button
        type="button"
        className="icon-btn"
        style={{ position: 'relative' }}
        title="Abrir Centro de Alertas y Novedades Dual"
        aria-label="Abrir Centro de Alertas"
        onClick={onOpenBuzon}
      >
        <Icon name="bell" />
        {unreadAlertsCount > 0 && <span className="notif-badge" />}
      </button>

      {/* Perfil Rápido y Cierre de Sesión */}
      <div
        className="top-user-chip"
        title={`Mi Perfil: ${currentUser?.nombre || 'Dr. Fernando Silva'} (Clic para ver y editar)`}
        style={{ cursor: 'pointer' }}
        onClick={onOpenProfile}
      >
        <div className="avatar alt2" style={{ width: '32px', height: '32px', fontSize: '11.5px', overflow: 'hidden' }}>
          {currentUser?.avatarUrl ? (
            <img src={currentUser.avatarUrl} alt={currentUser.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            currentUser?.avatarInitials || 'FS'
          )}
        </div>
        <div className="user-info-text">
          <span className="u-name">{currentUser?.nombre ? currentUser.nombre.split(' ')[0] + ' ' + (currentUser.nombre.split(' ')[1] || '') : 'Dr. F. Silva'}</span>
          <span className="u-role">{currentUser?.rol || 'Director Médico'}</span>
        </div>
        {onLogout && (
          <button
            type="button"
            className="icon-btn"
            style={{ width: '26px', height: '26px', marginLeft: '6px', color: 'var(--text-muted)' }}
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
    </header>
  );
};
