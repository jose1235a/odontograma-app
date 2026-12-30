import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

export interface TratamientosHeroProps {
  totalProcedimientos: number;
  totalEspecialidades: number;
  precioPromedio: number;
  duracionPromedio: number;
  onExportExcel: () => void;
  onExportPdf: () => void;
  onOpenCreateModal: () => void;
}

export const TratamientosHero: React.FC<TratamientosHeroProps> = ({
  totalProcedimientos,
  totalEspecialidades,
  precioPromedio,
  duracionPromedio,
  onExportExcel,
  onExportPdf,
  onOpenCreateModal,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="tratamientos-hero">
      <div className="hero-header-row">
        <div className="hero-main-content">
          <div className="hero-badge-tag">
            <span className="hero-pulse-dot" />
            <span>{activeTenant.nombre}</span>
          </div>
          <h1 className="hero-title">
            Catálogo de Tratamientos & <span>Aranceles Odontológicos</span>
          </h1>
          <p className="hero-desc">
            Consulta oficial de procedimientos, duración estimada de atención clínica, complejidad operatoria y tarifas vigentes por especialidad.
          </p>
        </div>

        <div className="hero-actions-cluster">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onExportExcel}
            title="Descargar catálogo de procedimientos en Excel"
          >
            <Icon name="download" size="sm" />
            <span>Exportar Excel</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onExportPdf}
            title="Exportar tarifario odontológico en PDF"
          >
            <Icon name="file" size="sm" />
            <span>Exportar PDF</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onOpenCreateModal}
            title="Crear nuevo tratamiento en el catálogo"
          >
            <Icon name="plus" size="sm" />
            <span>Nuevo Procedimiento</span>
          </button>
        </div>
      </div>

      {/* Cards de Métricas Principales de Tratamientos */}
      <div className="tratamientos-metrics-grid">
        <div className="metric-kpi-card">
          <div className="metric-kpi-icon primary">
            <Icon name="tooth" size="md" />
          </div>
          <div className="metric-kpi-info">
            <span className="metric-kpi-val">{totalProcedimientos}</span>
            <span className="metric-kpi-title">Procedimientos</span>
            <span className="metric-kpi-sub">Catálogo activo</span>
          </div>
        </div>

        <div className="metric-kpi-card">
          <div className="metric-kpi-icon purple">
            <Icon name="layers" size="md" />
          </div>
          <div className="metric-kpi-info">
            <span className="metric-kpi-val">{totalEspecialidades}</span>
            <span className="metric-kpi-title">Especialidades</span>
            <span className="metric-kpi-sub">Áreas clínicas</span>
          </div>
        </div>

        <div className="metric-kpi-card">
          <div className="metric-kpi-icon ok">
            <Icon name="dollar" size="md" />
          </div>
          <div className="metric-kpi-info">
            <span className="metric-kpi-val">S/ {precioPromedio}</span>
            <span className="metric-kpi-title">Arancel Promedio</span>
            <span className="metric-kpi-sub">Tarifa estimada</span>
          </div>
        </div>

        <div className="metric-kpi-card">
          <div className="metric-kpi-icon warn">
            <Icon name="clock" size="md" />
          </div>
          <div className="metric-kpi-info">
            <span className="metric-kpi-val">{duracionPromedio} min</span>
            <span className="metric-kpi-title">Duración Promedio</span>
            <span className="metric-kpi-sub">Tiempo por cita</span>
          </div>
        </div>
      </div>
    </div>
  );
};

