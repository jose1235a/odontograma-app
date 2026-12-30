import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';
import { useTenant } from '../../../shared/context/TenantContext';

interface OdontogramaHeroProps {
  currentPaciente: Paciente;
  totalPresupuesto: number;
  onExportPDF: () => void;
  onSave: () => void;
}

export const OdontogramaHero: React.FC<OdontogramaHeroProps> = ({
  currentPaciente,
  totalPresupuesto,
  onExportPDF,
  onSave,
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
          Odontograma Clínico Digital — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Registro anatómico de hallazgos por caras dentales, cálculo epidemiológico CPO-D y valorización automática del plan de tratamiento en Soles (S/).
        </p>
        <div className="corp-hero-chips">
          <div className="corp-chip">
            <Icon name="check" size="sm" style={{ color: 'var(--ok)' }} />
            <span>Mapeo FDI Homologado</span>
          </div>
          <div className="corp-chip">
            <Icon name="user" size="sm" style={{ color: 'var(--primary)' }} />
            <span>Paciente: {currentPaciente.nom}</span>
          </div>
          <div className="corp-chip">
            <Icon name="file" size="sm" style={{ color: 'var(--purple, #a855f7)' }} />
            <span>Presupuesto Estimado: S/ {totalPresupuesto.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportPDF}
          title="Descargar odontograma en formato PDF"
        >
          <Icon name="download" size="sm" />
          <span>Exportar PDF</span>
        </button>
        <button className="btn btn-primary" onClick={onSave} title="Guardar cambios">
          <Icon name="save" size="sm" />
          <span>Guardar Odontograma</span>
        </button>
      </div>
    </div>
  );
};

