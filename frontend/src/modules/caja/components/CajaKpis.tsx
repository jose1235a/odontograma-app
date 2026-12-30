import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { formatMoney } from '../../../shared/types/dental.types';
import '../CajaModule.css';

interface CajaKpisProps {
  totalIngresos: number;
  totalTarjeta: number;
  totalEfectivo: number;
  totalDigital: number;
  todayTransactionsCount: number;
  onExportExcel: () => void;
  onExportPdf: () => void;
  onOpenCierre: () => void;
}

export const CajaKpis: React.FC<CajaKpisProps> = ({
  totalIngresos,
  totalTarjeta,
  totalEfectivo,
  totalDigital,
  todayTransactionsCount,
  onExportExcel,
  onExportPdf,
  onOpenCierre,
}) => {
  return (
    <>
      <div className="caja-actions-bar">
        <div className="caja-actions-left">
          <div className="badge ok">
            <span className="sdot-pulse ok" />
            <span>Caja 01 Principal · Sede Central</span>
          </div>
          <span className="caja-date-badge">Hoy, 24 Octubre 2026</span>
        </div>
        <div className="caja-actions-right">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onExportExcel}
            title="Descargar sábana de caja en Excel"
          >
            <Icon name="download" size="sm" />
            <span>Exportar Excel</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onExportPdf}
            title="Exportar reporte de arqueo en PDF"
          >
            <Icon name="file" size="sm" />
            <span>Exportar PDF</span>
          </button>
          <button className="btn btn-primary" onClick={onOpenCierre}>
            <Icon name="lock" size="sm" />
            <span>Arqueo y Cierre</span>
          </button>
        </div>
      </div>

      <div className="corp-kpis-grid">
        <div className="corp-kpi-card">
          <div className="kpi-ic ok">
            <Icon name="dollar" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Ingresos de Hoy</span>
            <span className="kpi-val">{formatMoney(totalIngresos)}</span>
            <span className="kpi-sub positive">{todayTransactionsCount} operaciones registradas</span>
          </div>
        </div>

        <div className="corp-kpi-card">
          <div className="kpi-ic">
            <Icon name="card" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Tarjeta / POS</span>
            <span className="kpi-val">{formatMoney(totalTarjeta)}</span>
            <span className="kpi-sub neutral">
              {((totalTarjeta / (totalIngresos || 1)) * 100).toFixed(0)}% del total
            </span>
          </div>
        </div>

        <div className="corp-kpi-card">
          <div className="kpi-ic">
            <Icon name="activity" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Efectivo Físico</span>
            <span className="kpi-val">{formatMoney(totalEfectivo)}</span>
            <span className="kpi-sub positive">En gaveta de recepción</span>
          </div>
        </div>

        <div className="corp-kpi-card">
          <div className="kpi-ic">
            <Icon name="phone" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Yape / Plin / Bancos</span>
            <span className="kpi-val">{formatMoney(totalDigital)}</span>
            <span className="kpi-sub positive">Acreditado en cuenta</span>
          </div>
        </div>
      </div>
    </>
  );
};

