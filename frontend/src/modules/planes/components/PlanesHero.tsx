import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface PlanesHeroProps {
  onOpenCreateModal: () => void;
  onSyncFiscalHistory: () => void;
}

export const PlanesHero: React.FC<PlanesHeroProps> = ({
  onOpenCreateModal,
  onSyncFiscalHistory,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="corp-hero">
      <div className="corp-hero-content">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Planes de Suscripción y Licenciamiento — <span>{activeTenant.nombreCorto || activeTenant.nombre}</span>
        </h1>
        <p className="corp-hero-subtitle">
          Gestión de licencias activas, capacidad de almacenamiento clínico y escalabilidad multi-sede.
        </p>
      </div>
      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenCreateModal}
          style={{ fontWeight: 700 }}
        >
          <Icon name="plus" size="sm" />
          <span>Crear Mi Plan</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onSyncFiscalHistory}
        >
          <Icon name="receipt" size="sm" />
          <span>Historial Fiscal</span>
        </button>
      </div>
    </div>
  );
};

