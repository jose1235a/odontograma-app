import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ReportesTab } from '../types/reportes.types';

interface ReportesNavTabsProps {
  activeTab: ReportesTab;
  onTabChange: (tab: ReportesTab) => void;
  filteredTransaccionesCount: number;
  filteredSunatCount: number;
  numDeudores: number;
  doctorsCount: number;
}

export const ReportesNavTabs: React.FC<ReportesNavTabsProps> = ({
  activeTab,
  onTabChange,
  filteredTransaccionesCount,
  filteredSunatCount,
  numDeudores,
  doctorsCount,
}) => {
  return (
    <div className="reportes-tabs-bar">
      <button
        type="button"
        className={`reportes-tab-btn ${activeTab === 'transacciones' ? 'active' : ''}`}
        onClick={() => onTabChange('transacciones')}
      >
        <Icon name="activity" size="sm" />
        <span>General de Pagos</span>
        <span className="reportes-tab-pill">{filteredTransaccionesCount}</span>
      </button>

      {/* Tab Comprobantes SUNAT oculto por directiva temporal */}

      <button
        type="button"
        className={`reportes-tab-btn ${activeTab === 'deudores' ? 'active' : ''}`}
        onClick={() => onTabChange('deudores')}
      >
        <Icon name="users" size="sm" />
        <span>Cartera de Deudores & Morosidad</span>
        <span className="reportes-tab-pill warn">{numDeudores}</span>
      </button>

      <button
        type="button"
        className={`reportes-tab-btn ${activeTab === 'comisiones' ? 'active' : ''}`}
        onClick={() => onTabChange('comisiones')}
      >
        <Icon name="user" size="sm" />
        <span>Liquidación de Comisiones</span>
        <span className="reportes-tab-pill">{doctorsCount}</span>
      </button>
    </div>
  );
};

