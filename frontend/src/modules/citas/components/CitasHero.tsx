import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

export interface CitasHeroProps {
  onOpenAgenda?: () => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  onOpenNewCita: () => void;
}

export const CitasHero: React.FC<CitasHeroProps> = ({
  onOpenAgenda,
  onExportCSV,
  onExportPDF,
  onOpenNewCita,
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
          Directorio y Registro Operativo de Citas
        </h1>
        <p className="corp-hero-desc">
          Supervisa el flujo de pacientes, actualiza citas a <b>Realizadas</b> y audita asistencias en tiempo real.
        </p>
      </div>

      <div className="corp-hero-actions">
        {onOpenAgenda && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onOpenAgenda}
            title="Abrir la vista de calendario con matriz de sillones y boxes"
          >
            <Icon name="calendar" size="sm" />
            <span>Ver Calendario / Agenda</span>
          </button>
        )}

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportCSV}
          title="Exportar listado actual a archivo Excel (.csv)"
        >
          <Icon name="download" size="sm" />
          <span>Exportar Excel</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportPDF}
          title="Exportar citas filtradas a formato PDF"
        >
          <Icon name="file" size="sm" />
          <span>Exportar PDF</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenNewCita}
          title="Agendar nueva cita médica"
        >
          <Icon name="plus" size="sm" />
          <span>+ Nueva Cita</span>
        </button>
      </div>
    </div>
  );
};

