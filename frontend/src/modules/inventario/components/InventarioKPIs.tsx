import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface InventarioKPIsProps {
  totalInsumos: number;
  countCriticos: number;
  countBajos: number;
  countNormal: number;
  isAllSedes: boolean;
  sedeNombreCorto?: string;
}

export const InventarioKPIs: React.FC<InventarioKPIsProps> = ({
  totalInsumos,
  countCriticos,
  countBajos,
  countNormal,
  isAllSedes,
  sedeNombreCorto,
}) => {
  return (
    <div className="corp-kpis-grid">
      <div className="corp-kpi-card">
        <div className="kpi-ic">
          <Icon name="layers" size="md" />
        </div>
        <div className="kpi-info">
          <span className="kpi-label">Total Materiales</span>
          <span className="kpi-val">{totalInsumos}</span>
          <span className="kpi-sub positive">
            {isAllSedes ? 'Catálogo global' : `Almacén ${sedeNombreCorto || 'Principal'}`}
          </span>
        </div>
      </div>

      <div className="corp-kpi-card">
        <div
          className="kpi-ic warn"
          style={{
            background: countCriticos > 0 ? 'rgba(239, 68, 68, 0.12)' : undefined,
            color: countCriticos > 0 ? 'var(--danger)' : undefined,
          }}
        >
          <Icon name="alert" size="md" />
        </div>
        <div className="kpi-info">
          <span className="kpi-label">En Estado Crítico</span>
          <span className="kpi-val" style={{ color: countCriticos > 0 ? 'var(--danger)' : undefined }}>
            {countCriticos}
          </span>
          <span className="kpi-sub negative">Requieren compra urgente</span>
        </div>
      </div>

      <div className="corp-kpi-card">
        <div className="kpi-ic">
          <Icon name="activity" size="md" />
        </div>
        <div className="kpi-info">
          <span className="kpi-label">Bajo el Mínimo</span>
          <span className="kpi-val">{countBajos}</span>
          <span className="kpi-sub neutral">En monitoreo preventivo</span>
        </div>
      </div>

      <div className="corp-kpi-card">
        <div className="kpi-ic ok">
          <Icon name="check" size="md" />
        </div>
        <div className="kpi-info">
          <span className="kpi-label">Nivel Óptimo</span>
          <span className="kpi-val">{countNormal}</span>
          <span className="kpi-sub positive">Abastecidos para atención</span>
        </div>
      </div>
    </div>
  );
};

