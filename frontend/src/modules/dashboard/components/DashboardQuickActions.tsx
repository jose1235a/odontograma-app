import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ViewType } from '../../../shared/components/Sidebar';

interface DashboardQuickActionsProps {
  onOpenNewCita: () => void;
  onNavigate: (view: ViewType) => void;
}

export const DashboardQuickActions: React.FC<DashboardQuickActionsProps> = ({
  onOpenNewCita,
  onNavigate,
}) => {
  return (
    <div className="corp-actions-bar">
      <div className="corp-action-btn" onClick={onOpenNewCita}>
        <div className="corp-action-ic blue">
          <Icon name="calendar" size="md" />
        </div>
        <div className="corp-action-text">
          <span className="corp-action-title">Nueva Cita</span>
          <span className="corp-action-desc">Agendamiento médico</span>
        </div>
      </div>

      <div className="corp-action-btn" onClick={() => onNavigate('pacientes')}>
        <div className="corp-action-ic green">
          <Icon name="users" size="md" />
        </div>
        <div className="corp-action-text">
          <span className="corp-action-title">Fichero de Pacientes</span>
          <span className="corp-action-desc">Historias y filiaciones</span>
        </div>
      </div>

      <div className="corp-action-btn" onClick={() => onNavigate('tratamientos')}>
        <div className="corp-action-ic purple">
          <Icon name="tag" size="md" />
        </div>
        <div className="corp-action-text">
          <span className="corp-action-title">Catálogo Aranceles</span>
          <span className="corp-action-desc">Tarifario de procedimientos</span>
        </div>
      </div>

      <div className="corp-action-btn" onClick={() => onNavigate('caja')}>
        <div className="corp-action-ic amber">
          <Icon name="card" size="md" />
        </div>
        <div className="corp-action-text">
          <span className="corp-action-title">Caja y Comprobantes</span>
          <span className="corp-action-desc">SUNAT y cobranzas</span>
        </div>
      </div>
    </div>
  );
};

