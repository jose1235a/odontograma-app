import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface TenantsHeaderProps {
  onAuditSchemas: () => void;
  onOpenNewTenant: () => void;
}

export const TenantsHeader: React.FC<TenantsHeaderProps> = ({
  onAuditSchemas,
  onOpenNewTenant,
}) => {
  const { activeTenant } = useTenant();

  return (
    <header className="tenants-clean-header">
      <div className="tenants-header-info">
        <div className="tenants-header-pill">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="tenants-header-title">
          Gestión de Clínicas y Consultorios <span className="title-dim">(Tenants)</span>
        </h1>
        <p className="tenants-header-sub">
          Supervisa clínicas multisede y consultorios de odontólogos independientes con aislamiento total de datos y permisos.
        </p>
      </div>

      <div className="tenants-header-actions">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onAuditSchemas}
          title="Verificar que las bases de datos de cada clínica o consultorio estén totalmente aisladas"
        >
          <Icon name="shield" size="sm" />
          <span>Auditar Esquemas</span>
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onOpenNewTenant}
        >
          <Icon name="plus" size="sm" />
          <span>Nuevo Consultorio / Clínica</span>
        </button>
      </div>
    </header>
  );
};

