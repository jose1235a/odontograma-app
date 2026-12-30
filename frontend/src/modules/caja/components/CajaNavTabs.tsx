import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface CajaNavTabsProps {
  activeTab: 'pagos' | 'movimientos';
  onTabChange: (tab: 'pagos' | 'movimientos') => void;
  transactionsCount: number;
}

export const CajaNavTabs: React.FC<CajaNavTabsProps> = ({
  activeTab,
  onTabChange,
  transactionsCount: _transactionsCount,
}) => {
  return (
    <div className="caja-subnav-container">
      <div className="seg">
        <button
          type="button"
          className={activeTab === 'pagos' ? 'active' : ''}
          onClick={() => onTabChange('pagos')}
        >
          <Icon name="card" size="sm" />
          <span>Cuenta de Paciente & Abono Clínico</span>
        </button>
        <button
          type="button"
          className={activeTab === 'movimientos' ? 'active' : ''}
          onClick={() => onTabChange('movimientos')}
        >
          <Icon name="activity" size="sm" />
          <span>Arqueo de Turno & Diario de Caja</span>
        </button>
      </div>
    </div>
  );
};

