import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface ExcelHeroProps {
  onDownloadTemplate: () => void;
  onSimulateImport: () => void;
  isProcessing: boolean;
  canImport: boolean;
  progress: number;
}

export const ExcelHero: React.FC<ExcelHeroProps> = ({
  onDownloadTemplate,
  onSimulateImport,
  isProcessing,
  canImport,
  progress,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="corp-hero">
      <div className="corp-hero-content">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Portear Excel a Base de Datos — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-subtitle">
          Herramienta maestra de aprovisionamiento masivo para migrar registros históricos de hojas de cálculo hacia las tablas estructuradas de la clínica.
        </p>
      </div>
      <div className="corp-hero-actions">
        <button className="btn btn-secondary" onClick={onDownloadTemplate}>
          <Icon name="download" size="sm" />
          <span>Descargar Plantilla .XLSX</span>
        </button>
        <button
          className="btn btn-primary"
          onClick={onSimulateImport}
          disabled={isProcessing || !canImport}
        >
          <Icon name="database" size="sm" />
          <span>{isProcessing ? `Portando (${progress}%)` : 'Ejecutar Portado a BD'}</span>
        </button>
      </div>
    </div>
  );
};

