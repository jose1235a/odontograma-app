import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface PacientesHeroProps {
  totalPacientes: number;
  onExportCSV: () => void;
  onOpenNewPaciente: () => void;
}

export const PacientesHero: React.FC<PacientesHeroProps> = ({
  totalPacientes,
  onExportCSV,
  onOpenNewPaciente,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="corp-hero">
      <div className="corp-hero-main">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Directorio de Pacientes y Clientes — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Expedientes médicos, antecedentes odontológicos, consentimientos informados y estados de cuenta en tiempo real.
        </p>
        <div className="corp-hero-chips">
          <div className="corp-chip">
            <Icon name="users" size="sm" style={{ color: 'var(--primary)' }} />
            <span>Total: {totalPacientes} Pacientes Registrados</span>
          </div>
        </div>
      </div>

      <div className="corp-hero-actions">
        <button className="btn btn-secondary" onClick={onExportCSV} title="Descargar reporte Excel / CSV">
          <Icon name="download" size="sm" />
          <span>Exportar CSV</span>
        </button>
        <button className="btn btn-primary" onClick={onOpenNewPaciente} title="Registrar nuevo paciente en la clínica">
          <Icon name="plus" size="sm" />
          <span>Nuevo Paciente</span>
        </button>
      </div>
    </div>
  );
};

