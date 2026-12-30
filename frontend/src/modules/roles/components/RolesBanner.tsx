import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface RolesBannerProps {
  rolesCount: number;
  onOpenNewRole: () => void;
  onExportJSON: () => void;
  onSave: () => void;
}

export const RolesBanner: React.FC<RolesBannerProps> = ({
  rolesCount: _rolesCount,
  onOpenNewRole,
  onExportJSON,
  onSave,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="module-banner">
      <div className="module-banner-content">
        <div className="module-banner-badge">
          <span className="hero-pulse" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="module-banner-title">
          <Icon name="lock" size="lg" style={{ color: 'var(--primary-2)' }} />
          <span>Gestión de Roles y Accesos — Dental FJL</span>
        </h1>
        <p className="module-banner-desc">
          Asignación granular de privilegios, segregación de funciones clínicas por módulo y auditoría de perfiles operativos.
        </p>
      </div>
      <div className="module-banner-actions">
        <button
          className="btn"
          onClick={onOpenNewRole}
          style={{ background: 'var(--surface-2)', borderColor: 'var(--border-strong)' }}
        >
          <Icon name="plus" size="sm" />
          <span>Crear Nuevo Rol</span>
        </button>
        <button
          className="btn"
          onClick={onExportJSON}
          style={{ background: 'var(--surface)' }}
        >
          <Icon name="download" size="sm" />
          <span>Exportar Política</span>
        </button>
        <button className="btn btn-primary" onClick={onSave}>
          <Icon name="save" size="sm" />
          <span>Guardar Permisos</span>
        </button>
      </div>
    </div>
  );
};

