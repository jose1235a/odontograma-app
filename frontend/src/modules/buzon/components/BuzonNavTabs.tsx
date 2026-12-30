import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface BuzonNavTabsProps {
  activeTab: 'tiendas' | 'plataforma';
  setActiveTab: (tab: 'tiendas' | 'plataforma') => void;
  countAlertasActivas: number;
  countDevNoLeidos: number;
}

export const BuzonNavTabs: React.FC<BuzonNavTabsProps> = ({
  activeTab,
  setActiveTab,
  countAlertasActivas,
  countDevNoLeidos,
}) => {
  return (
    <div className="buzon-tabs-nav">
      <button
        type="button"
        className={`buzon-tab-btn ${activeTab === 'tiendas' ? 'active' : ''}`}
        onClick={() => setActiveTab('tiendas')}
      >
        <Icon name="building" size="sm" />
        <span>Buzón 1: Alertas a Tiendas &amp; Sedes</span>
        <span className="buzon-tab-badge">{countAlertasActivas}</span>
      </button>

      <button
        type="button"
        className={`buzon-tab-btn ${activeTab === 'plataforma' ? 'active' : ''}`}
        onClick={() => setActiveTab('plataforma')}
      >
        <Icon name="tag" size="sm" />
        <span>Buzón 2: Alertas de Desarrolladores &amp; Plataforma SaaS</span>
        {countDevNoLeidos > 0 && <span className="buzon-tab-badge">{countDevNoLeidos}</span>}
      </button>
    </div>
  );
};

