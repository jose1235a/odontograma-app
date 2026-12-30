import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface TerminosHeroProps {
  onDescargarPDF: () => void;
}

export const TerminosHero: React.FC<TerminosHeroProps> = ({ onDescargarPDF }) => {
  const { activeTenant } = useTenant();

  return (
    <div className="corp-hero">
      <div className="corp-hero-main">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Términos y Condiciones — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Políticas de uso de software, privacidad de datos de pacientes y secretismo profesional homologadas ante la Ley N° 29733 y normativa MINSA.
        </p>
      </div>

      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onDescargarPDF}
          title="Descargar documento legal en PDF o imprimir"
        >
          <Icon name="download" size="sm" />
          <span>Descargar en PDF</span>
        </button>
      </div>
    </div>
  );
};

