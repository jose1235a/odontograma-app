import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface BuzonHeroProps {
  countAlertasActivas: number;
  countAlertasCriticas: number;
  countDevNoLeidos: number;
  onOpenNewDev: () => void;
  onOpenNewAlerta: () => void;
}

export const BuzonHero: React.FC<BuzonHeroProps> = ({
  countAlertasActivas: _countAlertasActivas,
  countAlertasCriticas: _countAlertasCriticas,
  countDevNoLeidos: _countDevNoLeidos,
  onOpenNewDev,
  onOpenNewAlerta,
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
          Buzón de Alertas y Novedades — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-subtitle">
          Gestión de 2 buzones: Alertas directivas del Tenant hacia todas sus tiendas y sedes · Avisos de modificaciones y parches que los programadores lanzan a los clientes.
        </p>
      </div>

      <div className="corp-hero-actions">
        <button
          className="btn btn-secondary"
          onClick={onOpenNewDev}
          title="Consola de programadores para emitir un parche o comunicado a los clientes"
        >
          <Icon name="tag" size="sm" style={{ color: '#6366f1' }} />
          <span>Lanzar Alerta (Programadores)</span>
        </button>
        <button
          className="btn btn-primary"
          onClick={onOpenNewAlerta}
          title="Emitir un nuevo aviso directivo u orden operativa a las tiendas"
        >
          <Icon name="plus" size="sm" />
          <span>Publicar Alerta a Sedes</span>
        </button>
      </div>
    </div>
  );
};

