import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface AuditoriaHeroProps {
  totalFiltrados: number;
  onExportExcel: () => void;
  onExportPDF: () => void;
}

export const AuditoriaHero: React.FC<AuditoriaHeroProps> = ({
  totalFiltrados: _totalFiltrados,
  onExportExcel,
  onExportPDF,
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
          Auditoría y Bitácora del Sistema — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Registro forense inmutable de inicios de sesión, cambios en expedientes, operaciones contables y accesos por usuario e IP.
        </p>
      </div>

      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportExcel}
          title="Descargar eventos de auditoría en Excel (.csv)"
        >
          <Icon name="download" size="sm" />
          <span>Exportar Excel</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExportPDF}
          title="Exportar bitácora oficial en PDF"
        >
          <Icon name="file" size="sm" />
          <span>Exportar PDF</span>
        </button>
      </div>
    </div>
  );
};

