import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';

interface ReportesHeroProps {
  activeTenant: Tenant;
  totalTransaccionesCount: number;
  totalDeudoresCount: number;
  onPrint: () => void;
  onExportCsv: () => void;
}

export const ReportesHero: React.FC<ReportesHeroProps> = ({
  activeTenant,
  totalTransaccionesCount,
  totalDeudoresCount,
  onPrint,
  onExportCsv,
}) => {
  return (
    <div className="corp-hero">
      <div className="corp-hero-content">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Reportes e Inteligencia de Negocio — <span>{activeTenant.nombreCorto || activeTenant.nombre}</span>
        </h1>
        <p className="corp-hero-subtitle">
          Auditoría de ingresos en tiempo real, registro de transacciones de caja, cobranzas y liquidación de comisiones médicas.
        </p>
      </div>
      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onPrint}
          title="Imprimir informe en PDF"
        >
          <Icon name="printer" size="sm" />
          <span>Imprimir / PDF</span>
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onExportCsv}
          title="Exportar archivo consolidado CSV"
        >
          <Icon name="download" size="sm" />
          <span>Exportar Sábana CSV</span>
        </button>
      </div>
    </div>
  );
};

