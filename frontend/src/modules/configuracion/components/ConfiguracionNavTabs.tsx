import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ConfigTab } from '../types/configuracion.types';

interface ConfiguracionNavTabsProps {
  activeTab: ConfigTab;
  onTabChange: (tab: ConfigTab) => void;
  activeEspsCount: number;
}

export const ConfiguracionNavTabs: React.FC<ConfiguracionNavTabsProps> = ({
  activeTab,
  onTabChange,
  activeEspsCount,
}) => {
  return (
    <div className="config-nav-tabs">
      <button
        type="button"
        className={`config-tab-btn ${activeTab === 'general' ? 'active' : ''}`}
        onClick={() => onTabChange('general')}
      >
        <div className="config-tab-icon">
          <Icon name="building" size="sm" />
        </div>
        <span>Datos del Consultorio / Clínica</span>
        {activeTab === 'general' && <span className="config-tab-dot" />}
      </button>

      {/* Pestañas de SUNAT y WhatsApp ocultas por directiva temporal */}

      <button
        type="button"
        className={`config-tab-btn ${activeTab === 'horarios' ? 'active' : ''}`}
        onClick={() => onTabChange('horarios')}
      >
        <div className="config-tab-icon">
          <Icon name="clock" size="sm" />
        </div>
        <span>Horarios y Consultorios</span>
        <span className="config-tab-badge">4 Consultorios</span>
        {activeTab === 'horarios' && <span className="config-tab-dot" />}
      </button>

      <button
        type="button"
        className={`config-tab-btn ${activeTab === 'especialidades' ? 'active' : ''}`}
        onClick={() => onTabChange('especialidades')}
      >
        <div className="config-tab-icon">
          <Icon name="tag" size="sm" />
        </div>
        <span>Especialidades Odontológicas</span>
        <span className="config-tab-badge">{activeEspsCount} Activas</span>
        {activeTab === 'especialidades' && <span className="config-tab-dot" />}
      </button>
    </div>
  );
};

