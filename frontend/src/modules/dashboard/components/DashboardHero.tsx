import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ViewType } from '../../../shared/components/Sidebar';
import { TenantClinic } from '../../../shared/context/TenantContext';

interface DashboardHeroProps {
  activeTenant: TenantClinic;
  activeTenantCitasCount: number;
  onOpenNewCita: () => void;
  onNavigate: (view: ViewType) => void;
  onOpenOdontograma?: (pacienteId: number) => void;
}

export const DashboardHero: React.FC<DashboardHeroProps> = ({
  activeTenant,
  activeTenantCitasCount,
  onOpenNewCita,
  onNavigate,
  onOpenOdontograma,
}) => {
  return (
    <div className="corp-hero">
      <div className="corp-hero-main">
        <div className="corp-hero-tag-row">
          <div className="corp-hero-tag">
            <span className="dot-ok" />
            <span>{activeTenant.nombre}</span>
          </div>
        </div>
        <h1 className="corp-hero-title">
          Panel de Operaciones Clínicas — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Hola, <b>Dr. Diego Mendoza</b> (Director Médico)
        </p>
      </div>

      <div className="corp-hero-actions">
        <button className="btn btn-primary" onClick={onOpenNewCita}>
          <Icon name="plus" size="sm" />
          <span>Programar Cita</span>
        </button>
        <button className="btn btn-secondary" onClick={() => onNavigate('buzon')}>
          <Icon name="bell" size="sm" />
          <span>Buzón &amp; Alertas</span>
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => onNavigate('pacientes')}
          title="Ver directorio y fichas clínicas de pacientes"
        >
          <Icon name="users" size="sm" />
          <span>Fichas de Pacientes</span>
        </button>
        <button className="btn btn-secondary" onClick={() => onNavigate('caja')}>
          <Icon name="card" size="sm" />
          <span>Arqueo de Caja</span>
        </button>
      </div>
    </div>
  );
};

