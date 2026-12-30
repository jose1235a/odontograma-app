import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ViewType } from '../../../shared/components/Sidebar';
import { TenantClinic } from '../../../shared/context/TenantContext';

interface DashboardKPIsProps {
  onNavigate: (view: ViewType) => void;
  activeTenantCitasCount: number;
  confirmadasCount: number;
  pendientesCount: number;
  activeTenant: TenantClinic;
}

export const DashboardKPIs: React.FC<DashboardKPIsProps> = ({
  onNavigate,
  activeTenantCitasCount,
  confirmadasCount,
  pendientesCount,
  activeTenant,
}) => {
  return (
    <div className="corp-kpis-grid">
      {/* KPI 1: Citas del Día */}
      <div
        className="corp-kpi-card kpi-blue"
        onClick={() => onNavigate('agenda')}
        title="Ver agenda de citas clínicas"
      >
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic primary">
            <Icon name="calendar" size="md" />
          </div>
          <span className="badge ok">88% Capacidad</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Citas Programadas Hoy</div>
          <div className="corp-kpi-val">{activeTenantCitasCount}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> {confirmadasCount} confirmadas
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{pendientesCount} pendientes</span>
        </div>
      </div>

      {/* KPI 2: Consultorios Activos */}
      <div
        className="corp-kpi-card kpi-emerald"
        onClick={() => onNavigate('agenda')}
        title="Ver distribución de consultorios clínicos"
      >
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic ok">
            <Icon name="building" size="md" />
          </div>
          <span className="badge ok">100% Operativo</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Consultorios Activos</div>
          <div className="corp-kpi-val">4 de 4</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="activity" size="sm" /> Sillones clínicos en turno
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            {activeTenant.nombreCorto || activeTenant.nombre}
          </span>
        </div>
      </div>

      {/* KPI 3: Especialistas de Guardia / En Turno */}
      <div
        className="corp-kpi-card kpi-purple"
        onClick={() => onNavigate('equipo')}
        title="Ver personal médico de turno"
      >
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic purple">
            <Icon name="users" size="md" />
          </div>
          <span className="badge info">Jornada Activa</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Especialistas de Turno</div>
          <div className="corp-kpi-val">8</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="shield" size="sm" /> COP Habilitado
          </span>
          <span style={{ color: 'var(--text-muted)' }}>08:00 - 20:00</span>
        </div>
      </div>
    </div>
  );
};

