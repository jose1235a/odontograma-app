import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface DashboardFooterProps {
  onOpenTerms?: () => void;
}

export const DashboardFooter: React.FC<DashboardFooterProps> = ({ onOpenTerms }) => {
  return (
    <footer className="corp-dashboard-footer">
      <div className="foot-left">
        <span>
          <b>Dental FJL</b> v2.4 Enterprise SaaS · Plataforma Odontológica Homologada
        </span>
      </div>
      <div className="foot-right">
        <button type="button" className="foot-legal-link" onClick={onOpenTerms}>
          <Icon name="shield" size="sm" />
          <span>Términos y Condiciones del Servicio</span>
        </button>
        <span>•</span>
        <button type="button" className="foot-legal-link" onClick={onOpenTerms}>
          <span>Políticas de Privacidad Sanitaria (Ley N° 29733)</span>
        </button>
      </div>
    </footer>
  );
};

