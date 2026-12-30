import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface TenantsMetricsStripProps {
  totalSedes: number;
  sedesActivas: number;
  totalUsuarios: number;
}

export const TenantsMetricsStrip: React.FC<TenantsMetricsStripProps> = ({
  totalSedes,
  sedesActivas,
  totalUsuarios,
}) => {
  return (
    <div className="tenants-metrics-strip">
      <div className="metric-strip-item">
        <div className="metric-icon-box primary">
          <Icon name="building" size="sm" />
        </div>
        <div className="metric-info">
          <span className="metric-val">{totalSedes}</span>
          <span className="metric-lbl">Tenants Registrados</span>
        </div>
      </div>

      <div className="metric-strip-item">
        <div className="metric-icon-box ok">
          <Icon name="check" size="sm" />
        </div>
        <div className="metric-info">
          <span className="metric-val">
            {sedesActivas} <span className="metric-sub">/ {totalSedes}</span>
          </span>
          <span className="metric-lbl">Cuentas Operativas</span>
        </div>
      </div>

      <div className="metric-strip-item">
        <div className="metric-icon-box users">
          <Icon name="users" size="sm" />
        </div>
        <div className="metric-info">
          <span className="metric-val">{totalUsuarios}</span>
          <span className="metric-lbl">Usuarios Conectados</span>
        </div>
      </div>

      <div className="metric-strip-item">
        <div className="metric-icon-box shield">
          <Icon name="database" size="sm" />
        </div>
        <div className="metric-info">
          <span className="metric-val text-ok">100%</span>
          <span className="metric-lbl">Aislamiento Criptográfico</span>
        </div>
      </div>
    </div>
  );
};

