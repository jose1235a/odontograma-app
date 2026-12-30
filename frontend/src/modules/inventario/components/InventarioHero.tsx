import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface InventarioHeroProps {
  currentSedeNombre?: string;
  countNormal: number;
  countCriticos: number;
  onPedirStock: () => void;
  onOpenNewInsumo: () => void;
}

export const InventarioHero: React.FC<InventarioHeroProps> = ({
  currentSedeNombre: _currentSedeNombre,
  countNormal: _countNormal,
  countCriticos: _countCriticos,
  onPedirStock,
  onOpenNewInsumo,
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
          Insumos y Stock Clínico — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-subtitle">
          Supervisión de existencias clínicas, alertas de stock mínimo y reposición automatizada de consumibles médicos por sede.
        </p>
      </div>
      <div className="corp-hero-actions">
        <button className="btn btn-secondary" onClick={onPedirStock}>
          <Icon name="download" size="sm" />
          <span>Generar Orden</span>
        </button>
        <button className="btn btn-primary" onClick={onOpenNewInsumo}>
          <Icon name="plus" size="sm" />
          <span>Crear Insumo</span>
        </button>
      </div>
    </div>
  );
};

