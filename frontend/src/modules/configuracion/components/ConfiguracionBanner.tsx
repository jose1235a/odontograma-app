import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';

interface ConfiguracionBannerProps {
  activeTenant: Tenant;
  sunatHabilitado?: boolean;
  onDiscard: () => void;
  onSave: () => void;
}

export const ConfiguracionBanner: React.FC<ConfiguracionBannerProps> = ({
  activeTenant,
  sunatHabilitado = false,
  onDiscard,
  onSave,
}) => {
  const isIndep = activeTenant.modalidad === 'independiente' || activeTenant.tipo === 'independiente';

  return (
    <div className="module-banner">
      <div className="module-banner-content">
        <div className="module-banner-badge">
          <span className="hero-pulse" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="module-banner-title">
          <Icon name="settings" size="lg" style={{ color: 'var(--primary-2)' }} />
          <span>Configuración de Clínica / Consultorio — Dental FJL</span>
        </h1>
        <p className="module-banner-desc">
          Ajustes de perfil ({isIndep ? 'Odontólogo Independiente' : 'Clínica / Sede'}), horarios de atención y gestión de la sede.
        </p>
      </div>
      <div className="module-banner-actions">
        <button className="btn" onClick={onDiscard} style={{ background: 'var(--surface)' }}>
          <Icon name="eraser" size="sm" />
          <span>Descartar</span>
        </button>
        <button className="btn btn-primary" onClick={onSave}>
          <Icon name="save" size="sm" />
          <span>Guardar Parámetros</span>
        </button>
      </div>
    </div>
  );
};

