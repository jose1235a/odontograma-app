import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

export interface HistoriaHeroProps {
  evolucionesCount: number;
  onExportPdf: () => void;
  onOpenNewEvo: () => void;
}

export const HistoriaHero: React.FC<HistoriaHeroProps> = ({
  evolucionesCount: _evolucionesCount,
  onExportPdf,
  onOpenNewEvo,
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
          Historia Clínica y Evoluciones — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Registro sistemático de evoluciones clínicas (SOAP), prescripciones farmacológicas, diagnósticos estomatológicos y trazabilidad médica.
        </p>
      </div>

      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportPdf}
          title="Descargar expediente clínico completo en PDF"
        >
          <Icon name="file" size="sm" />
          <span>Exportar Historia (PDF)</span>
        </button>
        <button
          className="btn btn-primary"
          onClick={onOpenNewEvo}
          title="Registrar nota SOAP de evolución"
        >
          <Icon name="plus" size="sm" />
          <span>Nueva Evolución</span>
        </button>
      </div>
    </div>
  );
};

