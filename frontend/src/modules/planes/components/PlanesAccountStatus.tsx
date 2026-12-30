import React from 'react';

export const PlanesAccountStatus: React.FC = () => {
  return (
    <div className="account-status-card">
      <div className="account-status-left">
        <div className="status-badge-live">
          <span className="live-dot ok" />
          <span className="status-text">Tu cuenta está al día</span>
        </div>
        <span className="account-meta-text">
          Sede Central Surco · Próxima facturación: <b>24 Nov 2026</b> (Visa •••• 4821)
        </span>
      </div>

      <div className="account-status-right">
        <div className="storage-info-header">
          <span className="storage-label">Espacio de Archivos</span>
          <span className="storage-numbers">
            <b>1.8</b> / 25 GB
          </span>
        </div>
        <div className="storage-mini-track">
          <div className="storage-mini-fill" style={{ width: '18%' }} />
        </div>
      </div>
    </div>
  );
};

