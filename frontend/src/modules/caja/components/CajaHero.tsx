import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';

interface CajaHeroProps {
  activeTenant: Tenant;
  totalTransactionsCount: number;
  onOpenNewCobro?: () => void;
  onOpenCierre: () => void;
}

export const CajaHero: React.FC<CajaHeroProps> = ({
  activeTenant,
  totalTransactionsCount,
  onOpenNewCobro,
  onOpenCierre,
}) => {
  return (
    <div className="corp-hero">
      <div className="corp-hero-content">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Caja y Pagos — <span>{activeTenant.nombreCorto || activeTenant.nombre}</span>
        </h1>
        <p className="corp-hero-subtitle">
          Gestión integral de abonos, cuentas corrientes de pacientes, arqueo diario de caja y comprobantes internos.
        </p>
      </div>
      <div className="corp-hero-actions">
        {onOpenNewCobro ? (
          <button className="btn btn-primary" onClick={onOpenNewCobro}>
            <Icon name="plus" size="sm" />
            <span>Nuevo Cobro Rápido</span>
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={onOpenCierre}>
            <Icon name="lock" size="sm" />
            <span>Cierre de Caja (Arqueo)</span>
          </button>
        )}
      </div>
    </div>
  );
};

