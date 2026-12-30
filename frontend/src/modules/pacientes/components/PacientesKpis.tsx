import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface PacientesKpisProps {
  totalPacientes: number;
  countActivos: number;
  countMorosos: number;
  onFilterAll: () => void;
  onFilterActivos: () => void;
  onFilterMorosos: () => void;
}

export const PacientesKpis: React.FC<PacientesKpisProps> = ({
  totalPacientes,
  countActivos,
  countMorosos,
  onFilterAll,
  onFilterActivos,
  onFilterMorosos,
}) => {
  return (
    <div className="corp-kpis-grid">
      <div className="corp-kpi-card" onClick={onFilterAll} style={{ cursor: 'pointer' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic primary">
            <Icon name="users" size="lg" />
          </div>
          <span className="badge ok">+18 altas</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Total Pacientes Registrados</div>
          <div className="corp-kpi-val">{totalPacientes}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> Base clínica activa
          </span>
          <span style={{ color: 'var(--text-muted)' }}>100% digital</span>
        </div>
      </div>

      <div className="corp-kpi-card" onClick={onFilterActivos} style={{ cursor: 'pointer' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic ok">
            <Icon name="check" size="lg" />
          </div>
          <span className="badge ok">En curso</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">En Tratamiento Activo</div>
          <div className="corp-kpi-val">{countActivos}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="activity" size="sm" /> Ortodoncia e Implantes
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Seguimiento</span>
        </div>
      </div>

      <div className="corp-kpi-card" onClick={onFilterMorosos} style={{ cursor: 'pointer' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic warn">
            <Icon name="alert" size="lg" />
          </div>
          <span className="badge warn">{countMorosos > 0 ? 'Gestión' : 'Al día'}</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Saldos por Cobrar / Mora</div>
          <div className="corp-kpi-val">{countMorosos}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className={`corp-kpi-trend ${countMorosos > 0 ? 'down' : 'up'}`}>
            <Icon name="alert" size="sm" /> {countMorosos > 0 ? 'Requiere cobranza' : 'Sin deudas'}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Finanzas</span>
        </div>
      </div>
    </div>
  );
};

